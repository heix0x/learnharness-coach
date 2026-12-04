# Domain Docs

工程类技能在探索本仓库时，如何消费这里的领域文档。

## 探索之前先读这些

- 仓库根的 **`GLOSSARY.md`**；或
- 仓库根的 **`GLOSSARY-MAP.md`**（若存在）：它指向每个上下文各一份 `GLOSSARY.md`，读与当前主题相关的那几份。
- **`docs/adr/`**：读与你要动的那块相关的 ADR。多上下文仓库还要看 `src/<context>/docs/adr/` 里上下文级的决策。

这些文件不存在就**静默跳过**：不要提示缺失，也不要主动建议先创建。`/domain-modeling` 技能（经 `/grill-with-docs` 和 `/improve-codebase-architecture` 触达）会在术语或决策真正定下来时再惰性创建。

## 文件结构

单上下文仓库（绝大多数仓库）：

```
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-xxx.md
│   └── 0002-xxx.md
└── src/
```

多上下文仓库（以根目录存在 `GLOSSARY-MAP.md` 为标志）：

```
/
├── GLOSSARY-MAP.md
├── docs/adr/                          ← 全系统决策
└── src/
    ├── ordering/
    │   ├── GLOSSARY.md
    │   └── docs/adr/                  ← 该上下文的决策
    └── billing/
        ├── GLOSSARY.md
        └── docs/adr/
```

## 沿用词汇表里的词

当你的产出要指称某个领域概念（issue 标题、重构提案、假设、测试名）时，用 `GLOSSARY.md` 里定义的词，不要漂移到它明确回避的同义词。

你要的概念还不在词汇表里，这本身是个信号：要么你在发明项目不用的词（重新想想），要么确实有缺口（留待 `/domain-modeling` 处理）。

## 撞上 ADR 就明说

如果你的产出与某条已有 ADR 冲突，显式提出来，别默默覆盖：

> _与 ADR-0007（事件溯源订单）冲突，但值得重开，因为……_
