## 内容

### 形式群与对数

设 \(R\) 是交换环。\(R\) 上的（一维交换）**形式群律**（formal group law）是幂级数 \(F(X,Y)=X+Y+(\text{二次及以上})\in R[\![X,Y]\!]\)，满足 \(F(X,F(Y,Z))=F(F(X,Y),Z)\) 与 \(F(X,Y)=F(Y,X)\)。同态 \(f\colon F\to G\) 是满足 \(f(F(X,Y))=G(f(X),f(Y))\) 的 \(f\in XR[\![X]\!]\)；\([n]_F\) 是 \(n\) 倍映射。若 \(R\) 是 \(\mathbb Q\) 代数，有唯一的**对数** \(\log_F(X)=X+\cdots\)，满足 \(\log_F(F(X,Y))=\log_FX+\log_FY\)，它是不变微分 \(dX/\partial_YF(X,0)\) 的积分；它的复合逆是**指数** \(\exp_F\)。例如乘法群 \(\widehat{\mathbb G}_m\colon F=X+Y+XY\)，\(\log_F=\log(1+X)\)，\(\exp_F(z)=e^z-1\)。

椭圆曲线 \(y^2=x^3+Ax+B\) 在原点附近给出形式群 \(\widehat E\)：参数 \(t=-x/y\)，\(w=-1/y\) 满足 \(w=t^3+Atw^2+Bw^3\)，是 \(t\) 的整系数幂级数，群律用 \(t\) 写出（[[elliptic-curves]]）。不变微分 \(dz=dx/(2y)=(1+\cdots)\,dt\) 给出对数 \(z=\log(t)\)。指数 \(t(z)\) 满足方程组
\[
t'=1-2Atw-3Bw^2,\qquad w'=3t^2+Aw^2,\qquad t(0)=w(0)=0,
\]
所以导数 \(T_a=t^{(a)}(0)\) 都是整数；在 \(\mathbb C\) 上 \(t(z)=-2\wp(z)/\wp'(z)\)。

### 高

设 \(R\) 是完备局部环，剩余域特征为 \(p\)。若 \([p]_F(X)\equiv g(X^{p^h})\pmod{\mathfrak m_R}\)，\(g'(0)\ne0\)，则 \(h\) 称为 \(F\) 的**高**（height）。\(\widehat{\mathbb G}_m\) 的 \([p](X)=(1+X)^p-1\equiv X^p\)，高为 \(1\)。好约化的椭圆曲线的形式群，约化为常曲线时高为 \(1\)，超奇异时高为 \(2\)：\([p]\) 的次数 \(p^2\) 等于不可分次数 \(p^h\) 乘以 \(\#\tilde E[p](\bar{\mathbb F}_p)=p^{2-h}\)。

### Lubin–Tate 群

设 \(\mathcal O\) 是非阿基米德局部域的整数环，\(\pi\) 是一致化元，剩余域有 \(q\) 个元素。若 \(F\) 带有环同态 \(\mathcal O\to\operatorname{End}(F)\)，且 \([a]'(0)=a\)，称 \(F\) 为形式 \(\mathcal O\) 模。对 \(f\equiv\pi X\)（模二次项）、\(f\equiv X^q\pmod\pi\)，有唯一的形式 \(\mathcal O\) 模 \(F_f\) 以 \(f\) 为 \([\pi]\)，这就是 **Lubin–Tate 群**；一致化元相同的两个在 \(\mathcal O\) 上同构，一致化元不同的两个在完备极大不分歧扩张的整数环上同构。函数方程引理给出一个具体的 Lubin–Tate \(\mathcal O\) 模：它的对数是 \(\ell(X)=\sum_{j\ge0}X^{q^j}/\pi^j\)。

取 \(\mathcal O=\mathbb Z_{p^2}\)，\(\pi=p\)，\(q=p^2\)，得到**模型对数**
\[
\ell(X)=\sum_{j\ge0}\frac{X^{p^{2j}}}{p^j}=X+\frac{X^{p^2}}p+\frac{X^{p^4}}{p^2}+\cdots,
\]
系数是有理数。它定义的形式群在 \(\mathbb Z_p\) 上，高为 \(2\)；\(\alpha\in\mathbb Z_{p^2}\) 作用为 \([\alpha](X)=\ell^{-1}(\alpha\ell(X))\)，对满足 \(\zeta^{p^2-1}=1\) 的 Teichmüller 元 \(\zeta\)，\([\zeta](X)=\zeta X\)。

### 惰性素数处的 CM 曲线

记 \(W\) 为 \(\mathbb Q_p\) 的完备极大不分歧扩张的整数环。

定理 1。设 \(\mathcal C\) 以 \(K=\mathbb Q(\sqrt{-d})\) 的整数环为复乘环，\(p\) 是在 \(K\) 中惰性的奇素数，\(\mathcal C\) 在 \(W\) 上有好约化的模型（\(p\ge5\) 时这就是[[main-theorem-cm]]推论 (d) 的好模型；路线只用 \(p\ge5\)，证明不用这个条件，下面的例子也用 \(p=3\)）。则 (a) \(\widehat{\mathcal C}\) 的高为 \(2\)；(b) 存在 \(\varepsilon\in W^\times\)，使 \(\exp_{\mathcal C}(\varepsilon\,\ell(X))\) 的系数都在 \(W\) 中，即 \(\widehat{\mathcal C}\) 与模型对数的形式群在 \(W\) 上同构；(c) 这个同构与 \(\mathcal O_K\) 的作用相容（取 \(\mathcal O_K\to W\) 为 \(\mathcal O_K\) 在切空间上的作用），而 \(K\) 的复共轭对应于 \(\mathbb Z_{p^2}\) 的 Frobenius：\(\bar\zeta=\zeta^p\)。

命题 2（高为 2 的对数的逆级数）。设 \(g=\ell^{-1}=\sum_{a\ge1}g_az^a\)。则 \(g_a\ne0\) 只在 \(a\equiv1\pmod{p^2-1}\) 时可能成立，并且
\[
v_p(g_a)\ge-\frac{a-1}{p^2-1},
\]
等号当且仅当 \(a\) 是 \(p^2\) 的幂。

推论 3（信用引理）。设 \(U\in W[\![X]\!]\)，\(h(z)=U(g(z))=\sum_ah_az^a\)。则对 \(a\ge1\)，
\[
v_p(a!\,h_a)\ge\frac{a-s_p(a)}{p-1}-\frac{a-1}{p^2-1}=\frac{ap}{p^2-1}+\frac1{p^2-1}-\frac{s_p(a)}{p-1},
\]
\(s_p(a)\) 是 \(a\) 的 \(p\) 进数字和。由定理 1(b)，CM 曲线的指数 \(t(z)=F(g(z/\varepsilon))\)，\(F=\exp_{\mathcal C}(\varepsilon\ell)\) 是整的，所以 \(T_a=t^{(a)}(0)\) 满足同样的下界。主项 \(ap/(p^2-1)\) 就是[[inert-prime-credit|信用]]，损失 \(s_p(a)/(p-1)\) 不超过 \(\log_pa+1\)。

高为 \(1\) 时情形完全不同：对数形如 \(\sum_jX^{p^j}/p^j\)，逆级数的 \(a\) 次系数只满足赋值不小于 \(-(a-1)/(p-1)\)，乘以 \(a!\) 之后只剩 \((1-s_p(a))/(p-1)\le0\)，没有增益；\(\widehat{\mathbb G}_m\) 的 \(a!\cdot\frac1{a!}=1\) 就是这样。

## 证明

定理 1。(a) 是 [[complex-multiplication]] 的命题 2。(b) \(\mathcal O_K\otimes\mathbb Z_p=\mathbb Z_{p^2}\subset W\) 作用在 \(\widehat{\mathcal C}\) 上，使它成为形式 \(\mathbb Z_{p^2}\) 模；它在 \(\mathbb Z_p\) 上的高为 \(2\)，所以作为 \(\mathbb Z_{p^2}\) 模的高为 \(1\)，是 Lubin–Tate 群。由 Lubin–Tate 理论，\(W\) 上 \(\mathbb Z_{p^2}\)-高为 \(1\) 的形式 \(\mathbb Z_{p^2}\) 模在同构下唯一：剩余域 \(\bar{\mathbb F}_p\) 上这样的形式模只有一个，而它的形变空间是一个点。所以存在 \(W\) 上的同构 \(f\) 从模型群到 \(\widehat{\mathcal C}\)，\(\log_{\mathcal C}\circ f\) 是模型群的对数乘以 \(\varepsilon=f'(0)\)，即 \(f=\exp_{\mathcal C}(\varepsilon\ell)\)。(c) 是 [[complex-multiplication]] 的命题 2(b)。

命题 2。因为 \(\ell(\zeta X)=\zeta\ell(X)\)，\(g(\zeta z)=\zeta g(z)\)，取 \(\zeta\) 为 \(p^2-1\) 次本原单位根即得第一句。取 \(\varpi\) 使 \(\varpi^{p^2-1}=p\)，\(v_p(\varpi)=\tfrac1{p^2-1}\)。令
\[
L(Y)=\frac{\ell(\varpi Y)}\varpi=\sum_{j\ge0}p^{e_j}Y^{p^{2j}},\qquad e_j=\frac{p^{2j}-1}{p^2-1}-j=(1+p^2+\cdots+p^{2j-2})-j\ge0 .
\]
\(e_0=e_1=0\)，所以 \(L(Y)=Y+Y^{p^2}+p^{p^2-1}Y^{p^4}+\cdots\) 有整系数、一次项为 \(Y\)。它的逆 \(E(V)\) 由 \(E=V-\sum_{j\ge1}p^{e_j}E^{p^{2j}}\) 逐次决定，也是整系数。由 \(\ell(X)=z\iff L(X/\varpi)=z/\varpi\)，\(g(z)=\varpi E(z/\varpi)\)，所以 \(g_a=E_a\varpi^{1-a}\)，
\[
v_p(g_a)=v_p(E_a)-\frac{a-1}{p^2-1}\ge-\frac{a-1}{p^2-1}.
\]
等号：模 \(p\) 有 \(L\equiv Y+Y^{p^2}\)（\(j\ge2\) 时 \(e_j\ge1\)）。特征 \(p\) 中 \((A+B)^{p^2}=A^{p^2}+B^{p^2}\)，所以 \(\sum_k(-1)^kV^{p^{2k}}\) 代入 \(Y+Y^{p^2}\) 得到 \(V\)，它就是 \(E\) 模 \(p\)。于是 \(E_a\) 是 \(p\) 进单位当且仅当 \(a\) 是 \(p^2\) 的幂。

推论 3。\(h_a=\sum_kU_k[z^a]g(z)^k\)，而 \([z^a]g^k\) 是 \(g_{a_1}\cdots g_{a_k}\)（\(a_1+\cdots+a_k=a\)）之和，每项的赋值至少是 \(-\sum_i(a_i-1)/(p^2-1)=-(a-k)/(p^2-1)\ge-(a-1)/(p^2-1)\)。由超度量不等式，\(v_p(h_a)\ge-(a-1)/(p^2-1)\)；再加上 Legendre 公式 \(v_p(a!)=(a-s_p(a))/(p-1)\)（[[inert-prime-credit]] 命题 1），并用 \(\frac a{p-1}-\frac a{p^2-1}=\frac{ap}{p^2-1}\)。∎

## 例子

\(p=3\) 时逆级数的前几项是 \(g_1=1\)，\(g_9=-\tfrac13\)，\(g_{17}=1\)，\(g_{25}=-\tfrac{13}3\)；\(g_{81}=70625246302/3^{10}\)。到 \(a\le1201\) 为止，命题 2 的等号恰在 \(a=1,9,81,729\) 处成立。

曲线 \(y^2=x^3-x\)（\(K=\mathbb Q(i)\)）：\(T_5=48\)，\(T_9=48384=2^8\cdot3^3\cdot7\)。在 \(p=3\)、\(a=9\) 处推论 3 的下界是 \(\tfrac{9-1}2-1=3\)，恰好取到。\(a=101\) 时 \(v_3(T_{101})=37\)，下界是 \(35.5\)，信用是 \(37.9\)；\(v_7(T_{101})=14\)、\(v_{11}(T_{101})=9\)，信用是 \(14.7\)、\(9.3\)。在分裂素数 \(5,13,17\) 处，没有一个非零的 \(T_a\)（\(a\le601\)）被整除。对照：同一条曲线的 \(\sigma\) 函数的导数在 \(3\) 处的指数，\(a=101\) 时只有 \(13\)。\(\sigma=t\,e^{-\phi(t)}\)，修正因子 \(e^{-\phi}\) 在超奇异素数处不是整的，这正是路线要先修正 theta 核的原因（[[theta-kernel-integrality-inert]]）。曲线 \(y^2=x^3+1\) 与十个惰性素数的完整核对见[计算一栏](#/computations?at=formal-group-valuation)。

## 在本问题中的作用

推论 3 是[[inert-prime-credit]]中“直观理解”的精确形式：赋值的主项是 \(a\bigl(\tfrac1{p-1}-\tfrac1{p^2-1}\bigr)=\tfrac{ap}{p^2-1}\)，只出现 \(p\) 的奇数次幂。这条路线的 theta 核写在这个高为 \(2\) 的形式群的参数中：[[theta-kernel-integrality-inert]]说修正后的核是这个参数的整幂级数乘以显式的指数因子，[[valuation-estimate-inert]]是命题 2 与推论 3 的多变量形式（同样的 \(\varpi\) 替换，再加上指数因子与子式之积）。由此得到的可除性在记账中只通过周期配对的整性 \(B_u(N_u)\subset R^\vee\) 进入，它是 (A3) 的前提，与 (A4) 写在同一个条件中；(A1)、(A2) 不用它（[[seven-inequalities]]、[[divisibility-link-condition]]）。超奇异曲线的形式群就是它的整个 \(p\) 可除群，连通、高为 \(2\)；\(p\) 可除群的其余理论在别的部分使用（[[p-divisible-groups]]）。

## 出处

- Lubin–Tate 1965（Lubin–Tate 群及其唯一性）；Lubin–Tate 1966（形式模：高为 \(h\) 的形式模的形变空间有 \(h-1\) 维，\(\mathcal O\)-高为 \(1\) 时是一个点）；Hazewinkel 1978（函数方程引理、形式群的对数）；Honda 1970（形式群的对数与同构类）；Silverman 2009（椭圆曲线的形式群、高与超奇异性）；Legendre 1808。
- paper-rubinstein-zeta §I.3（式 (I.10)–(I.11)），Part II §2（式 (II.4)–(II.5)：逆级数界的归纳证明），§III.5 Lemma 1（多变量形式与到 \(801\)、\(1201\) 次的计算），Part II §6.5（\(\sigma\) 的导数在 \(3\) 处的指数）。
- paper-adriazola-route §4.5（替换 \(X\mapsto\varpi X\)，\(\varpi^{p^2-1}=p\)；信用是 \(\alpha/(p-1)\) 与 \(\alpha/(p^2-1)\) 之差）。
- alpoge-lean-archive：`Formalism/GaussJetBounds/GenLogInverse.lean`（`genLog`、`GenLogWeight`、`GenLogInverse`）；`Formalism/GaussJetBounds/GaussJetProofs/LogarithmWeightComparison.lean`（`generalized_log_weight`）；`Formalism/IncomingBounds/IncomingBound.lean`（`rho`）；`Formalism/IncomingBounds/FlowDegreeBounds/ProdRangeEqFactorialMulProdIco.lean`（`padicValFactorialBounds`）；`Formalism/LocalToGlobal/TorsionIntegrality/CMGoodModels/Statement.lean`（`ltLog`、`uSer`、`CM3`）；`ReciprocityTheory/ReductiveGroups/UnramifiedIntegrals/FgClose.lean`（`cm3`）；`Development/AutomorphicArithmetic/OrbitLabellings/NormMfactMulCoeffLeOfB0S.lean`（`UpperTheory.norm_mfact_mul_coeff_le_of_B0S`）。
- 计算：`scripts/computations/formal_group_valuation.py`，精确的整数与有理数运算。
