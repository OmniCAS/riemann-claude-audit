## 陈述

顶条件、宿主的供给、族上的窗口不等式与带窗口的 Landau 判据合起来推出 (ZF)。全部步骤都是逻辑与对 \(\varepsilon\) 的选取，下面完整写出。

定理（形式组装）。设 \(\lambda>1\)。若顶条件 (T) 成立（[[top-condition]]），并且对每个本原特征 \(\psi\)，宿主要求 \(R_\psi\) 有指数 \(\lambda\) 的宿主供给 \(\mathrm{Sup}_\lambda(R_\psi)\)（[[supply-theorem]]、[[host-conditions]]），则 (ZF) 成立：对每个本原特征 \(\psi\) 与每个 \(\operatorname{Re}s>\tfrac12\)，\(L(s,\psi)\neq0\)（\(\psi\) 平凡时 \(s\neq1\)）。

三个输入各有出处：(T) 本身提供族；族上的窗口不等式（[[window-inequality-on-families]]）把族变成上界；带窗口的 Landau 判据（[[windowed-landau-criterion]]，经 [[level]] 的命题 1）把上界变成零点的排除。

## 证明

固定本原特征 \(\psi\)，记 \(\Lambda=\operatorname{cyc}\psi\) 为它的循环层级。

第一步，族。由[[families-of-lattice-data]]的命题 (b)，\(C_{R_\psi}(\lambda)\) 中每个族满足 (HV)。由假设，\(\mathrm{Sup}_\lambda(R_\psi)\) 成立。把 (T) 用于 \(\lambda\) 与 \(G=R_\psi\)，得到 \(e_D,e_L\) 与 \(\varepsilon_1>0\)：对每个 \(0<\varepsilon<\varepsilon_1\)，有参数为 \(\varepsilon\) 的族 \(\mathcal F_\varepsilon\in C_{R_\psi}(\lambda)\) 与常数 \(K,c_{HH},e_K,C_L,x_0\)，使 \(\mathcal F_\varepsilon\) 在每个 \(x\ge x_0\)、\(x\in\mathcal W(\mathcal F_\varepsilon)\) 处满足 (TC)。

第二步，上界。由命题 (b)，\(\mathcal F_\varepsilon\) 有指数 \(\lambda\) 的窗口，并满足 \(\Lambda\) 的宿主条件（常数 \(4\)，从 \(x_1+1\) 起）。由族上的窗口不等式，有 \(x_1(\varepsilon)\) 使
\[
G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\qquad(x\ge x_1(\varepsilon),\ x\in\mathcal W(\mathcal F_\varepsilon)).
\]

第三步，选 \(\theta\) 与 \(\varepsilon\)。设 \(\operatorname{Re}s>\tfrac12\)。令 \(\mu=\min(\operatorname{Re}s-\tfrac12,\tfrac12)>0\)，\(\theta=\tfrac12+\tfrac\mu2\)，\(\delta=\tfrac\mu2\)，\(c=e_D+e_L+7\)。取
\[
\varepsilon=\min\Bigl(\frac{\varepsilon_1}2,\ \frac{\delta}{|c|+1}\Bigr).
\]
则 \(0<\varepsilon<\varepsilon_1\)，并且 \(c\varepsilon\le|c|\varepsilon\le\frac{|c|}{|c|+1}\delta\le\delta\)。于是 \(\tfrac12+c\varepsilon\le\theta\)。又 \(\theta-\tfrac12=\tfrac\mu2<\mu\le\operatorname{Re}s-\tfrac12\)，所以 \(\tfrac12<\theta<\operatorname{Re}s\)；另外 \(\mu\le\tfrac12\) 给出 \(\theta\le\tfrac34<1\)，判据要求 \(\theta<1\)。

第四步，窗口。令 \(W=\mathcal W(\mathcal F_\varepsilon)\cap[\max(x_1(\varepsilon),1),\infty)\)。对 \(x\in W\)，\(x\ge1\) 且 \(\tfrac12+c\varepsilon\le\theta\)，所以 \(G_\Lambda(x)\le x^{1/2+c\varepsilon}\le x^\theta\)。\(\mathcal W(\mathcal F_\varepsilon)\) 有指数 \(\lambda\) 的窗口，由[[windows-of-exponent]]的性质 (i)，\(W\) 也有，从而集合 \(\{x:G_\Lambda(x)\le x^\theta\}\) 有指数 \(\lambda\) 的窗口。

第五步，判据。由 [[level]] 的命题 1，层级 \(\Lambda\) 在 \(\theta\) 之上无零点：它的每个特征的 \(L\) 函数在 \(\operatorname{Re}s'>\theta\) 上不为零。\(\psi\in K_\psi\)，而 \(\operatorname{Re}s>\theta\)，所以 \(L(s,\psi)\neq0\)。\(\psi\) 与 \(s\) 是任意的，这就是 (ZF)。∎

这个证明与[[main-theorem-analytic]]的证明相同，只是把那里的假设（“对每个 \(\varepsilon\) 有带窗口的集合 \(W_\varepsilon\)”）具体取成族的窗口集。选取的顺序不能颠倒：先由 \(s\) 定出 \(\theta\)，再由 \(\theta\) 定出 \(\varepsilon\)，再由 \(\varepsilon\) 定出族，最后由族定出窗口。

## 例子

取 \(s=0.6+10i\)，\(e_D=2\)，\(e_L=0\)，\(c=9\)。则 \(\mu=0.1\)，\(\theta=0.55\)，\(\delta=0.05\)。若 \(\varepsilon_1\ge0.01\)，则 \(\varepsilon=\min(\varepsilon_1/2,\,0.005)=0.005\)，\(c\varepsilon=0.045\le0.05\)。所以只需一个参数为 \(0.005\) 的族：在它的窗口 \([Y,Y^{\lambda}]\) 的大尺度上 \(G_\Lambda(x)\le x^{0.545}\le x^{0.55}\)。构造中的引理普遍要求 \(\varepsilon<\tfrac1{52}\approx0.0192\)，这里 \(0.005\) 在范围之内。

取 \(\psi=1\)：\(\Lambda=\operatorname{cyc}1\) 只有平凡特征，\(G_\Lambda=G\)，定理的结论是 \(\zeta(s)\neq0\)（\(\operatorname{Re}s>\tfrac12\)，\(s\neq1\)）。即使只为了 \(\zeta\)，这个证明也要用到宿主要求 \(R_1\)、它的供给与 (T) 给出的族。

## 在本问题中的作用

这是组装中把窗口不等式的两半 (I)、(II) 合起来的一步，\(\lambda\) 是任意的，最终组装取 \(\lambda=\tfrac32\)（[[g-v-h-imply-zf]]）。它只用到 (T) 与供给，两者都作为假设；所以上面的定理是一个完整证明了的蕴含，它的结论的分量全在 (T) 与供给能否成立。

## 出处

- paper-jaswal-zenodo Theorem 3.5 与它的证明梗概（\(\theta=\tfrac12+\tfrac12\min(\operatorname{Re}s-\tfrac12,\tfrac12)\)，\((e_D+e_L+7)\varepsilon\le\tfrac12\min(\cdots)\)）。
- paper-adriazola-route §7.4。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/CharacterBoxes/ZeroFreeAllOfTopG.lean`（`UpperTheory.Top.zeroFreeAll_of_topG`、`hypV_of_cls`、`eFamC_of_cls`）；`Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopWin.lean`（`zeroFreeOn_of_tiedWin_cyc`、`zeroFreeOn_of_tiedWin`、`level_of_tiedWin`、`exists_small_eps`、`windows_iff`）；`Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean`（`level_gm_le_on_family_scales`）；`Development/AutomorphicArithmetic/PrimitiveCosets/Imports.lean`（`UpperTheory.Comparison₂.formB`）。
