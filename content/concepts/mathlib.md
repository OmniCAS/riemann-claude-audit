## 内容

Mathlib 是 Lean 社区维护的统一数学库：一个仓库、一套命名与组织约定，覆盖代数、分析、拓扑、测度论、数论、几何等领域。它最初为 Lean 3 编写，2023 年整体移植到 Lean 4。

源码按领域分目录：`Mathlib/Algebra`、`Mathlib/Analysis`、`Mathlib/NumberTheory`、`Mathlib/Topology`、`Mathlib/MeasureTheory` 等。一般性靠类型类实现：一条关于“群作用”或“赋范域”的定理，对一切实例同时成立，所以 \(\mathbb R\)、\(\mathbb C\)、\(p\) 进数共享同一套引理。文件 `Mathlib.lean` 导入全部模块。

每个修改以拉取请求的形式提交，由审稿人与维护者审阅，并且必须通过持续集成：整个库重新构建，通过一系列 linter（命名、文档、风格、可疑写法的检查）。官方维护预编译的 `.olean` 缓存，`lake exe cache get` 下载它，用户不必自己编译全部文件。Mathlib 没有传统意义上的发行版；每个提交对应一个固定的 Lean 工具链，引用 Mathlib 时必须说明是哪个提交。

与本书相关的部分在 `Mathlib/NumberTheory/LSeries/`：\(\zeta\) 函数（[[mathlib-riemann-zeta]]）、Dirichlet \(L\) 函数（[[mathlib-dirichlet-l-function]]）、函数方程与 \(\operatorname{Re}s\ge1\) 上的非零性（[[mathlib-dirichlet-continuation]]）、`RiemannHypothesis` 的定义（[[final-statement-rh]]）；以及 `Mathlib/NumberTheory/DirichletCharacter/`：Dirichlet 特征、导子与本原性（[[dirichlet-character]]）。

Mathlib 是陈述的公共词汇表。一个形式化陈述的含义取决于它用到的定义；如果这些定义都在一个公开、被广泛使用、经过审阅的库里，读者只需读懂这几个定义，而不必读完整个形式化。形式化只能在 Mathlib 之上加定义，不能改动 Mathlib 已有的常量（[[lean-kernel]]）。审稿看的是正确性与风格，但 Mathlib 的函数按约定在无定义处也取值（[[mathlib-junk-values]]），读陈述时仍要知道这些约定。

## 例子

Mathlib 有黎曼猜想的定义 `RiemannHypothesis`，却没有 Dirichlet \(L\) 函数广义黎曼猜想的定义。所讲的形式化在自己的 `Statements.lean` 中，用 Mathlib 的 `DirichletCharacter.LFunction` 写出 (S2)–(S4)（[[main-file]]）。另一个独立维护的猜想陈述库里有一份 GRH 的陈述，在 Mathlib 之上只要两行；社区证明了它与 (S4) 等价（[[community-checks]]）。

Mathlib 缺少的已知结果更多。所讲代码的背景库 `src/Lib` 有 495 个文件、约 17.7 万行代码，放的就是 Mathlib 尚缺、被归为文献中已知的结果，常常只证够用的弱形式（[[library-conventions]]）。

## 在本问题中的作用

`Statements.lean` 只导入 Mathlib，四个定义只用 Mathlib 的常量；`grh/lakefile.toml` 把 Mathlib 固定在官方仓库的一个提交上（[[toolchain-mathlib-pin]]）。陈述比对工具只能保证解答证明了挑战文件中的陈述，发现不了一个被改过的 Mathlib；所以知道用的是哪个官方提交，是读懂最终陈述的前提。

## 出处

- The mathlib Community 2020（The Lean Mathematical Library, CPP 2020）：Mathlib 的设计与组织。
- Mathlib，所钉的提交 `56a005855ea17e0b0958f73ec801ae140b0a1679`：`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`（`RiemannHypothesis`）、`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`、`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`。
- Lean，在提交 `72fead10` 处：`Statements.lean`、`grh/lakefile.toml`；`grh/INDEX.md`（`Lib` 的文件数与行数）。
- 讨论：zm-loeffler-grh-statement（Mathlib 有 RH 而无 GRH，GRH 的陈述在 Mathlib 之上只要两行）；repo-formal-conjectures-grh。
