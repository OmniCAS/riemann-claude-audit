## 内容

### 挑战与解答

comparator 的约定把一项核验分成两份文件（[[comparator-tool]]）。**挑战**（challenge）只导入可信的库，通常就是 Mathlib，写出要核验的定理，证明留作 `sorry`；如果陈述用到自定义的命题，挑战也给出这些定义。**解答**（solution）是不可信的开发，其中有同名的定理与它们的证明。comparator 分别构建并导出两者，检查解答中这些名字的类型与挑战中的逐字相同，检查解答的证明被内核接受，检查所用的公理在允许的清单里。于是整个核验中只有挑战需要人读：它必须短，并且只用 Mathlib 的定义，读它的人才能确认它说的就是想要的数学。

### 独立写成的陈述库

挑战本身也是人写的，可能写错。一个办法是用别人独立写成的陈述作挑战。有一些项目专门把未解决的猜想写成 Lean 陈述，其中一个在本事件之前约一年就写好了 Dirichlet L 函数的 GRH。两份由不同的人、在不同的时间、为不同的目的写成的陈述若能互相推出，或者都被同一个解答证成，写错的可能就小得多。对 RH 这一点不那么要紧，因为 Mathlib 自己有 RH 的定义，经维护者审阅；Mathlib 中没有 GRH 的定义，所以对 GRH 它尤其有用。

## 例子

最短的 RH 挑战只有两行，发布当天就有人写出：

```lean
import Mathlib
theorem riemannHypothesis : RiemannHypothesis := sorry
```

对 GRH 有两项比对。其一是一份机器证明：归档中本原特征的临界线陈述与那份独立写成的 GRH 陈述等价。两者的差别在于范围：归档的陈述只谈 \(0<\operatorname{Re}s<1\) 中的零点，独立的陈述谈全部非平凡零点；证明用完全 \(L\) 函数的函数方程补上 \(\operatorname{Re}s\le0\) 的情形，只用三条标准公理。其二是一份以独立的 RH 与 GRH 陈述为挑战的 comparator 配置，有一份报告说两条都由解答证成，用的是 con-leche 的比对；完整的 `lake comparator` 没有运行，报告只有一份。

本书自己用的挑战有两份：末端核验的挑战只导入 Mathlib，写出以半平面非零为假设的四个陈述（[[endgame-reduction]]）；为整个归档准备的挑战逐字抄录归档的四个定义与五个陈述（[[full-development-config]]）。

## 在本问题中的作用

这是陈述忠实性的交叉检查（[[statement-faithfulness]]）。连同人对定义的阅读、两种实现的陈述比对、名字解析的检查（[[statement-resolution-check]]）与不含 \(\zeta\) 的推论（[[robin-corollary]]），它支持“五个最终陈述就是 RH 与 Dirichlet L 函数的 GRH”这一判断。还没有做的是 GRH 的某个初等等价形式的形式化，那会给 GRH 一个与 Robin 不等式类似的旁证。

## 出处

- 挑战与解答：Lean 社区的 comparator 仓库说明（见 [[comparator-tool]]）；blog-xena-checked-in-lean；zm-floris-challenge（2026-11-20 15:01 UTC，最短的挑战）。
- 独立写成的陈述：repo-formal-conjectures-grh（2025-11）。
- 比对：repo-community-issue34（2026-11-21 12:46 UTC，等价的机器证明）；repo-community-pr88（2026-11-22 13:22 UTC，以独立陈述为挑战的配置与单一报告）。
- GRH 的初等形式尚无形式化：zulip-trust 中 2026-11-22 15:06 UTC 的一条。
- Mathlib 中 RH 的定义与 GRH 的缺席：zm-loeffler-grh-statement。
