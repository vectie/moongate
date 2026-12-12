# MoonGate 复审：暂停或删除提供商，谁来决定下一条消息发给谁？

2026-12-12 · [基线 b6d09c6](https://github.com/vectie/moongate/commit/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4) · 五阶段已完成，见[改造后实测](#改造后实测)。下方两轮复现保留改造前行为。

## 分阶段实施与验收

| 阶段 | 交付 | 验收 |
| --- | --- | --- |
| 1 基线 | 把双窗口故障变成独立上游断言，采集相同负载基线 | 改动前复现隐式切换、暂停丢失选择 |
| 2 路由 | 只保存一份用户选择；资格、备用和显式切换分开 | 暂停和恢复可逆，未获准的切换零出站，允许的备用正常，重载不变 |
| 3 维护与恢复 | 正在用的账号先切换或断开；预览队列影响；原地指出恢复动作 | 删除时重新核实，切换后可删，缺失选择和暂停不冒充文件漂移 |
| 4 追溯 | 按范围和 ID 找相关请求，不变更旧名和用量 | 关联选择、尝试和实际发送；同名不混，自由查询仍可用 |
| 5 验收 | 双窗口实发、重载、窄屏、性能与全量回归 | 对比基线，区分模拟与真实账户，核对 GitHub main |

[上轮验收](ROUTE_LIFECYCLE_2026-12-12.md)已确认：开关备用不再改写默认来源，受限时可主动恢复，模型检索和时间显示已对齐。该版本已推送 GitHub main。下面用同一套双窗口夹具改变另一个条件：不碰应用绑定，只维护提供商。

**用户在「提供商」决定有哪些账号可用，在「应用」决定工作发给谁。** 把一个账号暂停或移除，不表示选中了另一个账号。即使剩下的账号只有一个、模型同名、请求成功，也不能代替这次选择。

## 两次隔离复现

运行[交互夹具](../../ui_upstream_fixture_wbtest.mbt)，打开 [MoonGate](http://127.0.0.1:15733/ui/rabbita#bindings) 和[测试客户端](http://127.0.0.1:15734/client)。两次使用不同临时工作区，均先在应用页将 MoonDesk + MoonClaw 连接至 Solar（套餐）。每行操作后只点一次 **Send chat**，共 13 次。客户端从共享配置读取的模型始终是 `fixture-second`。以下为北京时间。

**第一轮：无备用队列。** 启动命令：`MOONGATE_UI_FIXTURE=1 moon test ui_upstream_fixture_wbtest.mbt --target native --deny-warn --include-skipped`。

| 时间 | 操作 | 请求页与模拟上游 |
| --- | --- | --- |
| 21:47:19 | 连接 Solar | 200 · Solar · `fixture-second` |
| 21:47:35 | 只改显示名为 Solar Prime，ID 仍为 Solar | 200 · Solar Prime · `fixture-second` |
| 21:47:48 | 取消「可用于路由」并保存 | 503 · 无选中提供商 · 未发送 |
| 21:47:55 | 重新勾选并保存 | 503 · 无选中提供商 · 未发送 |
| 21:48:03 | 在应用页重选 Solar Prime 并修复 | 200 · Solar Prime · `fixture-second` |
| 21:48:14 | 在提供商页删除 Solar Prime | 200 · Lunar（按量）· `fixture-free:free` |

恢复可用后，应用页提示「需要修复」，网关模型一栏为空。删除确认只提到内部 ID Solar。删除后应用页提示模型不一致，但并没有阻止改道；请求详情将 Lunar 记为「选中的提供商」，没有前序失败。另一个小问题：第二条完成时，按新名称 Solar Prime 搜「关联请求」只找到 1/2，旧记录保留旧名。

**第二轮：用同一条受限请求做对照。** 停止首轮服务，以上述命令加环境变量 `MOONGATE_UI_QUEUE=1` 重启。队列原为 Lunar → Solar，绑定 Solar 后进入「编辑顺序」，只将 Solar 移出队列。

| 时间 | 操作 | 请求页与模拟上游 |
| --- | --- | --- |
| 21:50:02 | 备用开启，队列仅剩 Lunar（按量） | 503 · `moongate_fallback_restricted` · 未发送 |
| 21:50:09 | 只暂停 Solar | 200 · Lunar · `fixture-free:free` |
| 21:50:14 | 恢复 Solar，不重新绑定 | 200 · Lunar · `fixture-free:free` |
| 21:50:15 | 在应用页重选 Solar 并修复 | 503 · 同一限制 · 未发送 |
| 21:50:24 | 点「关闭备用，使用 Solar」后另发消息 | 200 · Solar · `fixture-second` |
| 21:50:31 | 将 Lunar 的模型也设为 `fixture-second`，备用仍关闭 | 200 · Solar · `fixture-second` |
| 21:50:36 | 删除 Solar，没有选择 Lunar | 200 · Lunar（按量）· `fixture-second` |

最后一行刷新浏览器后仍显示「已连接 Lunar」，没有模型漂移提示。两家共用一个回环上游；上游能证明收到的模型和是否发送，**同名时来源依据网关请求详情、绑定读回**，不能从字节推断账号。这里是 MoonGate 浏览器界面、原生网关和读取共享清单的夹具客户端，不是安装版 MoonDesk。套餐、按量是配置标签，没有调用真实服务商，也未验证扣款。

## 为什么上轮的限制没有拦住

1. [暂停](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/gateway_provider.mbt#L1092)把默认 ID 清空，恢复时又要求它仍是当前选择。[无队列](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/provider_router.mbt#L2183)时因此没有候选；有队列时仍能选出 Lunar。[实际发送](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/gateway_provider.mbt#L129)只有在存在前一个 ID 时才比较[跨来源条件](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/request_route.mbt#L203)。清掉选择，连比较对象也丢了。不是上游故障。
2. [删除](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/provider_router.mbt#L1416)走了另一条路：按[排序索引、名字和 ID](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/provider_router.mbt#L1037)从剩余可用来源中选第一个，直接写成默认。此时 Lunar 已是默认，根本没有触发备用切换。[绑定读回](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/gateway_binding.mbt#L541)能比较地址和模型，无法据此证明用户曾选择这个账号。
3. [删除确认](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/public/assets/moongate-frameworks.js#L700)只说明会删除谁；[应用页](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/public/assets/moongate-setup.js#L371)和[概览](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/public/assets/moongate.js#L241)又把丢失选择解释成配置需要修复。用户只能跨页猜原因。[关联检索](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/stats.mbt#L1861)对历史名称和 ID 做文本匹配，并不把新显示名解析为旧记录的 ID。

## 设计取舍与完成标准

1. **P0 · 暂停只改可用性。** 保留已选 ID，暂停的账号不能收新请求。已授权的备用仍可用；暂停不得放宽原来的费用或接入限制。恢复时若没有另选，直接沿用原选择；若已明确改选 B，不抢回。受管连接缺失选择时提示重选，不用队首、同名模型或排序猜测。不要因此禁止本来就不依赖默认值的独立手动路由。
2. **P0 · 删除不代选。** 正在使用的默认来源先在原确认位置说明影响，例如「MoonDesk 和 MoonClaw 共用 Solar。请先切换提供商或断开连接。」直接打开对应的应用行，沿用已有预览、切换和断开。服务端执行删除时重查引用，不能只靠前端禁用按钮。没有被引用的照常删除；只在队列中的显示移除后的顺序和计费变化。不让[同步](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/provider_router.mbt#L1109)、[移出运行配置](https://github.com/vectie/moongate/blob/b6d09c6d70fa1a7b695fe0ca61d24f18bdf677e4/provider_router.mbt#L1436)或重载在后台另选。这两条旁路是源码复查项，未做界面复现。
3. **P1 · 区分暂停、未选择和文件不一致。** 使用现有绑定和预览结果，在原处显示「Solar 已暂停 → 恢复」「未选择默认提供商 → 选择」或「地址或模型不符 → 修复」。只有最后一种需要重写应用配置。若仍可通过授权备用发送，显示实际首选和计费方式。改名、备注不增加确认，恢复不重放失败的消息。
4. **P2 · 让改名前的证据可找。** 从提供商打开「相关请求」时按应用范围和确切 ID 查选择、尝试及实际发送，仍展示当时的名字。保留自由文本筛选的现有语义。不按相似名称合并不同账号，不重写账目，不把旧配置的成功当成当前健康。

## 实施结果

1. **先证明收件人。** [双上游回归](../../route_intent_wbtest.mbt)为 Lunar 和 Solar 分配不同端口，按实际接收顺序记录来源和模型。即使同名，也能区分“发给谁”和“回答用的是什么模型”。绑定写入在互斥的临时工作区内完成。
2. **一个默认 ID。** [路由器](../../provider_router.mbt)删除了按排序补选默认提供商的逻辑。暂停不清选择，恢复不改绑定。同步跳过暂停项，清除失效引用，不选邻居。通用提供商同步也保留各应用的暂停状态。受管路由没有选择时，目录和转发都不取队首；独立手动队列不变。等待上游后再尝试备用时跳过已暂停、已移除或配置版本已变的候选。
3. **在有后果的操作处检查。** [删除预览](../../provider_lifecycle.mbt)只在点删除时读取，显示剩余顺序、费用类型和暂停状态。实际删除、移出运行配置、清除当前选择和通用账号同步都会重新检查引用。恢复走现有更新入口，只更改当前账号的可用性。已改选则拒绝过期操作；不读回密钥，不改应用文件，不自动重发。编辑器只同步未被手改的可用性，保留其他草稿。
4. **从账号查证。** [提供商行](../../public/assets/moongate-frameworks.js)的「相关请求」传入应用范围与精确 ID。[请求筛选](../../stats.mbt)把选择、尝试、实际发送合并为一次匹配。历史名称和用量不改写，文本搜索仍可用。同一范围删除再复用同一 ID 会命中原记录；不另建账号身份库。
5. **验收见下表。** 没有新后台轮询、启动扫描、自动付费测试或逐请求历史查询。配置和操作说明见[使用指南](../UI_GUIDE.md#providers)。

## 改造后实测

| 条件与操作 | 实际结果 |
| --- | --- |
| 备用开启，先让 Lunar → Solar 队列正常工作；随后只把 Solar 移出队列 | 首次 200 走 Lunar。仅余未授权的按量来源时，暂停前、暂停中和从「应用」恢复后，三次均 503，模拟上游均未收件。主动关闭备用后新请求 200 走 Solar。 |
| 备用关闭，两家模型改为同名。尝试删除当前 Solar，随后明确切换到 Lunar | 首次提示切换或断开，可直达对应应用。明确切换后可删除，下一条由 Lunar 处理。独立端口测试验证先 `b:second` 后 `a:second`，没有中间发送。 |
| 无队列，暂停 Solar，输入未保存的名称，从概览恢复 | 200 → 503（未发送）→ 恢复后仍显示上次未发送 → 手动新发 200。编辑器勾选已恢复，名称草稿仍在；保存为 Solar Prime 后新发仍为 200。 |
| 窗口一预览删除 Lunar，窗口二将共享工作区切到 Lunar，再回窗口一确认 | 删除被拒绝，客户端仍能通过 Lunar 发出消息。主动断开后可删除，刷新只剩 Solar Prime，应用和客户端均为未连接。 |
| 从 Solar Prime 打开相关请求 | 无队列场景显示 4/4 条：旧名三条（含被拦截的一条）、新名一条，不混入随后发给 Lunar 的消息。另有同名、ID 前缀、大小写、跨范围和重复命中测试。 |
| 1280 像素英文界面、390 × 844 中文界面 | 编辑与相关请求按钮并排。窄屏保留账号、模型、应用范围、状态，按钮触控高度 44 像素。 |

**性能口径。** 同机原生调试构建，回环夹具和相同请求体，每项串行 60 次，取排序第 57 个 HTTP 总耗时。非流式聊天 p95：基线 2.413 ms，本轮 0.818 ms；Rabbita 主文档 GET p95：3.260 ms 与 1.587 ms。仅作本地回归观察，缓存、编译和机器负载会干扰结果。文档 GET 不等于页面首绘或可交互时间。这些数据不能说明远程模型速度或真实费用。

**回归。** `moon info`、`moon fmt`、原生严格检查、原生构建和 Rabbita 清单生成通过，公开接口无变化。原生用例 1,369/1,369，四个套件适配器 31/31，前端 Node 用例 160 通过、3 项需另行启用的集成测试跳过，Route Studio 33/33。测试夹具刻意区分空路由器与自带内置提供商的完整网关。

**边界。** 浏览器交互用的是实际 MoonGate UI、原生网关、读取临时共享清单的客户端页面和本地模拟上游。没有调用真实账号、修改本机已安装的 MoonDesk，也没有验证真实账单。
