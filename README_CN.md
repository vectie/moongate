<img align="right" src="assets/moongate.svg" width="88" height="88" alt="MoonGate" />

# MoonGate

[English](README.md)

> **平台服务与独立应用 · 功能测试 Alpha 阶段。** 上游前提条件、安全边界、能力状态与发布门禁请查阅 [产品契约](docs/PRODUCT_CONTRACT.md)。

MoonGate 是 MoonSuite 的本地代理与统计网关，采用 MoonBit 编写。它既能独立运行，也可协同周边组件工作：

- **MoonClaw**：智能体运行时与任务执行器
- **MoonBook**：持久化书库、知识库与产出工作区
- **MoonTown**：调度器与全局控制面
- **MoonDesk**：桌面端运维界面

代理默认监听 `127.0.0.1:15721`。MoonGate 在模块名、命令行、环境变量、HTTP 接口、前端资源与状态目录上统一采用 `moongate` 技术标识，旧版状态迁移步骤见 [技术标识迁移指南](docs/MOONGATE_TECHNICAL_MIGRATION.md)。

## 定位与边界

MoonGate 负责本地模型代理、凭据隔离与运行可观测性：

- 本地代理监听与多上游路由分发
- 客户端协议适配：Codex / OpenAI、Claude / Anthropic、Gemini、OpenCode、OpenClaw、Hermes、Claude Desktop、GitHub Copilot 及套件适配器
- 用量日志、汇总统计、定价估算、配额查询、单次请求明细与会话同步
- 供应商增删改查、故障转移、熔断器、流式健康检查与韧性报告
- 套件发现、状态投影与路径契约漂移检测
- 产品边界注册表与权威策略校验
- 基于 Rabbita 与 Lepusa 的本地桌面运维控制台

以下职责归属其他产品，不在 MoonGate 范围内：

- 共享文件系统路径契约、无策略一致性 DTO 与确定性校验器归 **MoonLib** 管辖，MoonGate 只校验并上报观测状态，并维护实时策略注册表
- 持久化文档真相归 **MoonBook**，任务执行归 **MoonClaw**，周期调度与常驻目标归 **MoonTown**，本地文件浏览归 **MoonDesk**
- 空间数字建模、几何校验与制造候选物准备归 **MoonMold**，其声明上限为 `digital-artifact`，不能越权控制外部打印机、机床或机器人

策略注册表只定义各产品的操作范围、权限上限与禁用声明，不会向网关移交人工审批权或物理执行权。路由策略变更先以 shadow 修订保存，经由实时健康样本验证，并结合 MoonLib 的 `PrincipalRefV1` 与 `AuthorityDecisionRefV1` 凭证才能激活或回滚，全过程落盘类型化回执。会话粘性路由仅使用截断的 SHA-256 派生键，不保存原始会话标识。

## 核心能力

| 领域 | 说明 |
| --- | --- |
| 本地代理与路由 | 统一承接 OpenAI、Anthropic、Gemini、OpenClaw 与 Claude Desktop 请求，支持模型重映射、环境变量映射与受管客户端安装 |
| 韧性与高可用 | 支持故障转移队列、自动切换、熔断配置与统计、供应商限流与真实流式探测 |
| 用量、成本与配额 | 记录请求级消耗与延迟分位数，支持 Claude、Codex、Gemini 原生订阅配额及 Kimi、Zhipu、MiniMax、ZenMux 编程套餐配额查询 |
| 离线采集与核对 | 支持导入 OpenAI / Anthropic Batch 结果、Responses / Chat Completions / Ollama 抓包、OpenTelemetry GenAI 轨迹与 HAR 1.2 文件，离线归因工作负载、合并导出、模拟定价并比对差异 |
| 请求排查与记录阅读 | 控制台支持跨页保留失败请求与对照请求、添加运维批注、合并或导出子集调查报告，以及离线检索 Codex / Claude 对话记录 |
| 接口集合准备 | 离线解析 Postman、Insomnia v4、OpenAPI 3 与单条 curl 命令，生成可编辑的 `.http` 请求文件，不触发真实网络请求 |
| 桌面运维控制台 | 内置 Rabbita 页面（`/` 与 `/ui/rabbita`），通过 `lepusa.json` 封装为 Lepusa 独立应用，共享同一套 `/status`、`/proxy/*`、`/usage/*`、`/suite/*` 与 `/metrics` 接口 |

管理类敏感接口要求携带权限为 `0600` 的控制令牌（位于 `.moonsuite/products/moongate/control-token`），本地 `MoonGateClient` 自动读取，直连调用方可传入 `X-MoonGate-Control-Token` 请求头。网关同时校验 Host 与 Origin 头，阻断跨站浏览器访问与 DNS 重绑定。

## 代码结构与前端壳层

当前仓库处于功能测试阶段，核心后端、套件发现、类型化客户端与指标路由均已就位，后续演进以真实场景验证优先，具体条目记录在 [PLAN.md](PLAN.md)。

- **根包与网关逻辑**：`gateway_*.mbt`、`usage*.mbt`、`cost.mbt`、`capability_registry.mbt`、`constitutional_registry.mbt` 等文件承载代理路由、用量归集、策略与注册表逻辑
- **命令行入口**：`cmd/main` 为主 CLI，辅助子包包含 `cmd/import_curl`、`cmd/import_insomnia`、各 `usage_*_cli`、`costs_review_cli`、`batch_usage_cli` 与 `chat_capture_cli`
- **前端与桌面壳层**：依赖已发布的 Rabbita（`moonbit-community/rabbita`）与 Lepusa（`vectie/lepusa`）包。页面模块拆分为 `moongate-core.js`、`moongate-frameworks.js`、`moongate-usage.js`、`moongate-setup.js`、`moongate-suite.js`、`moongate-resilience.js` 与 `moongate.js`，导航与就绪卡片清单由 MoonBit 直接生成，前端按生成契约渲染

## 快速开始

启动本地网关：

```sh
moon run cmd/main -- start
```

自定义监听地址、端口与默认模型：

```sh
moon run cmd/main -- start --host 127.0.0.1 --port 15721 --model gpt-5
```

使用 Codex OAuth 登录与查看凭据状态：

```sh
moon run cmd/main -- auth login
moon run cmd/main -- auth status
moon run cmd/main -- auth poll --device-code dev_... --user-code USER-CODE
```

查看运行健康、状态、指标与用量日志：

```sh
moon run cmd/main -- health
moon run cmd/main -- status
moon run cmd/main -- stats
curl http://127.0.0.1:15721/metrics
moon run cmd/main -- usage logs
```

启动后在浏览器访问 `http://127.0.0.1:15721/` 或 `http://127.0.0.1:15721/ui/rabbita`，也可通过根目录的 `lepusa.json` 以 Lepusa 桌面应用方式启动。

### 客户端快速接入

接入 Codex（向 `~/.codex/config.toml` 写入受管配置块，卸载只移除该配置块）：

```sh
moongate codex install --port 15721 --model gpt-5
moongate codex uninstall
```

接入 Claude Desktop（写入网关配置并在本地保存令牌）：

```sh
moongate claude-desktop install --port 15721
moongate claude-desktop uninstall
```

### 常用离线分析命令

```sh
# 预览并筛选本地用量导出
moongate usage preview --file examples/usage/requests.json --app codex --report

# 归因工作负载标签
moongate usage attribute --file examples/usage/workload-usage.json --scope fixture-run --report

# 离线比对两份用量快照
moongate usage compare --before before.csv --after after.json --report

# 预览本地 Codex / Claude 对话记录
moongate sessions preview --file examples/transcripts/codex.jsonl

# 离线诊断 HAR 抓包
moongate requests har --file capture.har
```

## 验证与开发命令

提交变更前运行以下基础检查：

```sh
moon check --target native --deny-warn
moon test --target native --deny-warn
moon info
moon fmt
```

涉及套件契约调整时，还需运行 `AGENTS.md` 中列出的 MoonClaw、MoonDesk、MoonTown 与 MoonBook 适配器测试。

## 关键文档导航

- [产品契约](docs/PRODUCT_CONTRACT.md)：产品定位、能力成熟度、安全要求与发布门禁
- [文档总览](docs/README.md)：全部离线工具与子工作流入口
- [控制台操作指南](docs/UI_GUIDE.md)：Rabbita / Lepusa 运维界面说明
- [可执行能力注册表](docs/CAPABILITY_REGISTRY.md)：能力清单、适配器健康与精确解析规则
- [技术标识迁移指南](docs/MOONGATE_TECHNICAL_MIGRATION.md)：旧版状态安全迁移步骤
- [请求排查与对比指南](docs/RETAINED_REQUEST_EXPLORER.md)：保留请求对比、批注、合并与子集导出
- [对话记录阅读指南](docs/TRANSCRIPT_READER.md)：本地日志检索与导出
- [职责与可测试性](docs/RESPONSIBILITY_AND_TESTABILITY.md)：模块边界与验证约束
- [Lepusa 发布交接](docs/LEPUSA_APP_RELEASE_HANDOVER.md)：桌面打包边界
- [开发与验证计划](PLAN.md)：按优先级排序的正确性、加固与拆分清单
