下表取自 MIT 的核验记录（2026-11-22 04:35 UTC 的状态）。记录核验的归档 SHA-256 与本站下载的一致（[来源、版本与哈希](#/provenance)）；表中各项本站都没有复现 {{status:third-party}}。

| 步骤 | 状态 |
|---|---|
| 用 `lean` 构建全部 175,187 个模块 | 通过，0 错误 |
| 五个定理的 `#print axioms` | 通过：`[propext, Classical.choice, Quot.sound]` |
| Mathlib `.olean` 与官方缓存比对 | \(8,322 + 378\) 个文件逐字节一致 |
| 离线沙箱 `lake build Main` | 通过；导出 61,570,595,788 字节，与已发布的导出一致 |
| 沙箱 `.olean` 与清单比对 | \(175,186 / 175,187\) 一致（`LocModel.olean` 不确定，38 字节的约束变量名差异，导出不受影响） |
| `leanchecker` 逐模块内核重放 | \(175,187 / 175,187\) 通过 |
| nanoda（完整导出） | 接受，80 线程 27 分 42 秒 |
| lean4lean（逐模块） | 175,187 通过（5 个模块提高燃料上限后通过） |
| con-leche `--verified`（完整导出） | 接受，1,468,418 个声明 |
| con-leche `--compare`、con-ron `--compare` | 接受：五个定理均由解答证成 |
| Lean 官方默认内核与 paranoid 内核（完整导出） | **运行中，尚无结论** |
| `lake comparator`（v4.36.0）全流程 | **运行中**：陈述比对与公理检查已在一次运行中通过，内核阶段未完 |

## 措辞的差别

社区博客（2026-11-21）称开发已由“包括 Lean 官方内核在内”的多个检查器核验。MIT 记录更晚，列出官方内核对完整导出的检查仍在运行；记录中通过的 `leanchecker` 是逐模块重放。两者措辞不一致，本站以记录为准 {{status:third-party}}。

## 这些检查说明什么

如果官方内核对完整导出的检查也通过，那么在 Lean 内核可靠的前提下，五个最终陈述就被确立了；这与所有中间定义是否名副其实无关 {{status:paper}}。它们不说明：以经典定理命名的中间陈述就是那些定理；论证能被压缩成人能检查的证明；1700 万行中哪些是逻辑上必需的 {{status:paper}}。

## 出处

- MIT 的核验记录：Andrew Sutherland，<https://math.mit.edu/~drew/grh/>，本站引用的是 2026-11-22 04:35 UTC 的状态（其中 lean4lean 取提交 `67f63b0c`，`lake comparator` 取 v4.36.0）。
- 社区博客：Lean 社区博客文章，2026-11-21，<https://leanprover-community.github.io/blog/posts/riemann-hypothesis/>。
