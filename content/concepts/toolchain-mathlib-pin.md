## 内容

一份 Lean 形式化的含义取决于它所用的 Lean 与 Mathlib 的版本：内核的修复、策略的行为、Mathlib 中定义的细节与名字都随版本变化（[[lean-4]]、[[mathlib]]）。所以本书讲的代码连同它的工具链一起固定。

### 展开版与紧凑版的固定

重写版仓库所钉提交中的两个文件夹 `grh/` 与 `grh-compact/` 用同一套固定：

- 工具链文件 `lean-toolchain` 写 `leanprover/lean4:v4.35.0`。
- 构建文件 `lakefile.toml` 只要求一个依赖：官方仓库的 Mathlib，固定在一个提交上（见出处）。清单 `lake-manifest.json` 记下 Mathlib 与它的八个传递依赖（plausible、LeanSearchClient、import-graph、ProofWidgets、aesop、quote4、batteries、lean4-cli）各自的提交，都指向官方仓库。
- 构建文件对全部文件设定几个选项：关闭自动隐式参数，`maxSynthPendingDepth = 3`，`maxHeartbeats = 4000000`，一个打印选项，以及线程栈大小 `--tstack=400000`（[[global-settings]]）。

仓库说明给出的构建步骤是 `lake exe cache get`（下载所钉 Mathlib 的预编译缓存）、`lake build`，再用 `lake env lean scripts/PrintAxioms.lean` 列出五个定理的公理。在 12 核、24 GB 内存的机器上，一次构建要一到两小时；没有 Mathlib 缓存时再加约 85 分钟。

### 原始归档的固定

原始归档固定的是 Lean v4.33.1 与 Mathlib tag v4.33.1 所指的提交。那时比对工具 `lake comparator` 从 Lean 4.35 起才有，所以社区的流程是用 v4.33.1 构建并导出，再用 v4.36.0 的工具检查导出；导出工具 lean4export 取 tag v4.33.0，用 v4.33.1 编译。2026-11-22，社区仓库把原始代码整体升级到 Lean 与 Mathlib v4.36.0，那已是另一份代码（[[community-repo-drift]]）。

展开版所钉的 v4.35.0 已带比对工具，构建、导出与比对可以用同一个版本，不必跨版本。

## 例子

| 对象 | Lean | Mathlib | 依据 |
|---|---|---|---|
| 展开版 `grh/`、紧凑版 `grh-compact/` | v4.35.0 | 所钉的提交 | 两个文件夹的 `lean-toolchain` 与 `lake-manifest.json` |
| 主线文本附录 E 的重建 | 4.35.0（Lake 5.0.0） | 同一提交 | 附录 E.1 的版本表 |
| 原始归档 | v4.33.1 | tag v4.33.1 | 归档的 `lean-toolchain` 与清单 |
| 社区仓库 2026-11-22 的流程 | 构建与导出 v4.33.1，比对 v4.36.0 | tag v4.33.1 | 社区仓库的说明（“Two Lean versions”一段） |
| 社区仓库 PR #66 之后 | v4.36.0 | v4.36.0 | repo-community-pr66 |

本书引用的 Mathlib 名字与文件路径，都指展开版所钉的 Mathlib 提交。

## 在本问题中的作用

版本固定使“读的是哪一份 Mathlib、哪一个内核”有确定的答案。最终陈述只用 Mathlib 的定义（[[main-file]]），而比对工具只能保证解答证明了挑战文件中的陈述，发现不了一个被改过的 Mathlib；所以知道用的是哪个官方提交，是读懂陈述的前提。他人在这个工具链上做过哪些检查，见[[community-checks]]。

## 出处

- repo-grh-lean，提交 `72fead102f663d5c7a407964a13dc0cf9d977207`：`grh/lean-toolchain`、`grh/lakefile.toml`、`grh/lake-manifest.json`（Mathlib `56a005855ea17e0b0958f73ec801ae140b0a1679`；plausible `dfa4f381`、LeanSearchClient `d6b4c7be`、import-graph `a41f0e9a`、ProofWidgets `df72b022`、aesop `4a174c49`、quote4 `dce0ad79`、batteries `66e46918`、lean4-cli `c24fe607`）；`grh-compact/` 的同名文件；`README.md` 与 `grh/README.md` 的“Build”一节。
- Liu，*The Rhythm of Primes*，附录 E.1（第 490 页：Lean 4.35.0 的提交 `eb6cafb7290e8bd5f2937522d8d804f58f02bafc`、Lake 5.0.0、Mathlib 提交）。
- 原始归档：alpoge-lean-archive（Lean 与 Mathlib v4.33.1；Mathlib 提交 `0df444a360eaa60ab8c11dca51a86af692955474`）。
- 社区仓库（repo-community）2026-11-22 的说明“Checking it”与核验笔记（repo-community-notes）的“Lean version”“Tools”两节；repo-community-pr66。
- 内核修复：blog-demoura-postmortem；多个独立内核：blog-demoura-verified-kernels。
