## 内容

Lean 4 是一个开源的定理证明器，同时是一门函数式编程语言。一个 `.lean` 文件从源码到被接受的定理，依次经过下面几个组件。

1. **解析器。** 把文本读成语法树；语法可以扩展，`notation`、宏与自定义命令都在这一层。
2. **阐释器（elaborator）。** 把用户写的简写变成完全显式的项：补上隐式参数、解析类型类实例（例如 `ℂ` 上的加法从哪里来）、插入类型转换（`(n : ℂ)`）、做合一。
3. **策略框架。** `by` 后面的策略是用 Lean 写的程序，在阐释时运行，产出证明项；用户也可以自己写策略与命令。
4. **内核。** 一个小的检查器，逐个检查阐释产出的声明是否良类型，只有它接受的声明才进入环境（[[lean-kernel]]）。
5. **编译器与解释器。** 用来运行程序，包括运行策略本身。证明不依赖它们，除非用了 `native_decide` 这类借编译后的代码求值的策略；那样的证明会带上一条额外的公理（[[standard-axioms]]）。
6. **Lake 与 `.olean`。** 构建工具 Lake 按构建文件拉取固定版本的依赖并逐模块编译；每个模块编译成一个 `.olean` 文件，后面的模块通过 `import` 读入。

工程根目录的文件 `lean-toolchain` 写明编译器版本，工具 elan 据此安装对应的工具链。不同版本之间 `.olean` 不通用，Mathlib 的每个提交也只对应一个工具链。

可信的部分只有内核与公理。解析器、阐释器、策略与自动化只负责“造出一个项”；它们出错的后果是项不被内核接受，而不是错误的证明被接受。所以一个大量由程序生成、人难以阅读的形式化仍然可以被检查：要信任的是内核加三条公理，要人去读的是陈述（[[statement-faithfulness]]）。编辑器里没有报错只说明阐释成功；严格的说法是内核接受了声明，并且公理列表只有标准公理。

## 例子

一行定理走过的路：`theorem two_add_two : (2 : ℕ) + 2 = 4 := rfl`。解析器读出数字与 `+`；阐释器把数字解析为 `OfNat` 实例、把 `+` 解析为 `HAdd.hAdd`；`rfl` 是自反性 `a = a` 的证明，要求等号两边在定义上相等；内核算出 \(2+2\) 与 \(4\) 在定义上相等（自然数字面量用大整数运算加速），接受。这个定理不依赖任何公理。

同一个命题若用 `by native_decide` 证明，Lean 4.35.0 的文档说明：它用编译器计算可判定性实例，并把结果作为一条公理接受，这条公理会出现在 `#print axioms` 的输出中，可信基因此加上整个编译器（[[print-axioms]]）。

`grh/` 的构建文件定义四个库：`Lib`（背景库）、`New`（论证）、`Main`（根模块 `Statements` 与 `Main`）与 `Challenge`（上一级目录中的挑战文件，默认不构建）。

## 在本问题中的作用

所讲的代码固定在工具链 `leanprover/lean4:v4.35.0` 上，Mathlib 固定在一个提交上（[[toolchain-mathlib-pin]]）。这个版本已经带有陈述比对工具与多内核检查，所以构建、导出与比对可以用同一个版本（[[what-a-build-establishes]]）。`grh/lakefile.toml` 对全部文件设定的选项只影响阐释，不改变内核的规则（[[global-settings]]）。

## 出处

- de Moura–Ullrich 2021（L. de Moura, S. Ullrich, The Lean 4 Theorem Prover and Programming Language, CADE-28）：Lean 4 的架构。
- Avigad–de Moura–Kong–Ullrich（*Theorem Proving in Lean 4*）；Lean 语言参考手册（*The Lean Language Reference*）。
- Lean 4.35.0 的核心库：`Init/Tactics.lean`（`decide` 的 `native` 选项与 `native_decide` 的文档注释）。
- Lean，在提交 `72fead10` 处：`grh/lean-toolchain`、`grh/lakefile.toml`。
- 多内核检查：blog-demoura-verified-kernels；内核漏洞：blog-demoura-postmortem。
