## 陈述

设 \(E\) 是建立在素数对 \((q,d)\) 与模数 \(Q_S\) 上的宿主域（[[host]]），\(x\) 是尺度，\(0<\varepsilon<\tfrac1{52}\)。“\(E\) 的特征”指 \(\operatorname{Gal}(E/\mathbb Q)\) 的各个特征经 Artin 映射诱导的本原 Dirichlet 特征，包括平凡特征；对平凡特征约定 \(\widehat G_1=G\)（[[smoothed-chebyshev-functions]]）。

定义 1（细尺度条件）。称 \(E\) 在尺度 \(x\) 以常数 \(c>0\) 满足**细尺度条件**（thin-scale condition），如果对 \(E\) 的每个特征 \(\chi\)，
\[
|\widehat G_\chi(y)|\le y\,e^{-cx^{\varepsilon/8}}\qquad\text{对一切 }y\ge\tfrac13\exp\bigl(x^{\varepsilon/3}\bigr).
\]

命题 2（大尺度上的衰减）。对 \(\varepsilon,a,c,c_0>0\) 存在 \(x_0\)，使对 \(x\ge x_0\) 与每个导子 \(N\) 满足 \(\log N\le ax^{\varepsilon/5}(\log x)^2\) 的本原特征 \(\chi\)：若 \(\chi\) 是实非主特征时 \(L(s,\chi)\) 在 \((1-c_0,1)\) 中没有实零点，则对一切 \(y\ge\tfrac13\exp(x^{\varepsilon/3})\)，\(|\widehat G_\chi(y)|\le y\,e^{-cx^{\varepsilon/8}}\)。

命题 3（实方盒）。设 \((q,d)\) 是 \((M,\varepsilon,Y,X)\) 的好素数对（[[good-pair-of-primes]]），\(Q_S\) 的奇部分整除 \(M\)，\(Q_S\) 的素因子都整除 \(2M\)。则 \(E\) 的每个导子被 \(q\) 或 \(d\) 整除的实特征 \(\chi\) 都满足：\(L(\beta,\chi)\ne0\) 对一切实数 \(\beta>1-\tfrac1{400}\) 成立。

推论 4。若 \(Q_S\) 的奇部分有界、\(\log(Q_Sqd)\le2x^{\varepsilon/5}(\log x)^2\)，且命题 3 的条件成立，则对每个 \(c>0\)，\(x\) 充分大时 \(E\) 在尺度 \(x\) 以常数 \(c\) 满足细尺度条件。

## 证明

命题 2。对 \(\chi\ne1\)，\(\widehat G_\chi(y)=-y\int_y^\infty\psi(u,\chi)u^{-2}\,du\)；对 \(\chi=1\)，把 \(\psi(u,\chi)\) 换成 \(\psi(u)-u\)。在没有 \(1-c_0\) 以右的例外零点时，单个特征的素数定理（[[pnt-arithmetic-progressions]]、[[zero-free-region-dirichlet]]）给出，对 \(\lambda\ge\max(1,\log N)\)，
\[
|\psi(u,\chi)-\delta_\chi u|\le Cu(\log u+\lambda)^2\exp\Bigl(-\frac{c_1\log u}{\lambda+\sqrt{\log u}}\Bigr),
\]
\(\delta_\chi\) 在 \(\chi=1\) 时为 \(1\)，否则为 \(0\)，\(c_1\) 只依赖于 \(c_0\)。取 \(\lambda=ax^{\varepsilon/5}(\log x)^2\)。对 \(u\ge y\ge\tfrac13\exp(x^{\varepsilon/3})\) 有 \(\log u\ge\tfrac12x^{\varepsilon/3}\)，于是 \(\sqrt{\log u}\ge x^{\varepsilon/6}/\sqrt2\)，而 \(\log u/\lambda\ge x^{2\varepsilon/15}/(2a(\log x)^2)\)。因为 \(\tfrac16>\tfrac18\) 且 \(\tfrac13-\tfrac15=\tfrac2{15}>\tfrac18\)，两者都比 \(x^{\varepsilon/8}\) 的任何常数倍增长得快，所以 \(\log u/(\lambda+\sqrt{\log u})\ge\tfrac12\min(\sqrt{\log u},\log u/\lambda)\) 远大于 \(cx^{\varepsilon/8}/c_1\)。积分 \(\int_y^\infty\) 收敛并保持这个节省。

命题 3。实本原特征是素数幂导子的实本原特征之积。\(\chi\) 的导子整除 \(Q_Sqd\)，\(2\) 的部分只能是 \(1,4,8\)，奇部分整除 \(M\)，所以 \(\chi=\rho(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)，\(\rho\) 是导子整除 \(8M\) 的实本原特征；\(q\) 或 \(d\) 整除导子，所以 \((i,j)\ne(0,0)\)。由好素数对的 (P3)，\(L(s,\chi)\) 有高度 \(h_j\) 的零点自由方盒，它包含实区间 \((1-\tfrac1{400},1)\)。

推论 4。导子被 \(q\) 或 \(d\) 整除的实特征由命题 3 处理，取 \(c_0=\tfrac1{400}\)；其余的实特征导子整除 \(Q_S\)，只有有限个（奇部分有界），每个都在某个 \((1-c_0',1)\) 中没有实零点。取 \(c_0\) 为两者中较小的，用命题 2，\(a=2\)。

## 例子

推论 4 中的不等式都是渐近的。命题 2 要 \(\log u/\lambda\ge x^{2\varepsilon/15}/(2a(\log x)^2)\) 超过 \(cx^{\varepsilon/8}/c_1\)，即 \(x^{\varepsilon/120}\) 超过常数乘 \((\log x)^2\)，因为 \(\tfrac2{15}-\tfrac18=\tfrac1{120}\)；另一个比较，\(\sqrt{\log u}\) 对 \(x^{\varepsilon/8}\)，只要求 \(x^{\varepsilon/24}\) 超过一个常数，弱得多。取 \(\varepsilon=\tfrac1{53}\)、\(L=\log x\)，单是 \(\tfrac\varepsilon{120}L>2\log L\) 就需要 \(L\) 大约在 \(1.5\cdot10^5\) 以上，即 \(x\) 约在 \(10^{65900}\) 以上。那时检验的尺度 \(y\ge\tfrac13\exp(x^{\varepsilon/3})\) 更是天文数字。

对 \(\zeta\) 的宿主（\(M=1\)），命题 3 涉及的实特征是 \(\rho(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)，\(\rho\in\{1,\chi_{-4},\chi_8,\chi_{-8}\}\)，\((i,j)\ne(0,0)\)，共 \(12\) 个；对玩具对 \((19,43319)\)，它们的导子是 \(19\)、\(76\)、\(152\)、\(43319\)、\(4\cdot43319\) 等等。

## 在本问题中的作用

细尺度条件是从超出量到单点界的那一步所要的（[[core-inequality]]、[[window-inequality-at-point]]）：权很小的节点在巨大的尺度 \(y\ge\tfrac13\exp(x^{\varepsilon/3})\) 上检验 \(\widehat G_\chi\)，它们的贡献必须小于 \(\vartheta y\)，其中 \(\vartheta\) 要比 \(x\) 的任何固定负幂都小（宿主的次数 \(4n\approx x^{2+8\varepsilon}\) 本身是 \(x\) 的幂），而 \(e^{-cx^{\varepsilon/8}}\) 满足这一点。这里用到的只是经典的零点区域，加上对导子含 \(q\) 或 \(d\) 的实特征排除例外零点；后者来自好素数对的 (P3)，不是关于单个特征的假设。

## 出处

- paper-adriazola-route §8.3 Proposition 8.3 及其后的说明（\(\tfrac13-\tfrac15>\tfrac18\)、\(\tfrac16>\tfrac18\)），§8.10 Corollary 8.13（实特征的方盒）。
- paper-rubinstein-zeta §III.2，Theorem III.2.1（Estimate C）；Theorem III.1.1 (e) 与注记 (4)。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/MeanSquareBounds/Thin.lean`（`thin`）；`Development/AutomorphicArithmetic/MeanSquareBounds/PsiThin.lean`（`psi_thin`）；`Development/AutomorphicArithmetic/CharacterBoxes/RealBox.lean`（`realBox`）；`Development/AutomorphicArithmetic/CharacterBoxes/PairGood.lean`（`RealBox`、`ThinH`）；`Development/AutomorphicArithmetic/CharacterBoxes/ThinChoice.lean`（`thinChoice_host`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean`（`HostRaw.ChebyshevCharacterBound`）。
