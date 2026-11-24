## 陈述

设 \(\psi\) 是本原特征，\(C_t=401\)。考虑下面三个陈述（记号同 [[sha-window-bound-v]]、[[window-theorem-w]]、[[minus-part-bound-m]]）。

\((\mathrm{Win})\) 窗口定理：对容许的 \((e,t)\) 与满足条件的素数对 \((q,d)\)，存在 \(Y\in[X^{1/J},X^{1/2}]\)，使 \(x\in[Y,Y^2]\) 时 \(\sum_{i<t(x)}h_2(E,i)\le\exp(x^{4\varepsilon/5})\)，\(B_\psi\) 中的素数在固定的层上有同样的界。

\((\mathrm M^-)\) 减部界：\(\sum_{\ell\ne2}\log\ell\sum_{1\le i<t}h^-_\ell(E,i)\le\beta^-(E,t)=3[E:\mathbb Q]t^2\log(tN_E)+C\sum_{2\ne\ell\mid o}\ell[E:\mathbb Q]^2t^2\log^2(t\ell N_E)\)。

(P) 加部界：存在 \(C\) 与两个素数，使对 \((\mathrm{Win})\) 给出的每个窗口、\(q,d\) 大于 \(2X^{401}+1\) 与若干只依赖于 \(\psi\) 的数，对 \(x\in[Y,Y^2]\) 与 \(\chi\) 域 \(E\)，
\[
\sum_{\ell\ne2}\log\ell\sum_{1\le i<t(x)}h^+_\ell(E,i)\le(N_Et(x))^C+C\exp(x^{4\varepsilon/5}).
\]

命题（组装）。\((\mathrm{Win})\)、\((\mathrm M^-)\)、(P) 推出 \((\mathrm V)_\psi\)。

## 证明

完整的证明，只用初等估计 {{status:paper}}。固定 \(0<\varepsilon<\tfrac1{52}\) 与满足指数条件 \(x^{2+8\varepsilon}\le2^{e(x)}\le2x^{2+8\varepsilon}\) 的 \(e\)，令 \(t(x)=\lfloor x^{401}\rfloor\)。

第一步，容许性。对 \(x\ge2\)：\(2^{e(x)}\ge x^2\ge4\)，所以 \(e(x)\ge2\)；\(2^{e(x)}\le2x^{2+8\varepsilon}\le x\cdot x^3=x^4\)（\(2+8\varepsilon<3\)，\(x\ge2\)）；\(2\le t(x)\le x^{401}\)。所以 \((e,t)\) 满足 \((\mathrm{Win})\) 中的条件，\(A_1=4\)。

第二步，选取 \(J\) 与阈值。由 \((\mathrm{Win})\) 与 (P) 取 \(J\)，令 \(J'=\max(J,1)\)。设 \((q,d)\) 是尺度 \(Y_0=X^{1/J'}\) 上的窗口对：\(\tfrac12Y_0^{\varepsilon/5}<\log q\le Y_0^{\varepsilon/5}\)，\(\log d\le Y_0^{\varepsilon/5}\log^2Y_0\)。于是 \(q,d>\exp(\tfrac12X^{\varepsilon/(5J')})\)，对大的 \(X\) 它大于 \(2X^{401}+1\)、大于 (P) 中只依赖于 \(\psi\) 的那些数，也大于 \(\psi\) 的导子（所以 \((q,d)\) 与导子互素）；并且 \(\log(qd)\le2Y_0^{\varepsilon/5}\log^2Y_0\le Y_0^{\varepsilon/4}=X^{\varepsilon/(4J')}\le X^{\varepsilon/(4J)}\)。所以 \((\mathrm{Win})\)、(P) 的条件都满足，\((\mathrm{Win})\) 给出 \(Y\)，\(X^{1/J}\le Y\)，而 \(X^{1/J'}\le X^{1/J}\)（\(J'\ge J\)），\(Y^2\le X\)。

第三步，在窗口上合并。设 \(x\in[Y,Y^2]\)，\(E=E_{\psi,e(x),q,d}\)。\(E\) 是 CM 域。它的导子 \(N_E\le2^{e+2}Mqd\)，所以 \(\log(N_Et)\le\log(8M)+(2+8\varepsilon)\log x+401\log x+\log(qd)\)；由 \(\log(qd)\le x^{\varepsilon/4}\)（\(x\ge Y\ge X^{1/J'}\)），对大的 \(x\) 有 \(u:=\log(N_Et)\le2x^{\varepsilon/4}\)。又 \([E:\mathbb Q]\le N_E\)，所以 \([E:\mathbb Q]t^2\le(N_Et)^2=\exp(2u)\)，\(o\) 固定，于是
\[
\beta^-(E,t)\le3u\exp(2u)+Co^2\exp(2u)(u+\log o)^2\le K\exp(8x^{\varepsilon/4}),
\]
\(K\) 只依赖于 \(\psi\)。由符号分解（[[sign-decomposition]] 推论 3），
\[
\sum_\ell\log\ell\sum_{i<t}h_\ell(E,i)\le\log2\cdot\exp(x^{4\varepsilon/5})+K\exp(8x^{\varepsilon/4})+\bigl(\exp(2Cx^{\varepsilon/4})+C\exp(x^{4\varepsilon/5})\bigr).
\]
右边的每个指数都是 \(x\) 的小于 \(\varepsilon\) 的幂（\(\tfrac45\varepsilon\) 与 \(\tfrac14\varepsilon\)），所以对 \(x\ge x_0\) 右边不超过 \(\exp(\tfrac12x^\varepsilon)\)。有限性由三部分的有限性得到。

第四步，取 \(X_0\) 使 \(X_0^{1/J'}\ge x_0\)，并且第二步中的“对大的 \(X\)”都成立。则 \((\mathrm V)_\psi\) 以 \(J'\)、\(X_0\) 成立。

## 例子

各项何时变得小于 \(\sqrt b\)。取 \(\varepsilon=\tfrac1{53}\)，忽略常数：\(\ell=2\) 的项 \(\log2\cdot\exp(x^{4\varepsilon/5})\le\exp(x^\varepsilon/2)\) 等价于 \(x^{4\varepsilon/5}+\log\log2\le\tfrac12x^\varepsilon\)，即 \(x^{\varepsilon/5}\gtrsim1.95\)，\(\log x\gtrsim177\)；粗的减部项 \(\exp(8x^{\varepsilon/4})\) 需要 \(x^{3\varepsilon/4}\gtrsim16\)，即 \(\log x\gtrsim196\)；若改用减部的多项式界 \(3[E:\mathbb Q]t^2\log(tN_E)\)，阈值是 \(\log x\approx742\)（[计算一栏](#/computations?at=sha-bernoulli)）。加部项 \(\exp(2Cx^{\varepsilon/4})\) 的阈值取决于 \(C\)，代码没有给出 \(C\) 的值。

## 在本问题中的作用

这是 \(\text{Ш}\) 窗口界 (V) 证明的最后一步（[[sha-window-bound-v]]）。它说明 (V) 中真正的内容在三个输入里：\(\ell=2\) 与小素数处的窗口定理（[[window-theorem-w]]）、由 Bernoulli 数控制的减部（[[minus-part-bound-m]]）、由自守同余控制的加部（[[plus-part-bound-p]]）。加部必须在 \((\mathrm{Win})\) 选出的同一个窗口上成立，因为它对 \(B_\psi\) 中的素数用的正是 \((\mathrm{Win})\) 在那些层上的界；这就是为什么代码把 \((\mathrm{Win})\) 与 (P) 合成一个“联合窗口”的陈述。界极为宽松：三项中最大的也只是 \(\exp(O(x^{4\varepsilon/5}))\)。

## 出处

- paper-zhang-ihes §5.6（组装：\(\log(N_Eh')\le2x^{\varepsilon/4}\)，\([E:\mathbb Q]\le N_E\)，四项之和至多 \(\exp(\tfrac12x^\varepsilon)\)）；paper-jaswal-zenodo §5.2（加部的形式 \((\operatorname{cond}(E)t)^C+C\exp(x^{4\varepsilon/5})\)）；paper-rubinstein-zeta §III.9.4（分解与表）。
- alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimeSetBoundDataOfPrimitiveChar.lean`（`HVAt`、`ThmHV`、`JointWin`、`jointWin_of`、`admitted`、`PrimePair`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/CMFieldExponentialBounds/AdmissibleOfPageN.lean`（`admissible_of_pageN`、`vwinAt_of_joint`、`vwin_of_joint`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/CMFieldExponentialBounds/ErrorTermsLeSqrtExpRpow.lean`（`error_terms_le_sqrt_exp_rpow`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/CMFieldExponentialBounds/LogConductorMulHeightLeOfPageN.lean`；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/HeightAndVanishing/JointWinOfCounts.lean`。
