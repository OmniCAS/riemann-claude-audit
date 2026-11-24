## 内容

Lean 的阐释器、策略与命令都是用 Lean 自己写的，用户也可以写同样的程序，这就是**元编程**（metaprogramming）。元程序在构建时运行，作用于阐释器的状态与环境。常见的入口有：

1. 语法层面的宏与记号（`macro`、`syntax`、`notation`）：把一段语法改写成另一段，不产生声明；
2. 自定义的阐释器与策略（`elab` 与策略的定义）：产出项，项仍交给内核；
3. 当场运行的命令与策略程序（`run_cmd`、`run_tac`）；
4. 在导入时运行的初始化代码（`initialize`）；
5. 环境的接口：`addDecl` 把一个声明交给内核，内核接受才加入环境；`modifyEnv` 修改环境的扩展，例如 `simp` 引理集或“库建议”的黑名单。

从信任的角度，只有一类元程序是危险的：绕过内核把常量放进环境的那一类。Lean 的底层接口原则上允许不经检查地加入声明，选项 `debug.skipKernelTC` 也可以让内核跳过类型检查。另一类风险不在证明上，而在构建上：元程序可以读写文件、访问网络，所以不可信的构建要隔离（[[third-party-build]]）。宏、策略与只改扩展的命令只产出项或改变阐释的方式，项仍要过内核（[[elaborator-and-tactics]]）。

对第一类风险的防线不是扫描，而是重新检查：逐模块重放与完整导出的独立检查，对环境中的每一个声明从头检查一遍，不管它当初是怎样被加入的（[[independent-checkers]]）。

## 例子

归档中会执行代码的元程序全部读过 {{status:code-review}}：

| 位置 | 做什么 | 对内核的影响 |
|---|---|---|
| `BuildAid/D1` 至 `D5` | 用 `run_cmd` 与 `modifyEnv` 往“库建议”的黑名单里各加一个名字 | 无，不涉及定理 |
| `CutCptCopy.lean` | 一条命令用 `addDecl` 把一批定义与定理改名复制，并替换其中的常量名；只调用一次 | 每个副本都交内核检查 |
| `OwnStruct.lean` | 一个策略按结构体字段重组证明项并赋给目标；一条只打印信息的命令 | 内核是唯一的检查 |
| `HeckeNonvanishing/Imports.lean` | 一个把阐释后的项直接赋给目标、不比对类型的策略，经几个小宏在 67 个文件中使用 | 内核是唯一的检查 |
| 各处的 `run_tac` | 32 处：30 处在 `exact` 前把全部假设移回目标，2 处是短的程序块，其中一处把一个假设直接赋给目标 | 产出项，内核检查 |
| 一个 `@[positivity]` 扩展 | 为 `positivity` 策略加一条规则 | 产出项，内核检查 |

另有 2 个 `partial def`，都在这些元编程文件里；在内核看来它们是不能展开的常量，不能用来证明任何关于它们的递归方程的事。全库没有 `syntax` 与顶层的 `notation`，没有 `initialize`，没有任何 `debug.` 选项，也没有读写文件、启动进程或读取环境变量的代码。风险构造的完整计数见[风险构造扫描](#/risk-scan)。

## 在本问题中的作用

这张表说明归档中没有一处元程序关闭或绕过内核检查；改名复制经 `addDecl` 交给内核，不比对类型的策略把检查留给内核。社区的核验笔记独立地记下了同样的清单。正因为有不比对类型的策略，“内核接受”在这里是唯一的证据，所以第三方用多个独立实现的内核重新检查导出，而不只依赖构建（[[independent-checker-results]]）。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）：宏、语法扩展、阐释器与策略的编写、环境扩展与 `addDecl`。
- 归档（alpoge-lean-archive）：`src/BuildAid/D1.lean` 至 `D5.lean`；`src/Formalism/HermitianCurvature/HermitianCurvatureProofs/CutCptCopy.lean`（`cpt_copy_thms`，在 `CutMainCpt.lean` 中调用）；`src/Formalism/LocalToGlobal/NumberFieldFamilies/OwnStruct.lean`（`kcopy`、`#kcopy_probe`）；`src/Formalism/LocalToGlobal/IndefiniteReal/HeckeNonvanishing/Imports.lean`（`kexactB`）；`…/TotientGaloisClasses/EvalFrameOrd.lean`（`@[positivity]` 扩展）。本书的审查报告（2026-11-22，未公开）第 2 节。
- 社区的核验笔记：repo-community-notes 的“Static scan”一节（元编程清单，67 个文件）；`run_tac` 的个数按本书对归档的计数（32 处）；repo-community-issue2。
