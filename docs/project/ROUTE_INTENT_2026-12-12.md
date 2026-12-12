# MoonGate 专项复审：选了 Solar，第一条请求会发给谁？

2026-12-12 · 基线 `077c6e0` · 承接[工作系统审查](WORK_SYSTEM_REVIEW_2026-12-12.md)和[上一轮实施](ROUTE_CONSISTENCY_2026-12-12.md)。复现和截图描述改动前的行为。

## 实施顺序

1. 隔离两台模拟上游。先复现绑定与首选冲突、拦截丢失、按供应商查不到请求。
2. 统一候选规则。静态预览只读，实际请求解析会话后只调度一次，重试沿用本次候选。
3. 保存选中对象、版本和分支。区分本地拦截、实际尝试和最终发送，核账维持原口径。
4. 应用、概览和连接图共用预览；请求页默认按关联查，保留实际发送筛选。只为异常和改变费用的选择提供操作入口。
5. 重跑 HTTP、持久化、灰度与界面验收和项目检查。只提交本轮 MoonGate 改动，核对 GitHub main。

用户应该只需决定两件事：允许用哪些来源、花哪种钱；应用优先用谁。正常情况下不用打开网关。出现例外时，用户需要知道本次有没有发出去、为什么、下一次该改哪里。现在还要靠人核对绑定、队列、最近请求和用量，甚至这些入口会给出不同答案。

## 交付与验收

1. [双上游测试](../../route_intent_wbtest.mbt)用两个独立的临时端口记录真实出站请求体。基线先在预览断言失败。改后验证：自动队列首发 Lunar，关队列后直发 Solar，达限后上游调用数不变，解除后恢复。Lunar 返回 429 再转 Solar 只算一次请求；概览保留前一次尝试，直到 Lunar 在相同场景成功。
2. [基础选路](../../provider_router.mbt#L2246)检查可用候选，预览不占用半开探测、不推进灰度。队列的优先级由用户显式修改，重载后保留。应用列表与概览显示顺序，连接图分开“已绑定”和“当前能否转发”。策略不承诺下一次命中。模型目录在确定的队列下使用首个可用来源；动态策略下保留配置目录。
3. [请求记录](../../request_route.mbt#L118)在选路时保留选择、版本和分支。移除了会话前激活、失败后重选、转发时重建候选链。重试仍检查限额、并发和费用授权。拦截不作为上游故障；[关联查询](../../stats.mbt#L1847)匹配选择、尝试和最终发送，保留原 `providerName` 语义。已有 v3 导出的结果字段只为本地拦截写入已知原因码，不导出原始错误。
4. 浏览器在临时 MoonSuite 工作区中实际选择 Solar、连接、打开队列、移到首位、关闭自动切换、设日限为 0、切换筛选、查看详情、解除限额。Solar 相关请求 2 条，实际发送 1 条。重开 503 的链接时最近请求为 200，原记录有独立时间和状态。[调序后的概览](evidence/2026-12-12/after-reorder.png) · [恢复后重开旧请求](evidence/2026-12-12/after-recovery.png) · [使用说明](../UI_GUIDE.md)。
5. `moon info`、`moon fmt`、原生 check/test（`--deny-warn`）通过，公开接口无变化。MoonGate 1,363 项；独立 Node 180 项通过，另 3 项在原生 HTTP 测试中配套运行；Route Studio 8 项，四个套件适配器共 31 项。更新了 Lepusa Rabbita 清单。

性能抽样：本机原生调试构建，回环模拟上游，60 次串行聊天请求端到端 p95 约 28 ms，4 并发 60 次约 34 ms；60 次请求页面 HTML 的 p95 约 56 ms。页面检查覆盖 1200×800 和 390×844。这些时间包括本机 HTTP 开销，不是纯选路、首屏绘制或在线模型延迟；没有同负载旧版基准，不据此声称提速。未安装或发布应用，也未连接真实模型或验证订阅扣量。

复测：`moon test route_intent_wbtest.mbt --target native --deny-warn`。需要浏览器时单独启动 `MOONGATE_UI_FIXTURE=1 MOONGATE_UI_QUEUE=1 moon test ui_upstream_fixture_wbtest.mbt --target native --deny-warn --include-skipped`，打开 `http://127.0.0.1:15733/ui/rabbita#bindings`，手动结束这个交互服务。

## 改动前实测：只改变一个条件，观察同一条请求

使用仓库的[隔离测试服务](../../ui_upstream_fixture_wbtest.mbt)，通过本机 HTTP 配置并发送请求，查看 Rabbita 中文界面。MoonDesk 是绑定对象，实际请求由测试客户端发出；不是安装版 MoonDesk 端到端测试。两个供应商同用模拟上游，套餐和按量是配置标记，不证明真实扣费或订阅消耗。

### 1. 绑定已生效，但“备用”可以先于首选使用

在共享范围 `openclaw` 配置 Lunar（按量，默认模型 `fixture-free:free`）和 Solar（套餐，`fixture-second`）。先绑定 MoonDesk 到 Lunar，设置队列 Lunar → Solar，开启自动切换，**最后**重新绑定 Solar。没有额外策略或排序权重。绑定查询返回 Solar，模型目录首项是 Solar 的默认模型，概览却把真正的第一候选 Lunar 列为备用。

对 `POST /openclaw/v1/chat/completions` 发送相同的非流式请求（模型 `fixture-second`，文本 `fixture-fast`），仅切换自动切换开关：

| 自动切换 | 客户端看到 | 网关实际发送给 | 发出的模型 | 原因 / 费用来源 |
| --- | --- | --- | --- | --- |
| 开 | 200 · fixture-second | Lunar | fixture-free:free | queue · 按量 |
| 关 | 200 · fixture-second | Solar | fixture-second | selected · 套餐 |

[概览截图：Solar 共享路由，Lunar 备用，最近请求却是 Lunar](evidence/2026-12-12/queue-first.png)。第一行没有 Solar 失败记录。两个来源都获准使用，问题是**顺序和费用预期**，不是越权。只看 HTTP 200 或返回的模型名无法验收。

[绑定](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/gateway_binding.mbt#L763)改变当前供应商；[选路](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/provider_router.mbt#L1742)开启自动切换后按独立队列取首选；[概览](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/route_activity.mbt#L75)却以当前供应商为首选，把其余队列成员列为备用。[模型目录](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/gateway_provider.mbt#L319)也以当前供应商为依据。

### 2. 最新请求被本机拦截，概览仍显示上次完成

关闭自动切换，将 Solar 设为按量、达限停止，日限留空时请求成功。仅把日限改成 `0`，连续两次返回 503，错误码为 `moongate_provider_quota_exhausted`，均未发送给上游。最后一次拦截在 20:32:09，距离 20:31:35 的成功相隔 34 秒，排除同秒排序干扰。

[概览和同一请求详情](evidence/2026-12-12/blocked-detail.png) · [窄屏](evidence/2026-12-12/blocked-mobile.png)。绑定仍显示“已连接”是对的；错的是“最近请求”仍显示已完成。活动查询同时返回 `next.over=true`、`historical=true`、`latest.statusCode=200` 和空的异常列表。

[选路失败路径](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/gateway_usage.mbt#L544)只记选择的供应商；[配置版本](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/request_route.mbt#L125)要等实际启用候选才写入。[活动汇总](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/route_activity.mbt#L145)发现版本不匹配，将刚发生的拦截当成历史配置的请求。这里不能用忽略版本比较来修，否则换密钥后旧成功也会被当作新证明。

### 3. 从供应商查问题，恰好查不到没发出去的请求

在最后一次重复验证之前的同一批 8 条记录中，按 `providerName=Solar` 查到 3 条，全部 200；按 `statusCode=503` 也查到 3 条，全部选中 Solar，但实际供应商为 `unknown`。另两条发给 Lunar。[请求列表截图](evidence/2026-12-12/requests.png)。

[现有筛选](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/stats.mbt#L1793)回答的是“实际发给谁”，不是“哪些请求与 Solar 有关”。没有发出去，当然不能归成 Solar 的上游故障或用量；但排障时必须能从 Solar 找回它。

## 如果今天重做：让网关解释自己的决定

保留供应商、应用绑定、队列、策略和现有客户端接口。去掉三件重复劳动：用户猜优先级、界面另算路由、排障时按时间翻日志。不要再加一个状态页。

1. **P0：保存前说明下一次先用谁。** 普通模式下，“优先 Solar”就代表先试 Solar，必要时才使用已授权的备用。现有高级队列和策略不静默改序；若它们接管顺序，明确显示“由队列决定，先用 Lunar（按量）”，在保存处提供改顺序的入口。套餐可能转按量的后果应在此处说明，不逐条弹窗。[当前排序](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/provider_router.mbt#L1110)按权重再按 ID，不能把添加顺序当成执行顺序。
2. **P0：一次请求只记录一次决定。** 选路开始即保留用户选择和配置版本，随后记录实际命中的分支、尝试和结果。无上游时记录本地原因，不虚构一次上游调用。概览分开“最近一次”和“上次成功”；本例直接显示“Solar 达到今日估算上限，本次未发送。查看限额”。解除限制或跨账期后重新判断下一次，保留原请求事实。
3. **P1：从异常直接回到具体请求。** 供应商入口默认看“与 Solar 有关”（选中、尝试或实际发送，按请求去重），保留“实际发给 Solar”用于核账。本地拦截行显示选择对象和“未发送”。详情、连接图、导出复用相同结果；导出只加已知原因码，不带正文、原始报错和密钥。读取失败允许重读原记录，不重发模型请求。

**设计约束（基线源码推断，改后由单测验证）**：[灰度选择](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/routing_policy.mbt#L30)在没有会话时会推进计数；[请求原因](https://github.com/vectie/moongate/blob/077c6e039103c45dda34f6eb1800b65b525c4017/request_route.mbt#L146)却按是否存在策略推断，不等于实际命中。预览和执行应共用不改变状态的候选规则，不能让刷新页面参与调度。存在灰度、并发限制等动态条件时只说明条件，事后以实际分支为准。

## 回归标准

| 场景 | 必须同时成立 |
| --- | --- |
| 队列首位与绑定不同、开关切换、保存重启 | 应用页、概览和第一条实际出站一致；模型映射及费用来源可查。直接走队列不显示“首选失败”。 |
| 成功 → 本地达限 → 恢复 | 最近一次为拦截，上次成功独立保留；零上游调用，无新增费用或上游故障；恢复后旧拦截不再作为当前告警。 |
| A 失败转 B、直接选 B、选 A 未发出 | 三者可区分；按相关供应商能找到一次且仅一次，实际发送和用量口径不变。更换配置后不继承旧成功。 |
| 刷新概览、并发请求、部分流量命中策略 | 预览不消耗配额、不占并发名额、不改变灰度序列；对照相同负载的选路 p95 和首屏耗时，不逐请求扫描全部历史。 |

持续回归只使用隔离上游。真实供应商手测仍由用户主动触发，不新增常驻探测。
