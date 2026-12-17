## 从五个 Lean 命题里找到经典黎曼猜想

假设有一条定理说，给定的函数在开临界带内的零点都在中线上。要用它回答黎曼的原问题，还欠两步。这个函数在带内确实是我们熟悉的 \(\zeta\) 吗？我们关心的零点都在带内吗？OpenAI 第 384 组把两步都写成了可以定位的引理。

先打开[第一份题面](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L58-L111)，找出三个目标。`riemannHypothesis` 直接采用 Mathlib 的 `RiemannHypothesis`，排除负偶整数和极点 \(s=1\) 的取值约定。`generalized_riemann_hypothesis` 量化所有正模数的本原 Dirichlet 特征，按奇偶性与是否平凡剔除平凡零点。`extended_riemann_hypothesis` 量化任意数域和符合条件的 Dedekind ζ 延拓。

[第二份题面](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean#L66-L108)把问题推到更广的 \(L\) 函数。`exists_heckeLFunction` 给有限阶 Hecke 特征构造亚纯延拓，在整个开带内全纯，带内零点都在中线。`exists_artinLFunction` 处理有限 Galois 扩张的 Galois 群的有限维复表示。带内的零点和极点都被限制在中线上，**线上仍可能有极点**，不能据此推出 Artin 全纯猜想。两条都允许事先删去任意有限组欧拉因子。

## 延拓存在吗？任取一个会怎样？

只把 \(K=\mathbb Q\) 代进 Mathlib 的 Dedekind 级数，再到 \(s=1/2\) 处求值，会用错定义。级数在这里发散，库对求和失败规定的默认值没有解析意义。[主定理](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L14-L25) `dedekindZeta_criticalLine` 先给出一个整函数 \(g\)，满足

\[
g(1)\ne0,\qquad g(s)=(s-1)\zeta_K(s)\quad(\operatorname{Re}s>1).
\]

它还断言 \(g\) 的开带零点都在中线。于是 \(g(s)/(s-1)\) 给出所需延拓，且在带内和 \(g\) 有相同的零点。读[任意延拓的版本](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L221-L262)时，注意 `IsDedekindZeta` 只要求 \(Z\) 在 \(\mathbb C\setminus\{1\}\) 上全纯，且在右半平面和级数相等。上面的构造保证有这样的 \(Z\)，排除了空真。去掉一点的复平面仍连通，恒等定理保证任意这样的 \(Z\) 都给出同一个答案。

## 专取有理数域，还差一条边界论证

在 \(\mathbb Z\) 中，范数为 \(6\) 的非零理想只有 \((6)\)，因为商环有六个元素。每个正整数 \(n\) 同理。由此[右半平面的两条级数逐项相等](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Rational.lean#L23-L60)，`dedekindZeta_rat` 再配合延拓唯一性，就能在 \(s\ne1\) 处换成 Mathlib 的 `riemannZeta`。

接下来读 [`nontrivial_zero_in_strip` 和 `CriticalLine.riemannHypothesis`](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Rational.lean#L62-L91)。右侧用 \(\operatorname{Re}s\ge1\) 无零点，等号尤其重要。左侧先排除 \(\zeta(0)=-1/2\)，去掉负偶数，再通过完备 ζ 的函数方程把假想零点映到 \(1-s\)，它落在已经排除的右侧。至此所有目标零点都落在开带内，主定理才接得上。这也解释了为什么经典 RH 可以单独检查，无需把 Artin 情形先升级到全纯。

## 四个输入怎样合成最后一行

打开 [Main 第 21 行](#/code-graph?m=OAI.NumberTheory.ExtendedRiemannHypothesis.Main&L=21)，可以看到四个实参。前两个负责分析与选素数，后两个提供一上一下两道界。

1. [primeTarget](#/code-graph?m=OAI.NumberTheory.ExtendedRiemannHypothesis.Primes.Theorem&L=123) 从反设给出数域，以及在合适参数下反复出现的偏多条件。
2. [hasDigitPrimes](#/code-graph?m=OAI.NumberTheory.ExtendedRiemannHypothesis.Primes.Digit.Exists&L=128) 负责选辅助素数。代码给出的阈值是一百万。它是构造需要的下限，无须逐个验证一百万个素数。
3. [arithmeticBound](#/code-graph?m=OAI.NumberTheory.ExtendedRiemannHypothesis.Activation.Theorem&L=109) 固定一对可用的泛函，交出对所有合格构造有效的上界。把这同一对泛函交给 [gainLowerBound](#/code-graph?m=OAI.NumberTheory.ExtendedRiemannHypothesis.Comparison.UnboundedGain&L=32) 做构造。

[合并引理第 26–36 行](#/code-graph?m=OAI.NumberTheory.ExtendedRiemannHypothesis.Comparison.CriticalLine&L=26)值得逐行读。先从下界获得构造的统一参数 \(C\)，用它取得上界 \(B\)，然后才选 \(R>B\)。在足够远、同时满足偏多的尺度上，构造给出一个实例，增量至少为 \(R\)，上界却要求它至多为 \(B\)。末行将两条不等式传递相接，和 \(R>B\) 矛盾。

对照[论文第 36–37 页](#/paper/384?p=36)，这里有个有用的差别。人读版本展示衰减到零的上界和随 \(A\) 增长的下界。Lean 的合并引理只索取有界性和超过任意阈值的能力。这已经足够完成反证。不能仅凭这个引理认定论文中每个渐近误差都有逐字对应的 Lean 定理。

## 两份独立检查，各自在数什么

[Andrew Sutherland 的核验记录](https://math.mit.edu/~drew/erh/)锁定提交 `0a7d702ba75d`，Lean 4.34.1，Mathlib `d13f23b7`。解答与仓库内依赖共 1,081 个模块。记录里的 2,008 个逐模块回放还包括同期 abc 工作的 927 个模块。[Michael Rubinstein 的复核](https://mrubinst.github.io/openai-erh-lean-check/)把两份题面也计入，得到 1,083。题面里的 `sorry` 是留给解答填充的位置，比较器检查解答确实满足这些目标。[五条定理的公理清单](https://math.mit.edu/~drew/erh/logs/axioms.log)只列出 `propext`、`Classical.choice` 和 `Quot.sound`。Sutherland 还记录了新版 lean4lean 读取旧导出文件的兼容问题，同版逐模块回放通过。

本站在 2026 年 12 月 16 日按 [Rubinstein 的文件清单](https://github.com/mrubinst/openai-erh-lean-check/blob/d6688059aef3c856f3b6b372d318e895600049f2/erh.modules)比对了上述提交和[后续提交](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean)。清单内的 1,083 个源码路径及 `lean/` 下的 `docs/384.md`、`lean-toolchain`、`lakefile.lean`、`lake-manifest.json` 的 Git 对象均一致。这个比对只涉及所列文件。内核回放结果来自上述两组外部检查，本站未重新运行。论文的每一步如何对应代码，还需要逐段阅读。

### 在本地查看目标和公理

在固定提交的 `lean/` 目录中构建解答模块，把后面的 Lean 片段保存为 `Check384.lean`。下面两条命令可以查看目标类型和公理依赖。要重做题面比对和独立回放，另见 [Rubinstein 的脚本](https://github.com/mrubinst/openai-erh-lean-check/tree/d6688059aef3c856f3b6b372d318e895600049f2/scripts)。

```lean
import OAI.NumberTheory.ExtendedRiemannHypothesis.FormalConjectures
open OAI.NumberTheory.ExtendedRiemannHypothesis
#check dedekindZeta_criticalLine
#print axioms riemannHypothesis
#print axioms OAI.NumberTheory.ERH.extended_riemann_hypothesis
#print axioms OAI.NumberTheory.GRH.generalized_riemann_hypothesis
#print axioms exists_heckeLFunction
#print axioms exists_artinLFunction
```

```sh
lake build OAI.NumberTheory.ExtendedRiemannHypothesis.FormalConjectures
lake env lean Check384.lean
```
