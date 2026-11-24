## 内容

Bombieri 把上一节的论证改写成对任意曲线都适用的形式：多项式换成 Riemann–Roch 空间中的函数，导数的计算换成 Frobenius 的一个恒等式，“零点个数不超过次数”换成“零点个数等于极点个数”。

设 \(q\) 是素数 \(p\) 的幂，\(X\) 是 \(\mathbb F_q\) 上亏格为 \(g\) 的光滑射影几何不可约曲线（[[curves-over-finite-fields]]），\(N=\#X(\mathbb F_q)\)。取定一个有理点 \(P_0\)，对 \(k\ge0\) 令 \(L(k)\) 为在 \(P_0\) 以外正则、在 \(P_0\) 处极点阶不超过 \(k\) 的有理函数的空间。由 Riemann–Roch 定理（[[riemann-roch-curves]]），\(k+1-g\le\dim L(k)\le k+1\)，且 \(k\ge2g-1\) 时左边取等号。

定理 1（Stepanov–Bombieri）。若 \(q=q_0^2\) 是平方，且 \(q_0>(g+1)^2\)，则 \(N\le q+(2g+1)\sqrt q\)。

定理 2（Weil）。对每个 \(r\ge1\)，\(|\#X(\mathbb F_{q^r})-q^r-1|\le2gq^{r/2}\)；等价地，\(X\) 的 zeta 函数（[[zeta-function-of-curve]]）分子的倒根都满足 \(|\alpha_j|=\sqrt q\)。

定理 1 是大的平方域上的单侧界，下面给出完整证明。由它推出定理 2 还要两步，下面只给关键步骤。

## 证明

若 \(N=0\)，无需证明；否则取有理点 \(P_0\)。设 \(M\le q\) 是 \(p\) 的幂，\(\ell,n\) 是正整数，\(\ell M<q\)。

第一步：辅助空间。\(L(j)/L(j-1)\) 的维数至多为 1，因为 \(P_0\) 是有理点，\(P_0\) 处 Laurent 展开的首项系数是 \(L(j)\) 上在 \(L(j-1)\) 上为零的线性型。所以 \(L(\ell)\) 有一组极点阶两两不同的基 \(a_1,\dots,a_r\)。令
\[
V=\Bigl\{f=\sum_{i=1}^ra_i^M\,b_i^q:\ b_i\in L(n)\Bigr\}.
\]
若 \(f=0\) 而某个 \(b_i\neq0\)，极点阶最高的非零项至少有两个，于是对某对 \(i\neq j\) 有 \(M(\operatorname{ord}a_i-\operatorname{ord}a_j)=q(\operatorname{ord}b_j-\operatorname{ord}b_i)\)，这里 \(\operatorname{ord}\) 表示 \(P_0\) 处的极点阶。左边是绝对值至多 \(\ell M<q\) 的非零整数，右边是 \(q\) 的倍数，矛盾。所以 \(f\) 决定 \(b_i\)，且 \(\dim V=\dim L(\ell)\dim L(n)\ge(\ell+1-g)(n+1-g)\)。

第二步：比较映射。由第一步，\(\delta(f)=\sum_ia_i^Mb_i\) 给出 \(\mathbb F_q\) 线性映射 \(\delta\colon V\to L(\ell M+n)\)。当
\[
(\ell+1-g)(n+1-g)>\ell M+n+1-g\qquad(1)
\]
时，\(\dim V>\dim L(\ell M+n)\)，\(\delta\) 有非零的核。

第三步：重数。取 \(f\neq0\)，\(\delta(f)=0\)。对有理点 \(P\neq P_0\)，\(b_i(P)\in\mathbb F_q\)，所以 \(b_i(P)^q=b_i(P)\)，\(f(P)=\delta(f)(P)=0\)。又 \(M\) 与 \(q/M\) 都是 \(p\) 的幂，\(f=\bigl(\sum_ia_ib_i^{q/M}\bigr)^M\)，所以 \(f\) 在 \(P\) 处至少有 \(M\) 重零点。

第四步：零点对极点。非零有理函数的零点个数（计重数）等于极点个数。\(f\) 的极点只在 \(P_0\)，至多 \(\ell M+nq\) 个，所以
\[
M(N-1)\le\ell M+nq,\qquad N-1\le\ell+\frac{nq}M .\qquad(2)
\]

第五步：参数。取 \(n=M+2g\)，\(\ell=\lfloor gM/(g+1)\rfloor+g+1\)。直接展开，(1) 等价于 \(\ell(g+1)>g(M+g+1)\)，由 \(\ell>gM/(g+1)+g\) 成立；(2) 成为 \(N-1\le q+\ell+2gq/M\)。取 \(M=q_0\)。由 \(q_0>(g+1)^2\) 得 \(\ell\le\tfrac{g}{g+1}q_0+g+1<q_0\)，所以 \(\ell M<q\)，并且 \(N-1<q+(2g+1)q_0\)。\(N\) 是整数，故 \(N\le q+(2g+1)\sqrt q\)。

### 由定理 1 到定理 2 的关键步骤

(a) 对 \(r\) 为足够大的偶数，把定理 1 用于 \(X\) 在 \(\mathbb F_{q^r}\) 上的点，得到上界 \(\#X(\mathbb F_{q^r})\le q^r+(2g+1)q^{r/2}\)。

(b) 下界。取一个有理函数 \(t\)，使函数域的扩张 \(\mathbb F_q(X)/\mathbb F_q(t)\) 可分，并取它的 Galois 闭包对应的曲线 \(Y\)，Galois 群为 \(G\)（必要时先扩大常数域）。对每个 \(\sigma\in G\)，第一至第五步对“扭过的 Frobenius” \(\sigma\circ\mathrm{Frob}\) 同样成立，给出 \(\#\{P\in Y:\ \mathrm{Frob}(P)=\sigma(P)\}\le q^r+O(q^{r/2})\)。射影直线上每个不分歧的有理点恰好贡献 \(|G|\) 个这样的点，所以这些个数对 \(\sigma\) 求和是 \(|G|(q^r+1)+O(1)\)；每一个上界都几乎取等号，因而每个个数都 \(\ge q^r-O(q^{r/2})\)。\(X\) 的有理点由对子群 \(\operatorname{Gal}(Y/X)\) 中的 \(\sigma\) 求平均数出，于是 \(\#X(\mathbb F_{q^r})\ge q^r-O(q^{r/2})\)。

(c) 有理性。由 zeta 函数的有理性，\(\#X(\mathbb F_{q^r})=q^r+1-\sum_{j=1}^{2g}\alpha_j^r\)。令 \(\beta_j=\alpha_j^2\)，由 (a)(b)，对大的 \(s\) 有 \(\bigl|\sum_j\beta_j^s\bigr|\le Cq^s\)，于是 \(\sum_s\bigl(\sum_j\beta_j^s\bigr)T^s=\sum_j\frac{\beta_jT}{1-\beta_jT}\) 在 \(|T|<q^{-1}\) 内收敛。相同的 \(\beta_j\) 只会使同一个极点的系数相加，不会相消，所以 \(|\beta_j|\le q\)，即 \(|\alpha_j|\le\sqrt q\)。函数方程把 \(\alpha_j\) 与 \(q/\alpha_j\) 配对，得 \(|\alpha_j|=\sqrt q\)；再由 \(\#X(\mathbb F_{q^r})-q^r-1=-\sum_j\alpha_j^r\) 得到定理 2。

## 例子

亏格 1：\(X\colon y^2=x^3+x+1\) 在 \(\mathbb F_{25}\) 上，\(q_0=5>(g+1)^2=4\)，\(P_0\) 是无穷远点。\(x\) 与 \(y\) 在 \(P_0\) 的极点阶是 2 与 3，所以 \(L(k)\) 以单项式 \(x^iy^j\)（\(j\le1\)，\(2i+3j\le k\)）为基，它们的极点阶两两不同。第五步给出 \(M=5\)，\(\ell=4\)，\(n=7\)，\(\ell M=20<25\)；\(\dim V=4\cdot7=28\)，而 \(\dim L(27)=27\)，所以 \(\delta\) 有核。解出的 \(f=h^5\)，\(h=\sum_ia_ib_i^5\) 不为零，在全部 26 个仿射有理点处都为零，在 \(P_0\) 处的极点阶是 38，不超过 \(\ell+nq/M=39\)。所以 \(N-1\le38\)；实际上 \(N=27\)。定理 1 的界是 \(25+3\cdot5=40\)，Hasse 的界是 \(26+10=36\)。

亏格 2：\(y^2=x^5+x+1\) 在 \(\mathbb F_{121}\) 上，\(q_0=11>9\)。这时 \(\ell=10\)，\(n=15\)，\(\dim V=9\cdot14=126>124=\dim L(125)\)。解出的 \(h\) 在全部 133 个仿射有理点处为零，极点阶 172，不超过 \(\ell+nq/M=175\)；实际 \(N=134\)，定理 1 的界是 \(176\)，Weil 的界是 \(166\)。计算见[计算一栏](#/computations?at=stepanov-count)。

## 在本问题中的作用

五步在路线中各有对应（[[stepanov-determinant-idea]]）：

| Stepanov–Bombieri | 这条路线 |
|---|---|
| \(X\) 的有理点 | 尺度 \(x\) 上在 \(\mathbb Q(\sqrt{-d})\) 中惰性的素数 |
| 辅助空间 \(V\) | 自守形式的格 \(N_u\)（[theta 提升链](#/book/c-chain)） |
| 在每个点处 \(M\) 重消失 | \(m\) 次提升的复合在每个惰性素数处的可除性（[有限位上的可除性](#/book/part-inert)） |
| 零点对极点 | [[bost-slope-inequality]] 与 [[frame-theorem]] |
| \(f\) 在 \(P_0\) 处的极点阶 | 周期映射的高度与协体积（[阿基米德侧](#/book/part-archimedean)） |
| 在 \(M=\sqrt q\) 处平衡 | 在 \(m=\sqrt x\) 处平衡（[[seven-inequalities]]） |

第三步有一点在后面很重要：Frobenius 使 \(f\) 在每个有理点上与次数小得多的 \(\delta(f)\) 相等，所以消失阶 \(M\) 由 \(L(\ell M+n)\) 的维数支付，而不由 \(f\) 的次数支付。整数上的替代品必须同样以低于提高次数的代价提高消失阶；最直接的替代品做不到这一点（[[function-field-analogy]]）。

## 出处

- Bombieri 1974，Séminaire Bourbaki 第 430 号报告（定理 1 的证明，以及用 Galois 覆盖得到下界）；stepanov-1969。
- Iwaniec–Kowalski 2004（Bombieri 的证明）；Hartshorne 1977（Riemann–Roch 定理）。
- paper-adriazola-route §3.1（Theorem 3.1，五步的写法与 Figure 2 中算出的点数）。
- 例子中的数由 Python 在 \(\mathbb F_{25}\) 与 \(\mathbb F_{121}\) 上精确计算：解出 \(\delta\) 的核，构造 \(h\)，在全部有理点上求值。
