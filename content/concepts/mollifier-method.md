## 内容

设 \(\chi\) 是 Dirichlet 特征。**软化子**（mollifier）是 \(1/L(s,\chi)=\sum\mu(n)\chi(n)n^{-s}\) 的截断
\[
M_Y(s,\chi)=\sum_{d\le Y}\mu(d)\chi(d)d^{-s}.
\]
把它乘上 \(L(s,\chi)\) 的截断，乘积的 Dirichlet 级数在 \(n=1\) 处为 \(1\)，在 \(1<n\le Y\) 处为零，剩下的系数只出现在 \(n>Y\)。

命题 1（软化子恒等式）。设 \(1\le Y\le N\)。则
\[
\Bigl(\sum_{n\le N}\chi(n)n^{-s}\Bigr)M_Y(s,\chi)=1+\sum_{Y<n\le YN}a(n)\chi(n)n^{-s},\qquad a(n)=\sum_{\substack{d\mid n,\ d\le Y\\ n/d\le N}}\mu(d),
\]
并且 \(|a(n)|\le\tau(n)\)，\(\tau(n)\) 是 \(n\) 的除数个数。

命题 2（除数界）。对每个 \(\delta>0\) 存在 \(C_\delta\)，使 \(\tau(n)\le C_\delta n^\delta\) 对一切 \(n\ge1\) 成立。可以取
\[
C_\delta=\prod_{p<2^{1/\delta}}\ \max_{a\ge0}\frac{a+1}{p^{a\delta}} .
\]

命题 3（零点检测）。设 \(\chi\) 是导子 \(f\ge2\) 的本原特征，\(L(\rho,\chi)=0\)，\(\operatorname{Re}\rho=\beta>\sigma_0>\tfrac12\)。则
\[
\Bigl|\sum_{Y<n\le YN}a(n)\chi(n)n^{-\rho}\Bigr|\ge1-f\Bigl(1+\frac{|\rho|}\beta\Bigr)N^{-\beta}\sum_{d\le Y}d^{-\beta} .
\]
当 \(N\) 相对于 \(f\)、\(1+|\rho|\) 与 \(Y\) 足够大时（例如 \(f,|\rho|+1\le Q\)、\(Y=Q^4\)、\(N\ge Q^8\)、\(\beta>0.99\)），右边至少 \(\tfrac12\)。把 \((Y,YN]\) 分成 \(J\) 个二进区间 \((U,2U]\)，至少有一个区间上的和的绝对值不小于 \(1/(2J)\)。

于是“\(L(s,\chi)\) 在 \(\rho\) 处有零点”变成了“某一段长度适中的 Dirichlet 多项式在 \(\rho\) 处不小”，后者可以对许多特征同时计数。这是 Montgomery 零密度方法的起点（[[zero-density-estimates]]）。

## 证明

命题 1。乘积中 \(n^{-s}\) 的系数是 \(\chi(n)\) 乘以满足 \(d\mid n\)、\(d\le Y\)、\(n/d\le N\) 的 \(\mu(d)\) 之和，因为 \(\chi\) 完全积性。\(n\le Y\) 时 \(n\) 的每个除数 \(d\) 都满足 \(d\le Y\)，且 \(n/d\le n\le Y\le N\)，所以 \(a(n)=\sum_{d\mid n}\mu(d)\)，它在 \(n=1\) 时为 \(1\)，\(n>1\) 时为 \(0\)。乘积中 \(n\le YN\)。最后 \(|a(n)|\) 不超过 \(n\) 的除数个数。

命题 2。\(\tau(n)n^{-\delta}=\prod_{p^a\Vert n}(a+1)p^{-a\delta}\)。若 \(p\ge2^{1/\delta}\)，则 \(p^{a\delta}\ge2^a\ge a+1\)，这个因子不超过 \(1\)；其余有限个素数的因子各自不超过对 \(a\) 取的最大值，而 \((a+1)p^{-a\delta}\to0\)，最大值有限。

命题 3。\(f\ge2\) 时 \(\chi\) 非主，级数 \(\sum\chi(n)n^{-s}\) 在 \(\operatorname{Re}s>0\) 收敛到 \(L(s,\chi)\)，所以 \(\sum_{n\le N}\chi(n)n^{-\rho}=-\sum_{n>N}\chi(n)n^{-\rho}\)。部分和 \(A(t)=\sum_{n\le t}\chi(n)\) 满足 \(|A(t)|\le f\)，分部求和给出
\[
\Bigl|\sum_{n>N}\chi(n)n^{-\rho}\Bigr|=\Bigl|-A(N)N^{-\rho}+\rho\int_N^\infty A(t)t^{-\rho-1}\,dt\Bigr|\le fN^{-\beta}\Bigl(1+\frac{|\rho|}\beta\Bigr).
\]
在命题 1 中取 \(s=\rho\)，左边的第一个因子就是这个尾项的相反数，而 \(|M_Y(\rho,\chi)|\le\sum_{d\le Y}d^{-\beta}\)，移项即得。

## 例子

\(\chi=1\)，\(Y=2\)，\(N=3\)：
\[
(1+2^{-s}+3^{-s})(1-2^{-s})=1+3^{-s}-4^{-s}-6^{-s}.
\]
按公式，\(a(2)=\mu(1)+\mu(2)=0\)；\(a(3)=\mu(1)=1\)（\(d=3>Y\)）；\(a(4)=\mu(2)=-1\)（\(d=1\) 时 \(4/1>N\)）；\(a(6)=\mu(2)=-1\)；\(a(5)=0\)。与直接展开一致，并且 \(1<n\le Y\) 处的系数为零。

除数界取 \(\delta=\tfrac14\)：最大值在 \(p=2,3,5,7,11,13\) 处分别是 \(6/2^{5/4}\approx2.523\)、\(4/3^{3/4}\approx1.755\)、\(3/5^{1/2}\approx1.342\)、\(2/7^{1/4}\approx1.230\)、\(2/11^{1/4}\approx1.098\)、\(2/13^{1/4}\approx1.053\)，乘积 \(C_{1/4}\approx8.447\)。它在 \(n=2^5\cdot3^3\cdot5^2\cdot7\cdot11\cdot13=21{,}621{,}600\) 处取到：\(\tau(n)=576\)，\(n^{1/4}\approx68.19\)。

## 在本问题中的作用

[[zero-density-box]]用的就是这三条：取 \(\sigma_0=1-\tfrac1{400}\)、\(Y=\lceil Q\rceil^4\)、\(N=2^J\)，\(J=8(\lfloor\log_2\lceil Q\rceil\rfloor+1)\)，命题 3 把方盒中的每个零点变成某个二进区间上的大值；命题 2 取 \(\delta=\tfrac1{200}\)，给出 \(\sum_{U<n\le2U}(|a(n)|n^{-\sigma_0})^2\le CU^{-197/200}\)；大值的个数再由[[large-sieve]]中的 Halász–Montgomery 不等式计数。由此得到的是导子不超过 \(Q\)、在方盒中有零点的本原特征至多 \(CQ^{1/4}\) 个，它控制了辅助素数中“坏”候选者的个数。同样的软化子系数 \(a(n)\) 还出现在[[dev-pnt-relative-error]]定理 1 的 Lean 证明中：那里的带对数损失的零密度估计也把零点变成二进区间上的大值，系数用除数函数平方的均值 \(\sum_{n\le x}\tau(n)^2\le x(1+\log x)^3\) 来估计。

## 出处

- Montgomery 1971（软化子与零点检测，零密度估计的各章）；Iwaniec–Kowalski 2004；Hardy–Wright 2008（除数函数的界）。
- paper-rubinstein-zeta §III.1 (Q3) 之后的说明：零密度估计在 Lean 中由软化子与 Halász–Montgomery 不等式证明。
- alpoge-lean-archive：`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZDefs.lean`（`mco`、`blk`、`MollId`、`Detect`、`CoeffSq`、`pY`、`pJ`、`pN`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean`（`zero_density_box`，用到 `Formalism.FX.divisor_weight_bound`）；`Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTDensDiv.lean`（`divisor_square_bound`）与 `PNTDensBlock.lean`（`dyadic_block_count`）。
