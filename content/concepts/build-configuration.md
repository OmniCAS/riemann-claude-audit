## 内容

归档的构建由三个文件决定：工具链文件固定编译器版本为 Lean v4.33.1；清单文件把九个依赖包各自固定到一个提交；配置文件说明包的结构与编译选项（[[lake-build-system]]）。配置文件是声明式的 TOML。它的顶层与选项部分如下：

```toml
name = "tree"
srcDir = "src"
defaultTargets = ["BuildAid", "CompanionTheory", "Development", "Formalism", "GroundTheory",
  "GroundTheoryFields", "Lemmata", "PositivityTheory", "ReciprocityTheory", "Supplements", "Main"]
moreLeanArgs = ["--tstack=400000"]

[leanOptions]
autoImplicit = false
relaxedAutoImplicit = false
maxSynthPendingDepth = 3
pp.unicode.fun = true
maxHeartbeats = 4000000
```

其后是一个依赖表与十一个库表（TOML 的表数组）：

| 表 | 内容 |
|---|---|
| 依赖 | `name = "mathlib"`，`git` 为 Mathlib 的官方仓库，`rev` 为 tag v4.33.1 所指的提交（见出处） |
| 库 `BuildAid`、`CompanionTheory`、`Development`、`Formalism`、`Lemmata`、`PositivityTheory`、`ReciprocityTheory`、`Supplements` | 各以同名目录的通配符 `<目录>.+` 为成员 |
| 库 `GroundTheory` | `GroundTheory` 下除局部域与整体域以外的十个子目录 |
| 库 `GroundTheoryFields` | `GroundTheory.LocalFields` 与 `GroundTheory.GlobalFields`；另设 `synthInstance.maxHeartbeats = 400000` |
| 库 `Main` | 以 `Statements` 与 `Main` 两个文件为根 |

逐项看：`moreLeanArgs` 只给编译器加大线程栈；`leanOptions` 关闭自动隐式参数，并调高阐释器的资源上限，这些都只影响阐释（[[elaboration-options]]）；依赖只有 Mathlib 一个，固定在官方仓库的一个提交上，其传递依赖由清单固定。十一个库按目录的通配符划分，`GroundTheory` 拆成两个库，其中讲局部域与整体域的那一个另把实例搜索的上限调高到 400,000；最后一个库以写出四个命题的文件与写出五个定理的文件为根。

这份配置不执行任何代码。如果包用 Lean 文件来写配置，加载配置本身就会运行其中的 Lean 程序；归档里没有这样的文件，也没有脚本，除了这三个文件，归档中没有任何非 `.lean` 的文件 {{status:code-review}}。会执行代码的只有源码中的元程序，它们在构建时运行，单独审查（[[metaprogramming-lean]]）。

## 例子

各库的精确规模如下（按源码目录统计；构建配置与元编程的总览见[构建配置](#/build-config)）：

| 库 | 文件 | 行数 |
|---|---|---|
| Development | 141,928 | 12,232,663 |
| Formalism | 18,254 | 3,200,748 |
| GroundTheory | 8,507 | 1,119,138 |
| ReciprocityTheory | 3,845 | 563,016 |
| CompanionTheory | 2,027 | 194,218 |
| PositivityTheory | 449 | 55,130 |
| Lemmata | 167 | 9,232 |
| Supplements、BuildAid 与两个顶层文件 | 10 | 70 |
| 合计 | 175,187 | 17,374,215 |

源码共 1,030,531,854 字节，非空行 15,531,759 行，没有一行注释，也没有文档字符串。按关键字计，有 818,755 个定理或引理声明，242,067 个定义、缩写、结构、类、实例或归纳类型声明。八成的文件、七成的行在一个库里；最小的几个库加起来只有 70 行，其中写出五个定理的文件只有几行 {{status:code-review}}。

## 在本问题中的作用

构建配置是审查的第一步：它决定了用哪个编译器、哪一版 Mathlib、哪些文件参与构建，以及构建时会不会执行配置之外的代码。固定的版本使第三方的构建可以复现（[[toolchain-mathlib-pin]]、[[third-party-build]]）；声明式的配置使隔离构建时只需防范源码中的元程序。规模的数字说明了为什么没有人能逐行审读：按文件导入，全部文件都在最终定理的导入闭包中（[[import-closure]]），真正用到的部分要由依赖锥来量（[[dependency-cone-data]]）。

## 出处

- 归档（alpoge-lean-archive）：`lakefile.toml`、`lean-toolchain`、`lake-manifest.json`；本书 2026-11-22 的阅读。配置中的依赖是 <https://github.com/leanprover-community/mathlib4> 的提交 `0df444a360eaa60ab8c11dca51a86af692955474`（tag v4.33.1）。
- 规模与声明数：repo-community-notes 的“Size”一节（按库的文件与行数、字节数、非空行、无注释、按关键字的声明数），与本书按目录的统计一致。
- Lake 的声明式配置与 Lean 文件配置的区别：Lean 语言参考手册中关于 Lake 的部分。
