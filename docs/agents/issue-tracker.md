# Issue tracker：本地 Markdown

本仓库的议题与规格以 Markdown 文件存放在 `.scratch/` 下。

## 约定

- 一个特性一个目录：`.scratch/<feature-slug>/`
- 规格文件：`.scratch/<feature-slug>/spec.md`
- 实现议题：一票一文件，`.scratch/<feature-slug>/issues/<NN>-<slug>.md`，从 `01` 开始编号；不要写成单个合并的 tickets 文件
- 三角状态写在每个议题文件靠近顶部的一行 `Status:`（取值见 `triage-labels.md`）
- 评论与对话历史追加到文件末尾的 `## Comments` 标题下

## 当技能要求「发布到 issue tracker」

在 `.scratch/<feature-slug>/` 下新建文件（目录不存在就创建）。

## 当技能要求「取出相关议题」

读取被引用的那个路径的文件；用户通常直接给出路径或编号。

## Wayfinding 操作

供 `/wayfinder` 使用。**地图**是一个文件，每个议题对应一个**子文件**。

- **地图**：`.scratch/<effort>/map.md`（承载 Notes / Decisions-so-far / Fog 正文）。
- **子议题**：`.scratch/<effort>/issues/NN-<slug>.md`，从 `01` 编号，问题写在正文里。一行 `Type:` 记录类型（`research`/`prototype`/`grilling`/`task`），一行 `Status:` 记录 `claimed`/`resolved`。
- **阻塞**：顶部一行 `Blocked by: NN, NN`。当它列出的每个文件都是 `resolved` 时，本议题才算解锁。
- **前沿（frontier）**：扫描 `.scratch/<effort>/issues/`，取「未关闭、未被阻塞、未被认领」的文件，编号最小者优先。
- **认领**：开工前先写 `Status: claimed` 并保存。
- **解决**：在 `## Answer` 标题下补答案，置 `Status: resolved`，再把一条上下文指针（要点 + 链接）追加到 `map.md` 的 Decisions-so-far。
