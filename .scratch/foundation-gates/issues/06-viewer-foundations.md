# 06: 查看器——区分地基节点与复发记录

**What to build:** 离线查看器能区分"地基"与"推导"两类节点，并把复发记录显示出来，使地基放得对不对、同一个断点修了几次可以一眼看出。

**Blocked by:** 01（节点类型），04（复发记录字段）

**Status:** ready-for-agent

- [x] 有图例说明两类节点与状态色，两类信息可分别读出
- [x] 类型用**形状**区分（地基=六边形、推导=方形）、状态用颜色区分，两者正交，可在同一张图里同时辨认
- [x] 复发的节点在详情里能看到复发次数与上次失败模式
- [x] 旧数据（无类型字段）按推导渲染，不报错
- [x] 离线约束不变：不新增任何运行时网络请求，脚本仍只来自同目录与本地 vendor

## Comments

- 2026-12-04 · 实现完成，已并入 `feat/foundation-gates`（合并提交 `a36f483`；票内提交 `1be63b2`）。
- **偏离原 AC 并已改判据**：原 AC 写的是"节点按类型着色"。实现改用**形状**（六边形 / 方形），颜色继续只表示理解状态。理由是两条信息若都用颜色会互相覆盖，看不出"这个地基现在是什么状态"；形状与颜色正交，才可能同时读出。若要恢复按类型着色，需接受状态色被牺牲。
- 落点：`viewer/index.html` 图例 6 项、表格新增"类型"列、节点详情新增"类型"与"复发"两行、Cytoscape 新增 `node[kind="ground"]` 形状与 `edge[type="term-support"]` 虚线样式、边列表文案补"术语支撑"、过滤匹配内容补类型与上次失败模式；`viewer/data.js` 补 `kind`、`recurrence_count`、`last_failure_mode`，并新增一个地基型术语节点 `N6` 与一条 `term-support` 边；`references/graph-schema.md` 的查看器投影补 `recurrence_count` / `last_failure_mode` / `term-support`（补上 01 号票记录的下游缺口）。
- **顺带修掉一个旧缺陷**：过滤时每条边都报 `The selector 'id' is invalid`，原因是 `edge.source('id')` 被当作选择器解析；改为 `edge.source().hasClass('faded')`。
- 验证方式：本地起 `python -m http.server 8765` 打开页面，用 DOM 与 Cytoscape 查询核对——6 个节点渲染、图例 6 项、类型列取值正确、`N1`/`N6` 为 hexagon 其余为 round-rectangle、边列表出现"术语支撑"、详情对 `N2` 显示"复发 2 次 · 上次断在……"对 `N4` 显示"未复发"、过滤"地基"得到 2/6 且清空后无残留 faded、控制台无 error。
- 未做像素级目视核对：截图要求 IDE 窗口可见，当时不可见，只做了结构查询。若要确认观感，需在可见窗口下开一次页面。
- 回放验收挂在 07 号票。
