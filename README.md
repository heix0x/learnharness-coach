# learnharness-coach

**English:** learnharness-coach is a user-invoked agent skill that turns a learning goal into Measure, Plan, Teach, and Practice, backed by a local understanding ledger and an offline graph viewer. It needs no API key and makes no runtime network calls; invoke it explicitly by saying `/learnharness-coach` or “use learnharness-coach”.

learnharness-coach 是一个需要显式调用的 agent skill：它把学习目标拆成 Measure → Plan → Teach → Practice，用本地理解账本和离线图形查看器承接进度。它不需要 API key，运行时不访问网络；只有你说 `/learnharness-coach` 或“用 learnharness-coach”时才启用。

## 安装

把下面这段话直接发给你正在用的 AI 助手：

```text
请安装 https://github.com/heix0x/learnharness-coach 的 v1.0.0 skill：下载 release 附件或 clone 仓库，把包含 SKILL.md 的仓库根目录放到我的用户级 skills 目录，命名为 learnharness-coach。安装后只有我显式说 /learnharness-coach 或“用 learnharness-coach”时才使用它。
```

手动安装时，把仓库根目录（不是它的父目录）放到你的 skills 目录，使 `SKILL.md` 位于 `learnharness-coach/SKILL.md`。若客户端支持目录链接，优先用软链或 junction 指向同一份源目录。

## 用法

这个 skill 设置为 `disable-model-invocation: true`，不会自动触发。普通学习请求按 AI 助手默认能力处理；需要四阶段教学时，必须显式调用：

| 你说 | 它做 |
|---|---|
| `/learnharness-coach` 或「用 learnharness-coach：我想真正搞懂 X」 | 显式加载 skill，先测理解边界，再进入四阶段教学 |
| 「继续上次那个主题，从上次入口开始」 | 读取 `.codebuddy/learnharness/<主题>.md`，从上次记录的节点继续 |
| 「先别解释，继续问我」 | 维持在 Measure 或 Teach 的 quiz 环节，不提前讲答案 |
| 「换个问法」／「用我的项目场景举一个」 | 生成变式题或反例，检查能否迁移 |
| 「给我看依赖图」／「打开 viewer」 | 展示 Mermaid 计划 DAG、Cytoscape 知识图谱与教学轨迹 |
| 「收尾，保存这一轮并更新图」 | 更新理解账本并重新生成 `viewer/data.js` |

## 它解决什么

| 常见毛病 | 表现 | 后果 |
|---|---|---|
| 解释很多，理解没测 | 一上来就长篇讲解 | 熟悉感被误当成掌握 |
| 换问法就不会 | 只能复述原文结论 | 无法独立重建推理 |
| 跨会话从零开始 | 每次都要重新说明背景 | 进度无法累积 |

## 它怎么做的

- **Measure**：围绕目标前提提问，同时收集答案、信心与推理。
- **Plan**：把已确认与待修复节点画成依赖图，只推进当前入口。
- **Teach**：按 quiz → explain → quiz 推进一个推理步骤，必要时插入反例。
- **Practice**：用无提示题、变式题和反例题检查迁移。
- **收尾**：更新理解账本与离线查看器数据，记录下一步入口。

## 结构

```text
learnharness-coach/
├── SKILL.md
├── references/
│   ├── method.md
│   ├── prompts.md
│   └── graph-schema.md
├── viewer/
│   ├── index.html
│   ├── data.js
│   └── vendor/
├── examples/
│   └── selftest.md
├── README.md
├── CHANGELOG.md
├── LICENSE
├── .gitignore
└── .gitattributes
```

`viewer/index.html` 可直接用浏览器打开；它只加载同级 `data.js` 与 `vendor/` 中的本地脚本。

## License

本 skill 的文档、脚本与示例采用 MIT License，见 `LICENSE`。

`viewer/vendor/` 内的构建文件来自第三方上游：Mermaid 12.4.0（MIT）与 Cytoscape 3.35.0（MIT），来源与许可证说明见 `viewer/vendor/README.md`。这些文件不由本项目编写，页面运行时不会访问上游地址。
