## 内容

Lean 的选项用 `set_option` 在文件或声明中设置，也可以在构建配置中对所有文件统一设置（[[lake-build-system]]）。绝大多数选项只改变阐释器的资源或行为，不改变内核的规则（[[elaborator-and-tactics]]）。按作用分三类：

1. 资源上限。`maxHeartbeats` 限制阐释一个声明可以做的工作量（以千次心跳计，默认 \(200{,}000\)），`synthInstance.maxHeartbeats` 限制实例搜索（默认 \(20{,}000\)），`maxRecDepth` 限制递归深度，`maxSynthPendingDepth` 限制实例搜索中待定问题的嵌套。调高它们只让阐释器肯花更多时间去找证明项；找到的项照样交给内核。
2. 阐释的行为。`autoImplicit` 决定未声明的变量是否自动成为隐式参数；`allowUnsafeReducibility` 允许以通常不被允许的方式改变声明的可约性，影响的是阐释器展开定义的策略，而内核检查定义等同时可以展开任何定义；`hygiene false` 关闭宏的卫生性，宏展开出来的名字可能与周围的名字相撞；`quotPrecheck false` 不再预先检查语法引用中的标识符是否有定义。它们可能让阐释出错或产生意外的项，但项仍要过内核。
3. 只影响显示的选项。`pp.` 开头的选项只改变打印，例如 `pp.all` 打印全展开的项（[[statement-resolution-check]]）。

例外是 `debug.skipKernelTC`：它让内核跳过类型检查，是唯一会让未经检查的声明进入环境的选项（[[print-axioms]]）。命令行参数 `--tstack` 只设定线程栈的大小，与证明无关。

## 例子

归档的构建配置对所有文件设定：关闭自动隐式参数；`maxSynthPendingDepth = 3`；`maxHeartbeats = 4000000`，是默认值的 \(20\) 倍；讲局部域与整体域的那个库另设 `synthInstance.maxHeartbeats = 400000`，同样是默认值的 \(20\) 倍；命令行参数 `--tstack=400000`（[[build-configuration]]）。

源码中用 `set_option` 设定的选项共有 33 种。最多的是资源上限与阐释的兼容开关：`maxHeartbeats` 约 57,500 处，`autoImplicit` 约 11,200 处，`maxSynthPendingDepth` 与 `synthInstance.maxHeartbeats` 各约 7,400 处，`backward.isDefEq.respectTransparency` 1,879 处，控制是否自动生成单射性定理与大小规格的两个选项各约 180 处，`smartUnfolding` 3 处，其余多是关闭各种 linter 的选项。其中不寻常的是三种：`allowUnsafeReducibility` 37 处，`hygiene false` 31 处，`quotPrecheck false` 7 处。任何 `debug.` 选项都是 \(0\) 处；这 33 种选项没有一种触及内核的规则 {{status:code-review}}。不寻常的三种与其他风险构造一起列在[风险构造扫描](#/risk-scan)中。

## 在本问题中的作用

一份 AI 生成的开发常常需要调高资源上限才能编译，也常用不寻常的阐释选项；这些都不削弱内核意义下的正确性。审查要确认的只是没有一处碰到内核本身，即没有 `debug.skipKernelTC` 一类的选项，也没有关闭内核检查的元程序（[[metaprogramming-lean]]）。在这一点上，静态扫描、逐模块重放与独立检查器的结果一致（[[independent-checker-results]]）。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）：`set_option`、`maxHeartbeats`、实例搜索的选项、`autoImplicit`、可约性、宏的卫生性、语法引用、`pp.` 选项与 `debug.skipKernelTC`。
- 归档（alpoge-lean-archive）：`lakefile.toml`；全库的正则扫描（本书 2026-11-22），见本书的审查报告（未公开）第 2、4 节；全部 `set_option` 按选项分类的计数（本书 2026-11-24，33 种）。
- repo-community-notes 的“Static scan”一节（没有 `debug.*` 选项与 `skipKernelTC`）。
