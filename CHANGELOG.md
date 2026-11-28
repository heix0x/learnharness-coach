## [1.0.0] - 2026-11-28

### 新增

- 四阶段教学流程：Measure → Plan → Teach → Practice。
- quiz → explain → quiz 的单步教学、反例提问与依赖图回退规则。
- 本地理解账本 schema，以及 `viewer/data.js` 的节点、边、轨迹与批注字段。
- 单页离线查看器：Mermaid 计划 DAG、可缩放可点击的 Cytoscape 知识图谱、教学轨迹时间线、搜索过滤、节点详情与等价文本列表。
- 示例走查 `examples/selftest.md`，演示完整四阶段与查看器数据格式。
- 显式调用约定：`disable-model-invocation: true`，仅 `/learnharness-coach` 或“用 learnharness-coach”启用。
