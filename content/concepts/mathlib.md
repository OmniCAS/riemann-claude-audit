## 内容

**它是什么。** Mathlib 是 Lean 社区维护的统一数学库：一个仓库、一套命名与组织约定，覆盖代数、分析、拓扑、测度论、数论、几何等领域。它最初为 Lean 3 编写，2023 年整体移植到 Lean 4。

**组织。** 源码按领域分目录：`Mathlib/Algebra`、`Mathlib/Analysis`、`Mathlib/NumberTheory`、`Mathlib/Topology`、`Mathlib/MeasureTheory` 等。一般性靠类型类实现：一条关于“群作用”或“赋范域”的定理，对一切实例同时成立，所以 \(\mathbb R\)、\(\mathbb C\)、\(p\) 进数共享同一套引理。文件 `Mathlib.lean` 导入全部模块。

**审稿与持续集成。** 每个修改以拉取请求的形式提交，由审稿人与维护者审阅，并且必须通过持续集成：整个库重新构建、通过一系列 linter（命名、文档、风格、可疑写法的检查）。官方维护预编译的 `.olean` 缓存，`lake exe cache get` 下载它，用户不必自己编译全部文件。

**版本。** Mathlib 没有传统意义上的发行版；每个提交对应一个固定的 Lean 工具链，并有与 Lean 版本同名的 tag。本站与归档都用 tag v4.33.1 对应的提交（提交号见出处）。

**与本书相关的部分。** `Mathlib/NumberTheory/LSeries/`：\(\zeta\) 函数（[[mathlib-riemann-zeta]]）、Dirichlet \(L\) 函数（[[mathlib-dirichlet-l-function]]）、函数方程、\(\operatorname{Re}s\ge1\) 上的非零性（[[mathlib-dirichlet-continuation]]）、`RiemannHypothesis` 的定义（[[mathlib-riemann-hypothesis]]）；`Mathlib/NumberTheory/DirichletCharacter/`：Dirichlet 特征、导子与本原性（[[dirichlet-character]]）；`Mathlib/Analysis/Analytic/` 与 `Mathlib/Analysis/Complex/`：恒等定理、Cauchy 估计（[[identity-theorem-isolated-zeros]]、[[cauchy-estimates]]）。

## 直观理解

Mathlib 是陈述的公共词汇表。一个形式化陈述的含义取决于它用到的定义；如果这些定义都在一个公开、被广泛使用、经过审阅的库里，审查者只需读懂这几个定义，而不必读完一份 1700 万行的开发。所以“最终陈述只用 Mathlib 的定义”是可审查性的关键：开发只能在 Mathlib 之上**加**定义，不能改动 Mathlib 已有的常量（[[lean-kernel]]）。

## 例子

**规模。** 在本站固定的检出中，`Mathlib/` 目录下有 8,311 个 `.lean` 文件，构建目录中有 8,322 个 `.olean`；`import Mathlib` 连同 Lean 核心库与 Mathlib 的依赖共读入 10,499 个模块、771,150 个常量（[[olean-environment-imports]]）。

**本站的依赖声明。** 本仓库 `lean/lakefile.toml` 用一个 `require` 块指定 `name = "mathlib"`、官方仓库与 `rev`，`lean/lake-manifest.json` 记下解析出的提交以及传递依赖 plausible、LeanSearchClient、import-graph 等的提交。

**Mathlib 有什么、没有什么。** 它有 `RiemannHypothesis` 的定义，却没有 Dirichlet \(L\) 函数的广义黎曼猜想的定义；开发在自己的 `Statements.lean` 中用 Mathlib 的 `DirichletCharacter.LFunction` 写出 (S2)–(S4)（[[grh-dirichlet]]、[[statements-file]]）{{status:code-review}}。独立编写的猜想陈述库里另有一份 GRH 的陈述（[[formal-conjectures-statements]]）。本站在固定版本中没有找到 Perron 公式与 Landau 关于非负系数的定理（[[perron-formula]]、[[landau-nonnegative-coefficients]]）。

## 在本问题中的作用

- **同一个提交。** 归档固定的 Mathlib 是官方仓库 tag v4.33.1 对应的提交，传递依赖都指向官方仓库（[[toolchain-mathlib-pin]]、[构建配置](#/build-config)）{{status:code-review}}；本站的 `lean/` 用同一提交 {{status:code-review}}。MIT 的记录称，Mathlib `.olean` 与官方缓存的比对中 \(8{,}322+378\) 个文件逐字节一致 {{status:third-party}}。
- **最终陈述只用 Mathlib。** 五个最终陈述与 `Statements.lean` 中的四个定义只用 Mathlib 的常量，名字没有被遮蔽（[[statement-resolution-check]]）{{status:code-review}}。
- **末端证明只用 Mathlib。** 本站的 `Solution/Endgame.lean` 只导入 Mathlib，用到的是十条 Mathlib 事实（[[standard-facts-m1-m10]]）；comparator 接受了它（[[our-comparator-endgame]]）{{status:certified}}。
- **社区移植版。** 移植版改用 Mathlib v4.36.0，许多名字与 API 已经改变；结论要在新版本上重新核验（[[lean-module-system]]）{{status:third-party}}。

## 常见误区

- **“在 Mathlib 里”等于“每个定义的含义都被人核对过”。** 审稿看的是正确性与风格，但 Mathlib 的函数按约定在无定义处也取值（[[mathlib-junk-values]]）；读陈述时仍要知道这些约定。
- **版本不重要。** 名字、引理的假设与定义细节随版本变化，例如级数求和的接口；引用 Mathlib 时必须说明提交。
- **Mathlib 包含 GRH。** 它只有 \(\zeta\) 的 RH 的定义（[[mathlib-riemann-hypothesis]]）。
- **状态“Mathlib”与“经典”是一回事。** 本站标 `mathlib` 的结果已在 Mathlib 中形式化；标 `classical` 的是标准文献中的结果，不一定有形式化。

## 出处

- The mathlib Community 2020（The Lean Mathematical Library, CPP 2020）：Mathlib 的设计与组织。
- Mathlib：<https://github.com/leanprover-community/mathlib4>，本站固定提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1）。
- 本仓库：`lean/lakefile.toml`、`lean/lake-manifest.json`；计数与依赖锥 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（2026-11-22）。
- 归档：`lakefile.toml`、`lake-manifest.json`、`src/Statements.lean`。
- MIT 的核验记录（verify-mit-sutherland）：Mathlib `.olean` 与官方缓存的比对；社区仓库的核验笔记（repo-community-notes）。
- 讨论：zm-loeffler-grh-statement（Mathlib 有 RH 而无 GRH）；repo-formal-conjectures-grh；repo-community-pr66（v4.36 移植）。
