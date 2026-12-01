## 陈述

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，由模 \(N^*\) 的本原特征 \(\chi^*\) [[induced-character|诱导]]，\(N^*\mid N\)。则作为 \(\mathbb C\) 上的亚纯函数，
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}E_p(s),\qquad E_p(s)=1-\chi^*(p)\,p^{-s}.
\]
\(p\mid N^*\) 时 \(\chi^*(p)=0\)，\(E_p=1\)；真正起作用的只是 \(p\mid N\)、\(p\nmid N^*\) 的**修正因子** \(E_p\)。对这样的 \(p\)，\(|\chi^*(p)|=1\)，写 \(\chi^*(p)=e^{i\theta_p}\)，则 \(E_p\) 是整函数，它的零点恰为
\[
s=\frac{i(\theta_p+2\pi k)}{\log p}\qquad(k\in\mathbb Z),
\]
全在虚轴 \(\operatorname{Re}s=0\) 上，都是单零点，相邻两个相距 \(2\pi/\log p\)。在 \(\operatorname{Re}s\neq0\) 上，\(|\chi^*(p)p^{-s}|=p^{-\operatorname{Re}s}\neq1\)，所以 \(E_p(s)\neq0\)；特别地，\(E_p\) 在右半平面 \(\operatorname{Re}s>0\) 上不为零（[[endgame-reduction]]）。

因此，在虚轴之外，\(L(s,\chi)\) 与 \(L(s,\chi^*)\) 的零点相同，重数也相同；\(\chi\) 是主特征时，两者在 \(s=1\) 都有单极点，因为修正因子在 \(s=1\) 处不为零。特别地，在临界带 \(0<\operatorname{Re}s<1\) 中，非本原特征的 \(L\) 函数与本原特征的 \(L\) 函数有完全相同的零点。

## 证明

对 \(\operatorname{Re}s>1\)，逐个素数比较两边的 [[euler-product|Euler 乘积]]。\(p\nmid N\) 时 \(\chi(p)=\chi^*(p)\)，两边的局部因子相同。\(p\mid N\) 时 \(\chi(p)=0\)，左边的局部因子是 \(1\)；右边 \(L(s,\chi^*)\) 中的局部因子 \((1-\chi^*(p)p^{-s})^{-1}\) 恰好被乘上的 \(E_p(s)\) 抵消。所以等式在 \(\operatorname{Re}s>1\) 上成立。两边都是 \(\mathbb C\) 上的亚纯函数（[[dirichlet-l-function]]），由唯一性定理，等式在整个复平面上成立（[[identity-theorem-isolated-zeros]]）。

## 直观理解

非本原特征的 \(L\) 函数就是本原的那个拿掉了几个局部因子。拿掉局部因子 \((1-\alpha p^{-s})^{-1}\)（\(|\alpha|=1\)），等于乘上它的倒数，即修正因子 \(1-\alpha p^{-s}\)。在 \(s=\sigma+it\) 处，修正因子的模在 \(|1-p^{-\sigma}|\) 与 \(1+p^{-\sigma}\) 之间，作为 \(t\) 的函数以 \(2\pi/\log p\) 为周期。下界 \(|1-p^{-\sigma}|\) 只在 \(\sigma=0\) 时为零，所以修正因子只在虚轴上碰到零点，临界带里的数学完全由本原特征决定。

## 例子

模 \(15\)，由 \(\chi_{-3}\) 诱导（特征的值见 [[induced-character]]）。\(N=15\)，\(N^*=3\)：\(p=3\) 的因子是 \(1\)，\(p=5\) 的修正因子是 \(1-\chi_{-3}(5)5^{-s}=1+5^{-s}\)。所以
\[
L(s,\chi)=L(s,\chi_{-3})\,(1+5^{-s}).
\]
在 \(s=1\)，\(L(1,\chi_{-3})=1-\tfrac12+\tfrac14-\tfrac15+\cdots=\tfrac{\pi}{3\sqrt3}\approx0.604600\)，乘以 \(\tfrac65\) 得 \(L(1,\chi)\approx0.725520\)。在 \(s=0\)，\(L(0,\chi_{-3})=\tfrac13\)，修正因子等于 \(2\)，所以 \(L(0,\chi)=\tfrac23\)。多出的零点满足 \(5^{-s}=-1\)，即 \(s=(2k+1)\pi i/\log5\)（\(k\in\mathbb Z\)），离实轴最近的是 \(\pm1.95198\,i\)。临界带内一个也不多。

主特征在 \(s=0\) 的零点。\(L(s,\mathbf 1_6)=\zeta(s)(1-2^{-s})(1-3^{-s})\)。两个修正因子在 \(s=0\) 都有单零点，而 \(\zeta(0)=-\tfrac12\neq0\)，所以 \(L(s,\mathbf 1_6)\) 在 \(s=0\) 有二阶零点；一般地，\(L(s,\mathbf 1_N)\) 在 \(s=0\) 的零点阶数是 \(N\) 的不同素因子的个数。虚轴上其余的零点是 \(2\pi ik/\log2\) 与 \(2\pi ik/\log3\)（\(k\neq0\)），两族只在 \(s=0\) 重合，因为 \(\log2/\log3\) 是无理数。

## 在本问题中的作用

主线在两个方向上用这个恒等式。在[[one-sided-criterion]]的推论 3 中，模 \(N\) 的特征 \(\chi\) 与它诱导的模 \(q_0=18480N\) 的特征 \(\psi\) 比较：对 \(\rho\ne1\)，\(L(\rho,\psi)=L(\rho,\chi)\prod_{p\mid q_0}(1-\chi(p)p^{-\rho})\)，所以 \(L(s,\chi)\) 的零点是 \(L(s,\psi)\) 的零点；这里不需要因子不为零。从 (S2) 推出对一切特征的临界线陈述 (S3) 时，以及在[[choice-of-d]]中计数坏素数时，\(L(s,\chi)\) 在 \(\operatorname{Re}s\ne0\)、\(s\ne1\) 处的零点要移到本原特征 \(\chi^*\) 上，这时修正因子必须不为零，而它们在虚轴之外确实不为零（[[endgame-reduction]] 的引理 3 与引理 4）。

## 常见误区

“非本原 \(L\) 函数有更多零点”只在虚轴上成立。统计零点（零点计数、广义黎曼猜想）时只看临界带，两者没有差别。函数方程不能直接用于非本原特征：修正因子在 \(s\mapsto1-s\) 下不对称，所以要先换到 \(\chi^*\)。左半平面中，因为修正因子在 \(\operatorname{Re}s<0\) 上不为零，\(L(s,\chi)\) 的平凡零点与 \(L(s,\chi^*)\) 的完全相同，重数也不变。

## 出处

- Davenport 2000：诱导特征的 \(L\) 函数。
- Montgomery–Vaughan 2007：本原特征与非本原特征的 \(L\) 函数。
- Lean，commit `72fead10`：Mathlib 的 `DirichletCharacter.LFunction_changeLevel`（诱导特征非平凡或 \(s\ne1\) 时的恒等式），用于 `New/Reduction/OneSidedBound.lean` 的 `New.grh` 与 `Lib/Analytic/QuadraticTwist.lean` 的 `New.zero_density_quadTwist`；`Lib/Analytic/ZeroSymmetry.lean` 中的 `New.prod_euler_factor_ne_zero`（\(\operatorname{Re}s\ne0\) 时修正因子不为零）。
