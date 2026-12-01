## 定义

下表收第 11–25 章所用的字母：含义、在 Lean 代码中的名字、大小，以及给出定义的那一页。除参数 \(q_0,d\) 之外，所有的量都随大整数 \(x\) 与小参数 \(\eta\) 变化；“大小”一栏是对可容许数据成立的界（[[sizes-of-data]]，定理 4），或者是证明中实际取的值。Lean 名中的 `P` 是参数，`D` 是一组可容许数据；“—”表示代码中没有对应的名字。

### 参数与余项

| 字母 | 含义 | Lean 名 | 大小 | 定义在 |
|---|---|---|---|---|
| \(q_0\) | \(18480=2^4\cdot3\cdot5\cdot7\cdot11\) 的正倍数，固定 | `P.q₀` | 最小为 \(18480\) | [[sizes-of-data]]，定义 1 |
| \(d\) | 素数，\(d\equiv q_0/2-1\pmod{q_0}\)，固定 | `P.d` | \(d\equiv7\pmod8\)，\(d>64\) | [[sizes-of-data]]，定义 1、引理 5 |
| \(K\) | 虚二次域 \(\mathbb Q(\sqrt{-d})\) | `P.K` | \([K:\mathbb Q]=2\) | [[sizes-of-data]]，定义 1 |
| \(\chi_d\) | Legendre 符号 \((\cdot/d)\)，即 \(K\) 的二次特征：分裂的素数处为 \(1\)，惰性的素数处为 \(-1\)，\(d\) 处为 \(0\) | `chiK d` | 取值 \(0,\pm1\) | [[one-sided-criterion]] |
| \(\Lambda_K\) | \(\Lambda(n)(1-\chi_d(n))\)：惰性素数 \(p\) 的奇次幂处为 \(2\log p\)，\(d\) 的幂处为 \(\log d\)，其余为 \(0\) | `New.lambdaKResidueClass d 1` | \(0\le\Lambda_K\le2\Lambda\) | [[total-remainder]] |
| \(R_q\)，\(c_q\) | 素数余项 \(\sum_{n\le x,\,n\equiv1\,(q)}\Lambda_K(n)(1/n-1/x)-\log x/\varphi(q)-c_q\)；\(c_q\) 是使 \(R_q\to0\) 的常数 | `New.primeRemainder d q`；\(c_q\) 是 `New.logDerivMean d q 1` 的实部 | 对每个 \(B\ge0\)，\(y\) 充分大时 \(\lvert R_q(y)\rvert\le(\log y)^{-B}\) | [[one-sided-criterion]]，定义；[[one-sided-bound]]，定理 4 |
| \(\varepsilon\) | 单侧界 \(R_{q_0}(y)\le y^{-1/2+\varepsilon}\) 中的指数 | `New.eventually_primeRemainder_le_rpow` 中的 `ε` | 任意 \(\varepsilon>0\) | [[one-sided-bound]] |
| \(\eta\) | 数据的小参数：\(\log b\) 约为 \(x^{\eta}\) | `New.eventually_exists_data` 中的 `ε` | \(0<\eta<1/100\)；取 \(\varepsilon=7\eta\) | [[existence-of-data]]；[[one-sided-bound]] |
| \(\theta\) | 讨论 \(m\) 为什么约为 \(\sqrt x\) 时，\(m=x^{1/2+\theta}\) 中的指数 | — | \(\theta\ge0\)；数据取 \(m\le2\sqrt x\) | [[one-sided-bound]]，命题 5 |

### 尺度与秩

| 字母 | 含义 | Lean 名 | 大小 | 定义在 |
|---|---|---|---|---|
| \(x\) | 素数和的长度，一个大整数 | `D.natX`，对数 `D.logX` | \((\log b)^{100}\le x\) | [[sizes-of-data]]，定义 2 (D1) |
| \(x_1\) | 第二个截断 | `D.natX₁`，对数 `D.logX₁` | \(x^{10^6}\le x_1\)，\((\log x_1)^6\le\log b\)；存在性定理中 \(x_1=\lfloor\exp(x^{\eta/6})\rfloor\) | [[sizes-of-data]]，(D1)；[[existence-of-data]] |
| \(b\) | \(b\)-位处的权，\(q_1x_1\mid b\) | `D.natB`，对数 `D.logB` | \(x_1^{10^6}\le b\)，\(10^{12}C_0\le\log\log b\)；存在性定理中 \(x^{\eta}\le\log b\le x^{\eta}+1\) | [[sizes-of-data]]，(D1)、(D3)；[[existence-of-data]] |
| \(a\) | \(xb\)，\(a\)-位处求导的阶 | `D.a` | \(\log a=\log x+\log b\) | [[sizes-of-data]]，(D3) |
| \(m\) | theta 提升的个数，\(2\) 的幂 | `D.m` | \(\sqrt x\le m\le2\sqrt x\)，\(m\ge10^4\) | [[sizes-of-data]]，(D2) |
| \(r\) | 目标的秩，\(3\) 的幂 | `D.r` | \(x^5\le r\le3x^5\) | [[sizes-of-data]]，(D2) |
| \(k\) | \(r+1-m\)，源的秩 | `D.k` | \(100m\le k\le r\le2k\) | [[sizes-of-data]]，定义 2 |
| \(t\) | \(5r\) | `D.t` | 奇数；相邻的 \(n_j\) 相差 \(t+1\) | [[sizes-of-data]]，定义 2 |
| \(n_j\) | \(k+j(t+1)\)，链中各空间的秩 | `D.n j` | \(x^{5.5}\le n_m\le e^{12}x^{5.5}\) | [[sizes-of-data]]，定义 2 |
| \(s\) | 满足 \(2^s=m^{22}\) 的指数 | `D.towerExp` | \(s\le32\log x\) | [[sizes-of-data]]，(D2) |
| \(l_0\) | \(3^{\lfloor\log_3s\rfloor+4}\)，大于 \(27s\) 的最小的 \(3\) 的幂 | `New.l₀ s` | \(27s<l_0\le81s\) | [[sizes-of-data]]，定义 1 |
| \(T\) | \(3\,l_0\,2^s\)，\(a\)-位的个数 | `New.towerDeg s` | \(x^{11}\le T\le x^{11}(\log b)^{1/5}\) | [[sizes-of-data]]，定义 1 |
| \(q_1\) | \(q_0T\)，单位根 \(\zeta\) 的阶 | `D.q₁` | \(q_1\le x^{12}\) | [[sizes-of-data]]，定义 1 |
| \(q_2\) | \((q_0d)^{s+6}\) | `P.q₂ s` | \(q_2\le x^{33q_0d}\) | [[sizes-of-data]]，定义 1 |
| \(C_0\) | 只依赖 \(q_0,d\) 的若干常数之和 | `P.constantBound` | \(C_0\ge\max(64,q_0,d,\varphi(q_0))\) | [[sizes-of-data]]，定义 1 |

### 域、位、层与扭

| 字母 | 含义 | Lean 名 | 大小 | 定义在 |
|---|---|---|---|---|
| \(\zeta\) | \(q_1\) 次本原单位根 | `P.ζ s` | \(E\) 中的单位根都是 \(\zeta\) 的幂 | [[sizes-of-data]]，定义 1、命题 6 |
| \(E\) | \(K(\zeta)\)，在 \(\mathbb Q\) 上交换的 CM 域 | `D.E`（即 `P.E s`） | \([E:\mathbb Q]=2f\)；根判别式 \(\mathrm{rd}_E\) 满足 \(x^{10}\le\mathrm{rd}_E\le x^{12}\) | [[sizes-of-data]]，定义 1、命题 6 |
| \(f\) | \(E\) 的无穷位个数 | `D.f` | \(f=T\varphi(q_0)\)；\(x^{11}\le m^{22}\le f\le q_1\) | [[sizes-of-data]]，命题 6、定理 4 |
| \(\Phi\) | \(E\) 的无穷位的集合，是与 \((\mathbb Z/q_1)^\times\) 同构的群 | `D.Φ` | \(\#\Phi=f\) | [[sizes-of-data]]，定义 1、命题 6 |
| \(\Phi_a\) | \(a\)-位：模 \(q_0\) 余 \(1\) 的位 | `D.aPlaces` | \(\#\Phi_a=T\) | [[sizes-of-data]]，定义 1 |
| \(\Phi_b\) | \(b\)-位：模 \(q_0\) 余 \(-1\) 的位中的一个稀疏集合 | `D.bPlaces` | \(\#\Phi_b\ge T/\log b\) | [[sizes-of-data]]，(D3) |
| \(\kappa\) | 位的权：\(\Phi_b\) 上为 \(b\)，其余为 \(a/x_1\) | `D.weight`；\(a/x_1\) 是 `D.offWeight` | \(a/x_1\le\kappa\le b\)；\(x^{999}\le a/x_1\le b/x^{999}\)；\(q_1\mid\kappa\) | [[sizes-of-data]]，(D3) |
| \(\Delta\)，\(\kappa_j\) | 间隙 \(2r^8\)；第 \(j\) 个提升的权 \(\kappa+(j+\tfrac12)\Delta\) | `D.gap`，`D.liftWeight j` | \(x^{40}\le\Delta\le e^{27}x^{40}\)；\(j\le2m\) 时 \(\kappa\le\kappa_j\le\kappa+x^{42}\) | [[sizes-of-data]]，定义 2 |
| \(M\) | 主层 \(p_0p_1=\pi_M\bar\pi_M\)，\(p_0,p_1\equiv1\pmod{q_2^2}\) 是 \([b^{10},b^{11}]\) 中的素数 | `D.M`；\(p_i\) 是 `D.levelPrime i` | \(b^{20}\le M\le b^{22}\) | [[sizes-of-data]]，(D4) |
| \(\Omega\) | \(\exp\bigl(\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)\bigr)\,2\pi/\mathrm{rd}_E\)，CM 椭圆曲线的周期 | `P.bigOmega s` | \(x^{-13}\le\Omega\le1\)；\(20\log b\le\log(M/\Omega)\le23\log b\) | [[sizes-of-data]]，定义 2、定理 4 |
| \(N\) | 层：素数 \(N\equiv1\pmod{q_2^2}\)，\(N=\pi_N\bar\pi_N\) | `D.N` | \(m\log b\le\log N\le30\,m\log b\)，\(N\ge b^{101}\) | [[sizes-of-data]]，(D4) |
| \(\xi\) | 扭：\(\mathrm U(1)(\mathbb A_E)\) 的权为 \(0\) 的自守特征，在有限位集 \(Q(\xi)\) 上驯顺分歧；若 \(\psi_w^{\,j}\ne1\)（\(1\le j\le m\)），则是 \(m\) 重扭 | `D.Twist`，`D.MFoldTwist` | 当 \(\ell\nmid\mathrm{Nm}\,Q(\xi)\) 时在 \(\ell\) 处允许 | [[sizes-of-data]]，定义 3 |
| 误差单位 | \(fa\log^3b\) | `D.errorUnit` | 三条定理的误差都以它计 | [[sizes-of-data]]，定义 2 |

### 素数和、主量与余项

| 字母 | 含义 | Lean 名 | 大小 | 定义在 |
|---|---|---|---|---|
| \(s_{\mathrm{fin}}(y,\tau)\) | 素数和 \(\sum_{\nu\le a}\Lambda_K(\nu)\bigl(y/\nu-\kappa(-\nu\tau)\bigr)_+\) | `D.primeSum y τ` | \(0\le y\le a\) 时 \(0\le s_{\mathrm{fin}}(y,\tau)\le4y\log x_1\le y\log b\) | [[total-remainder]]，定义 |
| \(s_\infty(j)\) | 记在 \(j\) 阶导数上的大小 \(\log j!+j\log(M/\Omega)\) | `D.jetSize j` | \(j\le a\) 时 \(20j\log b\le s_\infty(j)\le25j\log b\) | [[total-remainder]]，定义 |
| \(h_{\mathrm{dir}}\) | 一个方向的代价 \(\sum_\tau\bigl(s_\infty(\kappa(\tau))-s_{\mathrm{fin}}(\kappa(\tau),\tau)\bigr)\) | `D.directionAmount` | \(b\,\#\Phi_a\le h_{\mathrm{dir}}\le25fb\log b\) | [[total-remainder]]，定义 |
| \(h\) | 主量 \(mk\,h_{\mathrm{dir}}\) | `D.mainAmount` | \(h\ge x^4fa\) | [[total-remainder]]，定义 |
| \(s_{\mathrm{main}}\) | \(a\)-位处素数和的期望值 \(a\bigl(\log(a/\bar\kappa)+c_1\bigr)\)，\(\bar\kappa\) 是 \(\kappa\) 的几何平均 | `D.mainPrimeSum` | — | [[total-remainder]]，定义 |
| \(\mathrm{rem}\) | 余项 \(\sum_{\tau\in\Phi_a}\bigl(s_{\mathrm{fin}}(a,\tau)-s_{\mathrm{main}}\bigr)\) | `D.totalRemainder` | \(\mathrm{rem}=a\bigl(\#\Phi_b(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_aR_1(x_1)\bigr)\)；\(m\,\mathrm{rem}\le fa\log^5b\) | [[total-remainder]]，定义；[[one-sided-bound]]，命题 2 |

### 格、指标与协体积

| 字母 | 含义 | Lean 名 | 大小 | 定义在 |
|---|---|---|---|---|
| \(\iota\) | 素位 \((\ell,j)\)：素数 \(\ell\) 与域同构 \(j\colon\mathbb C\to\overline{\mathbb Q}_\ell\)；\(\lvert z\rvert_\iota=\lvert j(z)\rvert_\ell\) | `New.PrimePadicIso` | — | [[product-formula]]，定义 1 |
| \(h(y)\le c\) | 以素位为指标的一族数的高度至多为 \(c\) | `New.HeightLe c y` | 可以为负 | [[product-formula]]，定义 2 |
| \(\Theta_\xi\) | 扭转格在扭 \(\xi\) 处的映射；在目标空间上是 \(m\) 次 theta 提升的链，第 \(j\) 个提升用 \(\xi^j\) 扭 | `New.TwistedLattice.lift`；目标空间上是 `D.Θ ξ` | 每个 \(\Theta_\xi\) 是单射：这是 [[twist-for-each-prime]] 定理 3 的假设；对目标格，它陈述在 [[chain-norm-factorisation]]，本书不证明 | [[twist-for-each-prime]]，定义 1；[[main-inequality]] |
| \(Z(\xi)\) | 体积 \(\det(\Theta_\xi^*\Theta_\xi)\) | `New.TwistedLattice.volume`；目标空间上是 `D.chainDeterminant` | \(Z(\xi)\ne0\) | [[twist-for-each-prime]]，定义 2 (iii) |
| \(\delta\) | 一族向量的指标 \(\sum_\ell\delta_\ell\log\ell\) 的上界 | `New.TwistedLattice.IndexLe y δ` | 主不等式的证明中 \(\delta\le D\,I_0\) | [[twist-for-each-prime]]，定义 2；[[main-inequality]] |
| \(c\) | 协体积的上界：\(\Theta_1y\) 的 Gram 行列式在每个共轭处的对数 | `New.TwistedLattice.CovolumeLe y c` | 主不等式的证明中 \(c\le nB\) | [[twist-for-each-prime]]，定义 2；[[main-inequality]] |
| \(\xi_\iota\) | 定理 3 中在素位 \(\iota\) 处取的扭，在 \(\iota\) 的素数处允许 | `New.TwistedLattice.covolume_add_index_nonneg` 中的 `θ ι` | 定理 C 中取自一族正则的 \(m\) 重扭 | [[twist-for-each-prime]]，定理 3 |
| \(b_{\mathrm{short}}\) | 补全向量的范数平方之界 \(\lVert\Theta_1z_i\rVert_\sigma^2\le e^{b_{\mathrm{short}}}\) | 同上的 `b_short` | 定理 C 中为 \(2x_1^2b^2\) | [[twist-for-each-prime]]，定理 3 |
| \(b_{\mathrm{den}}\) | 一族数 \(\iota\mapsto\lvert\gamma(\xi_\iota)\rvert^{-2}\) 的高度之界 | 同上的 `b_denom` | 定理 C 中为 \(b\) | [[twist-for-each-prime]]，定理 3 |
| \(b_{\mathrm{vol}}\) | 一族数 \(\iota\mapsto Z(1)/Z(\xi_\iota)\) 的高度之界 | 同上的 `b_volume` | 定理 C 中为 \(D\,(b+fa\log^4b-h)\) | [[twist-for-each-prime]]，定理 3 |

### 主不等式及其证明

| 字母 | 含义 | Lean 名 | 大小 | 定义在 |
|---|---|---|---|---|
| \(\mathcal T\)，\(D\) | 目标空间：定酉群上自守形式构成的有限维空间；\(D\) 是它的维数 | `D.targetForms`，`D.targetDim` | \(D\ge1\) | [[main-inequality]] |
| \(\mathcal S\) | 源空间：定酉群上的代数模形式，整形式为 \(\mathcal S^{\mathrm{int}}\) | `D.ramifiedSourceForms`，`D.integralRamified` | — | [[main-inequality]] |
| \(\bar G\)，\(\mathfrak p_g\)，\(\Sigma\) | 有限群；经 \(g\in\bar G\) 平移的正规化 Poincaré 映射；定理 B 中的平移集合 | `D.chosenGL`，`D.normalizedPoincare g` | \(\#\Sigma\cdot\dim\mathcal S\le5D\log(1+2b^2)\) | [[main-inequality]]，定理 B |
| \(n\) | 主不等式的证明中所比较的那一族向量的个数 | `New.star_inequality` 证明中的 `n` | \((1-4/b^2)D\le n\le D\) | [[main-inequality]]，证明 |
| \(E_0\) | \(fa\log^4b\)，定理 A (a) 的误差 | 同上的 `loss` | — | [[main-inequality]]，证明 |
| \(B\) | \(h-m\,\mathrm{rem}+E_0\)：短形式的提升满足 \(\lVert\Theta_1y_i\rVert_\sigma^2\le e^{B}\) | 同上的 `logNormSq` | 协体积至多为 \(nB\) | [[main-inequality]]，证明 |
| \(I_0\) | \(10\log(1+2b^2)\,fa\log^3b\)，目标空间每一维的指标 | 同上的 `indexPerDim` | 指标至多为 \(D\,I_0\) | [[main-inequality]]，证明 |

## 例子

取最小的参数 \(q_0=18480\)，\(d=9239\)：\(9239\) 是素数，\(9240=q_0/2\)，并且 \(9239\equiv7\pmod8\)。整除 \(q_0\) 的素数 \(2,3,5,7,11\) 都在 \(K=\mathbb Q(\sqrt{-9239})\) 中分裂，\(13\) 与 \(17\) 也分裂；第一个惰性素数是 \(19\)，\(60\) 以下的惰性素数是 \(19,23,29,31,41,47,59\)。于是 \(\Lambda_K(n)=0\)（\(n<19\)），\(\Lambda_K(19)=2\log19\)，\(\Lambda_K(19^2)=0\)，\(\Lambda_K(9239)=\log9239\)。又
\[
\varphi(q_0)=\varphi(2^4)\varphi(3)\varphi(5)\varphi(7)\varphi(11)=8\cdot2\cdot4\cdot6\cdot10=3840,
\]
所以单侧界在整数处的常数是 \(64\varphi(q_0)+3=245763\)。由 \(C_0\ge q_0+2d+6=36964\) 与 (D1)，\(\log\log b\ge3.6\cdot10^{16}\)，\(x\ge(\log b)^{100}\ge\exp(3.6\cdot10^{18})\)：数据只对极大的 \(x\) 存在，论证是纯渐近的。

查表也能把主不等式变成单侧界的主项。由 \(m\,\mathrm{rem}\le fa\log^5b\)，除以 \(ma\,\#\Phi_b\)，再用 \(f=\varphi(q_0)\,\#\Phi_a\) 与 \(\#\Phi_a\le\#\Phi_b\log b\)：
\[
\frac{\mathrm{rem}}{a\,\#\Phi_b}\le\frac{f\log^5b}{m\,\#\Phi_b}=\frac{\varphi(q_0)\log^5b}{m}\cdot\frac{\#\Phi_a}{\#\Phi_b}\le\frac{\varphi(q_0)\log^6b}{m}.
\]
对上面的参数，右边是 \(3840\log^6b/m\)；用 \(m\ge\sqrt x\) 与 \(\log b\le2x^{\eta}\)，它至多是 \(3840\cdot64\,x^{-1/2+6\eta}=245760\,x^{-1/2+6\eta}\)，再加上 \(x_1\) 处可以忽略的项，就得到常数 \(245763\)：命题 3 给出主项，\(+3\) 来自定理的证明中对 \(x_1\) 处两项的估计（[[one-sided-bound]]，命题 3 与“定理的证明”一节）。

## 在本问题中的作用

第 11–25 章用这些字母，第 26–68 章陈述定理 A、B、C 的各步时沿用同样的记号。书中的写法与代码和主线文本有几处不同：

- 数据的小参数，本书记为 \(\eta\)，代码记为 `ε`；最终指数 \(\varepsilon\) 在代码中也是 `ε`，并且 \(\varepsilon=7\eta\)。
- 代码把单个的扭写成 `ϑ`，把一族扭 \(\iota\mapsto\xi_\iota\) 写成 `θ`；本书的 \(\theta\) 只指 \(m=x^{1/2+\theta}\) 中的指数。
- 代码中的 `D` 是一组数据；本书的 \(D\) 是目标空间的维数 `D.targetDim`。代码把 \(\chi_d\) 写成 `chiK`，主线文本把主量 \(h\) 写成 \(h_{\mathrm{main}}\)。

同一个字母在别处还有其他意思：\(T\) 在 [[twist-for-each-prime]] 的定义 1 中是扭的集合，在 [[product-formula]] 的定义 2 中是有限个素数的集合；\(N\) 在 [[endgame-reduction]] 与 [[choice-of-d]] 中是特征的模；\(\delta\) 在 [[choice-of-d]] 中由 \(\beta=\tfrac12+9\delta\) 给出；\(s\) 也是复变量；\(B\) 在 [[one-sided-bound]] 的定理 4 中是 \(\log\) 的幂次。

## 出处

- Lean：lsernau/grh-lean 提交 `72fead10` 的 `grh/src`。参数、数据与各量：`New/Reduction/Data/FieldsAndPlaces.lean`、`New/Reduction/Data/AdmissibleData.lean`、`New/Reduction/Data/Existence.lean`；素数余项：`New/Reduction/Zeros/PrimeError.lean`；素数和、主量与余项：`New/Reduction/PrimeSums.lean`；高度与扭转格：`New/Reduction/Lattices/Heights.lean`、`New/Reduction/Lattices/TwistedLattice.lean`；目标空间的扭转格：`New/Reduction/IntegralTargetForms.lean`、`New/Determinant/Chain/NormOfChain.lean`；主不等式：`New/Reduction/MainInequality.lean`（`New.star_inequality`，局部名 `loss`、`logNormSq`、`indexPerDim`）；定理 C：`New/Determinant/Twist/LongForms.lean`（`New.Data.integral_forms_long`，其中 \(b_{\mathrm{short}},b_{\mathrm{den}},b_{\mathrm{vol}}\) 的取值）。表中的 Lean 名与大小都已与这些声明对照。
- 代码的阅读指南 `GUIDE.md` 第 2 节（术语与字母）与第 3 节（大小）。
- Liu，*The Rhythm of Primes*，第 3 节（记号与约定）与附录 D（常数与指数）。
- 各量的大小及其证明见表中所链接的页面；\(\theta\) 的讨论（[[one-sided-bound]]，命题 5）是本书的分析，代码中没有对应的声明。
