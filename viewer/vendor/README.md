# vendor 构建文件来源与许可证

本目录只保存两个离线 JavaScript 构建文件。页面运行时不访问下列地址，仅在准备 vendor 文件时用于核对来源。

| 文件 | 版本 | 上游包 | 来源 | 许可证 |
| --- | --- | --- | --- | --- |
| `mermaid.min.js` | 12.4.0 | `mermaid@12.4.0` | https://cdn.jsdelivr.net/npm/mermaid@12.4.0/dist/mermaid.min.js | MIT |
| `cytoscape.min.js` | 3.35.0 | `cytoscape@3.35.0` | https://cdn.jsdelivr.net/npm/cytoscape@3.35.0/dist/cytoscape.min.js | MIT |

版本通过 npm registry 元数据核对：`mermaid@12.4.0` 与 `cytoscape@3.35.0` 的 `license` 字段均为 `MIT`。Cytoscape 构建文件首部同时保留版权与 MIT 授权声明；Mermaid 上游项目以 MIT 许可证发布。

这两个文件是第三方上游构建，不由本项目自行编写；本查看器的自有代码位于 `index.html` 与 `data.js`。
