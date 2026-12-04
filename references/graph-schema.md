# 理解账本图结构

本文件定义本 skill 使用的轻量“理解账本”。它是原创的 Markdown 记录约定，不复制 LearnHarness 的 AGPL 原文、代码、数据库结构或提示词。记账目的：让下一轮教学知道“从哪里接上”，而不是给学习者能力打分。

## 核心对象

### 节点（Node）

一个节点表示一个可验证的命题或推理步骤，而不是学科标签。

| 字段 | 含义 | 取值/示例 |
| --- | --- | --- |
| `id` | 稳定短标识 | `N1`、`bool-predicate` |
| `claim` | 可观察动作句 | “能判断某对象是否属于集合 X” |
| `kind` | 节点类型：地基或推导 | `ground`/`derivation`（缺省 `derivation`） |
| `prerequisites` | 直接前提 id 列表 | `[N1, N2]` |
| `status` | 当前理解状态 | `unknown`/`guessing`/`recognized`/`usable`/`transferable`/`repair` |
| `confidence` | 学习者自评 | 0-3 |
| `evidence` | 证据摘要 | “二次 quiz 说出适用边界” |
| `recurrence_count` | 同一断点复发次数 | `0`、`1`、`2` |
| `last_failure_mode` | 上次失败模式摘要 | “把负号当成绝对值处理” |
| `session_id` | 来源会话 | `2026-11-27-selftest-01` |
| `updated_at` | 最后更新时间 | ISO 8601 |

`kind` 的含义：`ground` 表示学习者只能原样接受的地基；`derivation` 表示可由已确认前提推出的命题。旧账本缺该字段或缺该列时一律读作 `derivation`，不报错、不要求迁移；`recurrence_count` 缺省为 `0`，`last_failure_mode` 缺省为空。

`recurrence_count` 是同一断点**复发的累计次数**：首次失败记 `0`，第二次失败记 `1`（`SKILL.md`「复发」里的“加一”即此意）。这两个字段记的是历史，不表示当前状态——状态由最近一次验证决定，所以一个节点可以既有复发记录、又已经回到 `usable`。查看器“复发 N 次”按此口径读。

状态含义：

- `unknown`：未测；
- `guessing`：猜对或说不出推理；
- `recognized`：能认出，但不能独立推出；
- `usable`：能在有上下文时推出；
- `transferable`：能在新情境或反例中推出；
- `repair`：发现具体断点，待修复。

### 边（Edge）

一条边表示依赖关系：`前提 -> 结论`。只记录“理解前者是理解后者的必要条件”的关系，不记录时间顺序、喜好或能力评分。

可选边属性：

- `kind`：`prerequisite`（默认）、`contrast`（易混淆对照）或 `term-support`（术语指向支撑它的已确认推理）；
- `note`：为什么存在这条依赖，一句话说明。

`term-support` 的方向固定：`from` 是术语节点，`to` 是支撑它的已确认推理节点。它回答“这个词凭什么这么用”，与默认的“前提 -> 结论”方向不同，读取时以 `kind` 为准。旧账本没有这类边时不报错。

### 会话记录（Session）

每轮追加一条记录：`session_id`、阶段、涉及节点、证据摘要、状态变化、判定痕迹。判定痕迹写一行，记本次判定属于判定表哪一行、指向哪个节点；它只进账本，不进学习者可见文本。历史记录只追加，不用新结论覆盖旧证据。

Measure 阶段结束时额外记一行「摸底」：能可靠推理的底、推理断掉的位置（可以为空）、本次用了几轮。下一轮从断点处接续，不重爬；断点为空表示底已在目标附近。

## 状态迁移

```text
unknown -> guessing/recognized/usable/transferable  （经过 Measure）
guessing/recognized -> repair                       （quiz 暴露断点）
repair -> usable -> transferable                    （Teach 与 Practice 通过）
transferable -> repair                              （Practice 发现边界失效）
```

迁移规则：

1. 只有首次 quiz 前的摸底可把节点标为 `usable`；讲解中的复述最多标为 `usable`。
2. `transferable` 需要脱离原语境的变式或反例证据。
3. 任何节点出现新断点都标回 `repair`，并记录触发它的会话与题目摘要。
4. 信心与证据冲突时以证据为准，同时保留信心原值供后续对照。
5. **刚放下、还未取得学习者确认的节点只能标 `unknown`。** `recognized` 及以上必须有学习者侧证据（他说得出这是什么、或刚才真推过一遍）；“我已经讲过了”“问题已发出”都不算证据。这条对摸底中就地补的地基同样适用。

## Markdown 持久化格式

用户要求跨会话保存时，写入项目内 `.codebuddy/learnharness/` 下的 Markdown 文件。文件结构固定为三段。

````markdown
# 理解账本

- updated_at: [ISO 8601]
- current_session: [session_id]

## 节点

| id | claim | kind | prerequisites | status | confidence | evidence | session_id | recurrence_count | last_failure_mode | updated_at |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N1 | [命题] | derivation | [] | unknown | 0 | [证据] | [会话] | 0 | | [时间] |

## 边

| from | to | kind | note |
| --- | --- | --- | --- |
| N1 | N2 | prerequisite | [一句话理由] |

## 会话记录

### [session_id] · [阶段]
- 观察：[答案、信心、推理摘要]
- 变化：[节点状态迁移]
- 判定痕迹：[判定表行 -> 节点 id]
- 摸底：[底 / 断点（可空） / 轮数]
- 下一步：[入口节点]
````

写入纪律：

- 真相来源是 Markdown 文件而非记忆；只追加会话记录，不删除旧证据。
- 输出给用户时可按阶段裁剪，但文件中保留完整节点、边和会话记录。
- 状态文件不是用户画像：禁用“聪明/笨/擅长/不擅长”等能力标签。

## 离线查看器数据 schema（`viewer/data.js`）

每次教学结束都要把同一主题的状态投影到 `viewer/data.js`。该文件只定义 `window.LEARNHARNESS_VIEWER_DATA`，不读取网络，也不由页面反向写回。

| 顶层字段 | 必填 | 含义 |
| --- | --- | --- |
| `schemaVersion` | 是 | 查看器数据版本，当前为 `1` |
| `topic` | 是 | 主题名，用于页面标题与计划图说明 |
| `sessionId` | 是 | 来源会话标识，与 Markdown 账本一致 |
| `updatedAt` | 是 | ISO 8601 更新时间 |
| `nodes` | 是 | 知识图谱节点数组 |
| `edges` | 是 | 依赖/对照边数组 |
| `planMermaid` | 是 | Mermaid `flowchart` 源文本，表示计划 DAG |
| `trace` | 是 | 教学轨迹数组，至少含 `quiz`、`explain`、`quiz`、`counterexample` 四类步骤 |
| `annotations` | 是 | 批注数组，至少支持 `type: "svg"` 与 `type: "image"` |

节点字段：

```text
nodes[]: { id, label, status, chain, source, kind?, recurrence_count?, last_failure_mode? }
  id      稳定短标识，与 Markdown 账本 id 一致
  label   可显示名称
  status  unknown/guessing/recognized/usable/transferable/repair
  chain   一句话推理链，不写能力标签
  source  证据来源，例如 “Teach 二次 quiz / <sessionId>”
  kind    可选；ground/derivation，缺省按 derivation 渲染（形状：地基为六边形）
  recurrence_count    可选；缺省 0，查看器详情显示复发次数
  last_failure_mode   可选；缺省空，查看器详情显示上次断在哪
```

边字段：

```text
edges[]: { source, target, type }
  source  前提节点 id；type 为 term-support 时改放术语节点 id
  target  结论节点 id；type 为 term-support 时改放支撑该术语的已确认推理节点
  type    prerequisite / contrast / term-support
```

轨迹字段：

```text
trace[]: { kind, title, prompt, answer?, confidence?, note? }
  kind    quiz / explain / quiz / counterexample（按顺序出现）
```

批注字段：

```text
annotations[]:
  { type: "svg", caption, alt, svg }   // svg 为内联 SVG 文本
  { type: "image", caption, alt, src, width?, height? } // src 使用 data: URL
```

selftest 数据片段（与 `viewer/data.js` 一致，仅演示格式）：

```javascript
nodes: [
  { id: "N3", label: "透视表不自动去重", status: "usable",
    chain: "记录不等于交易；重复行会被照算两次。",
    source: "Teach 二次 quiz / selftest-20261127-pivottable" }
],
edges: [
  { source: "N1", target: "N2", type: "prerequisite" },
  { source: "N5", target: "N3", type: "contrast" }
],
trace: [
  { kind: "quiz", title: "首次 quiz：重复订单的求和结果", confidence: 2 },
  { kind: "explain", title: "针对性 explain：记录不等于交易" },
  { kind: "quiz", title: "二次 quiz：退款变式", confidence: 3 },
  { kind: "counterexample", title: "反例提问：定金与尾款", confidence: 3 }
],
annotations: [
  { type: "svg", caption: "去重前先核对记录与交易的对应关系", alt: "…", svg: "…" },
  { type: "image", caption: "内嵌图片批注", alt: "…", src: "data:image/svg+xml;base64,…" }
]
```

## 最小示例（仅演示格式，不代表真实学习者）

```markdown
| id | claim | kind | prerequisites | status | confidence | evidence | session_id | recurrence_count | last_failure_mode | updated_at |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N1 | 能说出判断条件的两个结果 | derivation | [] | usable | 2 | 摸底时自行举例 | demo-01 | 0 | | 2026-11-27T00:00:00Z |
| N2 | 能用条件控制分支走向 | derivation | [N1] | repair | 1 | 二次 quiz 未说明 else 的边界 | demo-01 | 0 | | 2026-11-27T00:05:00Z |
```

边示例：

```markdown
| from | to | kind | note |
| --- | --- | --- | --- |
| N1 | N2 | prerequisite | 不知道判断结果，就无法选择正确的分支 |
```
