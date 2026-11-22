## 内容

Lean 4 是一个开源的定理证明器，同时是一门函数式编程语言。一个 `.lean` 文件从源码到被接受的定理，依次经过下面几个组件：

1. **解析器。** 把文本读成语法树；语法可以扩展，`notation`、宏与自定义命令都在这一层。
2. **阐释器（elaborator）。** 把用户写的简写变成完全显式的项：补上隐式参数、解析类型类实例（例如 `ℂ` 上的加法从哪里来）、插入强制转换（`(n : ℂ)`）、做合一（[[elaborator-and-tactics]]）。
3. **策略框架。** `by` 后面的策略是用 Lean 写的程序，在阐释时运行，产出证明项；用户也可以自己写策略与命令（[[metaprogramming-lean]]）。
4. **内核。** 一个小的检查器，逐个检查阐释产出的声明是否良类型，只有它接受的声明才进入环境（[[lean-kernel]]）。
5. **编译器与解释器。** 用来运行程序，包括运行策略本身。证明不依赖它们，除非用了 `native_decide` 这类用编译后的代码求值的策略；那样的证明会带上额外的公理（[[standard-axioms]]）。
6. **Lake 与 `.olean`。** 构建工具 Lake 按 `lakefile` 拉取固定版本的依赖并逐模块编译（[[lake-build-system]]）；每个模块编译成一个 `.olean` 文件，后面的模块通过 `import` 读入（[[olean-environment-imports]]）。

**版本。** 项目根目录的文件 `lean-toolchain` 写明编译器版本，工具 elan 据此安装对应的工具链。不同版本之间 `.olean` 不通用，Mathlib 的每个版本也只对应一个工具链。

## 直观理解

可信的部分只有内核与公理。解析器、阐释器、策略、自动化、乃至生成证明脚本的程序，都只负责“造出一个项”；它们出错的后果是项不被内核接受，而不是错误的证明被接受。这就是为什么一个由程序大量生成、人难以阅读的开发仍然可以被检查：要信任的是内核加三条公理，要人去读的是陈述（[[statement-faithfulness]]）。代价是内核本身的漏洞会直接成为可信基的漏洞（[[kernel-soundness-bugs]]）。

## 例子

**一行定理走过的路。** `theorem two_add_two : (2 : ℕ) + 2 = 4 := rfl`：解析器读出数字与 `+`；阐释器把数字解析为 `OfNat` 实例、把 `+` 解析为 `HAdd.hAdd`，`rfl` 是自反性 `a = a` 的证明，要求等号两边在定义上相等；内核算出 \(2+2\) 与 \(4\) 在定义上相等（自然数字面量用大整数运算加速），接受。本站在 v4.33.1 上运行 `#print axioms two_add_two`，输出是 `'two_add_two' does not depend on any axioms`。

**编译器进入证明的样子。** 同样的命题改用 `by native_decide` 证明（`theorem t1 : 2 + 2 = 4 := by native_decide`），本站在 v4.33.1 上得到 `'t1' depends on axioms: [t1._native.native_decide.ax_1_1]`：编译代码的计算结果被记成一条新的公理，在公理列表里一眼可见。

**本站的版本文件。** 本仓库 `lean/lean-toolchain` 的内容是 `leanprover/lean4:v4.33.1`；`lean/lakefile.toml` 的 `require` 一节写明 `name = "mathlib"`、官方仓库的地址与一个 `rev`，即 tag v4.33.1 对应的提交，`lean/lake-manifest.json` 记下解析出的提交与全部传递依赖（[[mathlib]]）。

## 在本问题中的作用

- **开发的工具链。** 归档固定 `leanprover/lean4:v4.33.1` 与同版本的 Mathlib；这个版本包含 2026 年夏发现的内核漏洞的修复（[[toolchain-mathlib-pin]]、[[build-configuration]]）{{status:code-review}}。
- **本站核验的工具链。** 本站的 `lean/` 用同一工具链与同一 Mathlib 提交；comparator 与 lean4export 取 tag v4.33.0（两个工具仓库都没有 v4.33.1 的 tag），用 v4.33.1 构建 {{status:code-review}}。在此环境中，comparator 接受了四个末端定理（[[our-comparator-endgame]]、[我们的核验](#/our-check)）{{status:certified}}。
- **社区移植版。** 社区把开发移植到 Lean 与 Mathlib v4.36 并改用模块系统；移植版是另一份代码，需要另行核验（[[lean-module-system]]）{{status:third-party}}。
- **其他内核。** 除了 Lean 自带的内核，第三方还用独立实现的检查器重放了开发（[[independent-checkers]]、[[independent-checker-results]]）{{status:third-party}}。

## 常见误区

- **“Lean 检查过了”与“内核检查过了”。** 编辑器里没有红线只说明阐释成功；严格的说法是内核接受了声明，并且公理列表只有标准公理。
- **Lean 3 与 Lean 4。** 两者不兼容；Mathlib 已整体移植到 Lean 4，本书说的都是 Lean 4。
- **版本无关紧要。** 不同版本的内核修复、策略行为与 Mathlib 名字都不同；核验必须说明用的是哪个版本。

## 出处

- de Moura–Ullrich 2021（L. de Moura, S. Ullrich, The Lean 4 Theorem Prover and Programming Language, CADE-28）：Lean 4 的架构。
- Avigad–de Moura–Kong–Ullrich（*Theorem Proving in Lean 4*）；Lean 语言参考手册（*The Lean Language Reference*）。
- 本仓库：`lean/lean-toolchain`、`lean/lakefile.toml`、`lean/README.md`（comparator 与 lean4export 的版本）；本站的检查文件 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`、`Core.lean`（2026-11-22，`lean --version` 报告 4.33.1，提交 `819816b2e0a3bf405af45ae5c7af2491d8f5bee6`）。
- 归档：`lean-toolchain`、`lakefile.toml`、`lake-manifest.json`。
- 社区仓库：repo-community-pr66（v4.36 移植）。
- 内核漏洞：blog-demoura-postmortem；多内核检查：blog-demoura-verified-kernels。
