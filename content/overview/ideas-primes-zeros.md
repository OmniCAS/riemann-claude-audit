“核心思路”一栏的前七页给出整条证明的宏观读法：形式化声称的结论是什么，想法是什么，什么与什么相消，指数 \(\tfrac12\) 从哪里来。本页讲第一步：零点的陈述怎样换成一个加权素数和的单侧上界。此后整个论证只与素数和打交道，零点只在最后由函数方程反射到临界线时再出现。

## 形式化声称的结论

下面的陈述是这份形式化的声称：它通过了他人的机器检查，但数学论证还没有经同行审阅的书面证明（[[no-human-proof]]），所以它的地位仍是猜想。

**陈述 (S2)。** 设 \(\chi\) 是模 \(N\ge1\) 的 Dirichlet 特征，\(\operatorname{Re}s>\tfrac12\)。除非 \(\chi\) 是主特征且 \(s=1\)，都有 \(L(s,\chi)\ne0\)（[[grh-dirichlet]]）{{status:conjecture}}。

\(N=1\) 时它说 \(\zeta\) 在 \(\operatorname{Re}s>\tfrac12\) 中没有零点；函数方程把零点 \(\rho\) 与 \(1-\bar\rho\) 配对，所以每个非平凡零点都在临界线上，这就是黎曼猜想。对一般的 \(\chi\)，同样的反射给出 Dirichlet \(L\) 函数的广义黎曼猜想。形式化的五条最终陈述都由 (S2) 推出，所用的是函数方程以及关于 Gamma 因子、Euler 因子与换级的三条引理（[[endgame-reduction]]）{{status:proof}}。

## 误差的大小就是零点的实部

记 \(\Lambda\) 为 [[von-mangoldt-function]]，\(\psi(x)=\sum_{n\le x}\Lambda(n)\)。[[explicit-formula]]把 \(\psi(x)-x\) 写成零点上的和 \(-\sum_\rho x^\rho/\rho\) 加上低阶项，每个零点 \(\rho\) 贡献一个振幅为 \(x^{\operatorname{Re}\rho}\) 的振荡。所以误差的指数恰是零点实部的上确界：对每个 \(\varepsilon>0\)，\(\psi(x)=x+O(x^{\beta+\varepsilon})\) 等价于 \(\zeta\) 在 \(\operatorname{Re}s>\beta\) 中没有零点（[[rh-and-prime-error]]）{{status:classical}}。对模 \(q\) 的算术级数，\(L(s,\chi)\)（\(\chi\) 模 \(q\)）的零点以同样的方式控制误差（[[pnt-arithmetic-progressions]]）。无条件的结果至今没有排除任何一个固定的半平面 \(\operatorname{Re}s>1-\delta\)。

## 一个加权的素数和

证明不处理 \(\psi\)，而处理一个只计入部分素数的和。取素数 \(d\equiv3\pmod4\)，令 \(K=\mathbb Q(\sqrt{-d})\)，\(\chi_d=(\cdot/d)\) 为 \(K\) 的二次特征。对模数 \(q\)，**素数余项**是
\[
R_q(x)=\sum_{\substack{n\le x\\ n\equiv1\,(q)}}\Lambda(n)\bigl(1-\chi_d(n)\bigr)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q ,
\]
其中 \(c_q\) 是使 \(R_q(x)\to0\) 的常数（[[one-sided-criterion]]）。权 \(\Lambda(n)(1-\chi_d(n))\) 非负：在 \(K\) 中分裂的素数及惰性素数的偶次幂处为 \(0\)，在惰性素数 \(p\) 的奇次幂处为 \(2\log p\)，在 \(d\) 的幂处为 \(\log d\)。例如 \(q=1\)、\(d=7\) 时，\(30\) 以内只有 \(n=3,5,7,13,17,19,27\) 带非零的权。

\(R_q\) 的 Laplace 变换 \(\int_1^\infty R_q(y)y^{-s}\,dy\) 延拓为亚纯函数，在每个满足 \(\operatorname{Re}\rho>0\)、\(\rho\ne1\) 的点处至多有单极点，留数是
\[
\frac1{\varphi(q)\,\rho(1-\rho)}\sum_{\psi\bmod q}\Bigl(\operatorname{ord}_\rho L(s,\psi)-\operatorname{ord}_\rho L(s,\psi\chi_d)\Bigr)
\]
{{status:proof}}。在实点 \(0<\rho<1\) 处因子 \(\rho(1-\rho)\) 为正：模 \(q\) 的 \(L\) 函数的零点以正号进入，扭过的 \(L(s,\psi\chi_d)\) 的零点以负号进入。限制在单一的类 \(n\equiv1\pmod q\) 上，使模 \(q\) 的全部特征以相同的权出现，它们的零点相加而不相消。

## 一侧的界就够

Landau 关于符号固定的函数的 Laplace 变换的定理说：若 \(R_q(e^v)\le e^{(\beta-1)v}\) 对大的 \(v\) 成立，并且变换在实点 \(x>\beta\) 处的留数都非负，则变换在 \(\operatorname{Re}s>\beta\) 上全纯（[[landau-nonnegative-coefficients]]）{{status:classical}}。一个偏离临界线的零点会在 \(R_q\) 中造成两个方向都摆动的振荡，所以单是一个上界就排除了它。

扭过的零点符号相反，会挡住这个论证。它们由 \(d\) 的选取避开：对给定的 \(\rho\)，在包含它的矩形 \(\operatorname{Re}s\ge\beta\)、\(|\operatorname{Im}s|\le|\operatorname{Im}\rho|\) 中，二次扭的零点密度估计给出一个素数 \(d\)，使没有一个 \(L(s,\psi\chi_d)\) 在矩形中为零（[[choice-of-d]]）{{status:proof}}。\(d\) 在 \(\rho\) 之后选取，所以假设必须对一个剩余类中的每个素数 \(d\) 成立。

**定理（单侧判据）。** 设 \(q_0\) 是 \(8\) 的正倍数，\(d_0\equiv7\pmod8\) 与 \(q_0\) 互素，\(\beta>\tfrac12\)。若对每个素数 \(d\equiv d_0\pmod{q_0}\)，\(R_{q_0}(x)\le x^{\beta-1}\) 对所有充分大的 \(x\) 成立，则对模 \(q_0\) 的每个特征 \(\psi\) 与每个满足 \(\operatorname{Re}\rho>\beta\) 的 \(\rho\ne1\)，\(L(\rho,\psi)\ne0\)（[[one-sided-criterion]]，定理 1）{{status:proof}}。

判据没有对实零点作任何假设。取 \(q_0=18480N\)，(S2) 就归结为

\[
R_{q_0}(x)\le x^{-1/2+\varepsilon}\qquad\text{对所有充分大的 }x,
\]

对每个 \(\varepsilon>0\) 以及每个素数 \(d\equiv q_0/2-1\pmod{q_0}\)（[[one-sided-bound]]）。证明的其余部分都在证这个不等式，见[Chebyshev：可除性对大小](#/ideas-chebyshev)与[三条定理：相消与二分之一](#/ideas-cancellation)。这一步的完整证明在[素数余项与单侧判据](#/book/r-criterion)与[二次扭与 d 的选取](#/book/r-twist)两章；[计算一栏](#/computations?at=landau-toy)有一个玩具例子：实零点处留数的符号决定和的增长。

## 出处

- (S2) 与五条最终陈述：Lean `Main.lean`、`Statements.lean` 与 `New.grh`（提交 `72fead10`）。
- 余项、变换与留数、Landau 引理、判据与 \(d\) 的选取：Lean `New.primeRemainder`、`New.isPolar_primeRemainder`、`New.IsPolar.landau`、`New.LFunction_ne_zero_of_primeRemainder_le`、`New.exists_entireL_quadTwist_ne_zero`（提交 `72fead10`）；证明见 [[one-sided-criterion]] 与 [[choice-of-d]] 两页的出处。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），§1.3，§§4–5：定义 4.1（第 15 页）、命题 4.9（第 18 页）、定理 5.6（第 20 页）、定理 5.7（第 21 页）。
- Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)），第 1–3 步（为什么不循环）。
- 显式公式与误差：Davenport，*Multiplicative Number Theory*，第 17–20 章；Landau 1905；Montgomery–Vaughan 2007，§15.1。
