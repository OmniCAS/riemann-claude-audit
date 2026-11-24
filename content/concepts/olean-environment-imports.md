## 内容

**模块与 `.olean`。** 一个 `.lean` 文件是一个模块。编译后得到 `.olean` 文件：其中序列化了这个模块新加入的全部声明（常量的类型与值）以及附加信息（实例表、`simp` 引理集、文档注释、记号等）。Lake 还为每个模块写下 `.ilean`（索引）与哈希、跟踪文件，用来判断是否需要重新编译（[[lake-build-system]]）。

**环境。** 环境是某一时刻全部常量的表：名字 \(\mapsto\) 宇宙参数、类型、值（对定义与定理）。文件开头的 `import M` 读入 `M` 的 `.olean`，并递归地读入 `M` 所导入的一切；这些模块的集合称为**导入闭包**，读完后的环境包含闭包中每个模块的每个声明。

**两种“依赖”。**

1. **导入闭包**（文件层面）：一个文件传递地导入了哪些模块。
2. **依赖锥**（定义层面）：一个定理的类型与证明项中出现的常量，以及这些常量的类型与值中出现的常量，如此递归下去得到的集合（[[dependency-cone]]）。

前者决定“读入了什么”，后者才是“用到了什么”；两者可以相差很多。

**加载不等于检查。** `import` 读入 `.olean` 时不重新运行[[lean-kernel|内核]]；`.olean` 中的声明被当作当初编译时已检查过的。要确认整条依赖链，需要逐模块重放（`leanchecker`），或把整个环境导出成文本、再用检查器从头检查（[[lean4export]]、[[independent-checkers]]）。

## 直观理解

导入闭包像一本书的参考文献目录，依赖锥像正文里实际引用的那些条目。一个只写 `import Mathlib` 的文件“导入”了整个 Mathlib，但它的证明可能只用到其中很小一部分。对一个巨大的生成式开发，“某个文件在导入图里”几乎什么也说明不了；要回答“哪些代码是证明必需的”，必须看定义层面的依赖锥。

## 例子

**本书的末端证明。** `lean/Challenge/Endgame.lean` 与 `lean/Solution/Endgame.lean` 都只有一行导入 `import Mathlib`。本书在固定的工具链上写了一个小的元程序，读入 Mathlib 与本书的解答之后数得：

| 量 | 数目 |
|---|---|
| 导入闭包中的模块（含 Lean 核心库与 Mathlib 的依赖） | 10,499 |
| 环境中的常量 | 771,150 |
| 四个末端定理的依赖锥（递归闭合类型与值） | 57,151 个常量，分布在 1,843 个模块中 |
| 其中仅 `RiemannHypothesis` 这个定义的依赖锥 | 52,533 个常量 |

依赖锥只占环境的约 7%；而且其中绝大部分来自陈述本身：`riemannZeta` 的定义要用到 Hurwitz \(\zeta\) 函数、Jacobi theta 函数的 Mellin 变换、测度与积分，证明只在此之外多用了约 4,600 个常量。Mathlib 自己的源码目录中有 8,311 个 `.lean` 文件，构建目录中有 8,322 个 `.olean`。

**归档。** `Main` 的静态导入闭包覆盖全部 175,187 个模块（[[import-closure]]）{{status:code-review}}；而据社区数据，内核层的依赖闭包约 148 万个常量，其中被用到的项目声明约 80 万个（[[dependency-cone-data]]）{{status:third-party}}。完整导出文件有 61,570,595,788 字节，con-leche 从导出检查了 1,468,418 个声明 {{status:third-party}}。社区移植版删去了 15,068 个不可达文件而陈述不变（[[dependency-cone-data]]）{{status:third-party}}。

## 在本问题中的作用

- **为什么“在导入图里”说明不了什么。** 导入闭包包含一切，所以网站的代码图中“主链”标记只说明子树里有主链上的文件（[代码图](#/code-graph)）；判断死代码要用依赖锥（[[dependency-cone]]、[[dependency-cone-data]]）。
- **为什么检查要重放或导出。** 只加载 `.olean` 不重新检查，所以第三方的核验分为逐模块重放（`leanchecker`，175,187 个模块全部通过）与完整导出的独立检查（[[third-party-build]]、[[independent-checker-results]]）{{status:third-party}}。本书的 comparator 运行把挑战与解答各自导出，再交给内核检查（[[endgame-reduction]]）{{status:certified}}。
- **`.olean` 的可复现性。** `.olean` 中存有构建目录的绝对路径，所以清单的哈希只能在相同目录复现；沙箱重建中 175,186 个与清单一致，唯一不一致的 `LocModel.olean` 差 38 字节的约束变量名，导出不受影响（[[nondeterministic-olean]]）{{status:third-party}}。Mathlib 的 `.olean` 与官方缓存逐字节一致 {{status:third-party}}。

## 常见误区

- **导入闭包的大小就是证明的大小。** 不是；末端的例子里两者相差十几倍，归档里也是如此。
- **`.olean` 一致就等于检查过。** 逐字节一致说明产物相同，不说明有人重新运行了内核；检查要另做。
- **依赖锥只有证明。** 依赖锥也包含陈述用到的全部定义；对本书的末端定理，陈述的部分反而是大头。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）：模块、导入与环境。
- 本仓库：`lean/Challenge/Endgame.lean`、`lean/Solution/Endgame.lean`；依赖锥的计数脚本 `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`（本书 2026-11-22 运行，工具链 v4.33.1）。
- 社区仓库：repo-community-issue2（导入锥覆盖全部模块）、repo-community-issue6（`.olean` 哈希依赖构建目录）、repo-community-pr66（删去不可达文件）。
- MIT 的核验记录（verify-mit-sutherland）：导出的大小、Mathlib `.olean` 的比对、沙箱 `.olean` 与清单的比对、con-leche 的结果。
- 依赖数据：data-shore-dependencies、zulip-depmap、data-kanani-explorer（内核层依赖闭包与被用到的声明）。
