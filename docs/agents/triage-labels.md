# Triage 标签

技能用五个标准三角角色说话。本文件把这些角色映射到本仓库 issue tracker 里实际使用的标签字符串。

| 技能里的角色 | 本仓库的标签 | 含义 |
| --- | --- | --- |
| `needs-triage` | `needs-triage` | 维护者需要先评估这条议题 |
| `needs-info` | `needs-info` | 等报告者补充信息 |
| `ready-for-agent` | `ready-for-agent` | 规格已完整，可交给无人值守的 agent 直接做 |
| `ready-for-human` | `ready-for-human` | 需要人来实现 |
| `wontfix` | `wontfix` | 不做 |

技能提到某个角色时（例如「打上 AFK-ready 三角标签」），用本表对应的标签字符串。

要改叫法，只改「本仓库的标签」这一列。

## 收口状态

`resolved` 不是三角角色，而是议题的生命周期终点，收口时写入（见 `issue-tracker.md`「当技能要求收口」）。一个文件只有一行 `Status:`，因此它的取值在「开着的三角标签」与 `resolved` 之间二选一，不并列写。
