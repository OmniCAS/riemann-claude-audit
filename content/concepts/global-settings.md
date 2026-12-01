## 内容

Lean 的选项与属性可以在一个声明、一个小节、一个文件里设定，也可以在构建配置中对所有文件统一设定。绝大多数只改变阐释器的资源或行为，不改变内核的规则（[[lean-4]]、[[lean-kernel]]）。按作用分三类。

1. 资源上限。`maxHeartbeats` 限制阐释一个声明可以做的工作量（默认 \(200{,}000\)），`synthInstance.maxHeartbeats` 限制实例搜索，`maxSynthPendingDepth` 限制实例搜索中待定问题的嵌套，命令行参数 `--tstack` 设定线程栈的大小。调高它们只让阐释器肯花更多时间去找证明项；找到的项照样交给内核。
2. 阐释的行为。`autoImplicit` 决定未声明的变量是否自动成为隐式参数；`simp` 引理集、实例的优先级、可约性（`seal`、`irreducible`）决定自动化怎样找证明。它们可能让阐释失败或找到另一个项，但项仍要过内核。
3. 只影响显示的选项。`pp.` 开头的选项只改变打印。

例外是 `debug.skipKernelTC`：它让内核跳过类型检查，是会让未经检查的声明进入环境的选项（[[print-axioms]]）。

### 所讲代码的全局设置

`grh/lakefile.toml` 对所有文件设定：关闭自动隐式参数（`autoImplicit` 与 `relaxedAutoImplicit` 都是 `false`）；`maxSynthPendingDepth = 3`；`maxHeartbeats = 4000000`，是默认值的 \(20\) 倍；一个打印选项 `pp.unicode.fun`；以及 `--tstack=400000`。

此外，`Lib/Speed.lean` 经 `Lib/Base.lean` 被背景库与论证的其余文件导入，它有三项设定：

| 设定 | 对阅读的影响 |
|---|---|
| 改动 `simp` 集 | 一列 Mathlib 引理被同时标上两个方向的 `simp`，于是从每个导入文件的默认 `simp` 集中删去；证明需要时要点名使用 |
| `IsVoid` | `simp` 把 `IsEmpty α` 改写成这个同义词后就停下，不再尝试证明它 |
| 实例优先级 | 一列 Mathlib 实例的优先级降到 \(20\)，较晚才被尝试；另一短列在 `Lib/General/NumberTheory/CoefficientRings.lean` 中 |

它们不添加公理。文件头写道，没有证明依赖它们：清空这个文件，其余文件照样编译，只是更慢；阅读指南说，这是在 Lean v4.33.1 上清空后做的检查。除此之外，五条 Mathlib 引理在第一次需要的地方被标上 `fun_prop`，一些定义被标为不可约；其余设定只在一个声明、一个小节或一个文件内有效：`seal … in`、`open scoped Classical in`、`set_option`，少量 `attribute [-simp]`、`attribute [-instance]`、`attribute [local simp]`，以及在对有限类型求和的文件中的 `attribute [local instance low] Fintype.ofFinite`。

## 例子

一个选项能改变的是“找不找得到证明”，不是“什么算证明”。把 `maxHeartbeats` 调低，某个原本能编译的证明可能超时而失败；调高，它照旧被内核检查。同样，把 `Lib/Speed.lean` 中的实例优先级恢复原样，实例搜索可能走得更远、更慢，但找到的项若类型正确，就是同一个命题的证明，由证明无关性，与原来的证明没有区别（[[propositions-as-types]]）。

全局设定可能影响形式化内部某个陈述选中哪个实例，因而影响读者怎样读那个中间陈述；它们影响不到五个最终定理，因为那五个类型是 Mathlib 与 `Statements.lean` 的常量，而 `Statements.lean` 只导入 Mathlib，不导入这些设定（[[main-file]]）。

## 在本问题中的作用

读 `grh/src` 中的中间陈述时，要知道上表三项设定与各文件的局部设定：它们决定 `simp` 会做什么、哪个实例被选中。审查最终陈述时，只需确认它们没有触及内核，也没有进入 `Statements.lean` 的导入（[[statement-faithfulness]]）。阅读时其余的约定见[[reading-conventions]]。

## 出处

- Lean 语言参考手册（*The Lean Language Reference*）：`set_option`、`maxHeartbeats`、实例搜索的选项、`autoImplicit`、可约性、`simp` 属性、`pp.` 选项与 `debug.skipKernelTC`。
- Lean，在提交 `72fead10` 处：`grh/lakefile.toml`；`Lib/Speed.lean`（三项设定与文件头）；`Lib/Base.lean`；`Lib/General/NumberTheory/CoefficientRings.lean`；`grh/GUIDE.md` §5；`grh/README.md`（“Layout”一节）。
- Liu，*The Rhythm of Primes*，附录 C（第 484 页）。
