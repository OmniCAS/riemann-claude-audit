## 定义

设 \(\chi\) 是模 \(N\) 的 [[dirichlet-character|Dirichlet 特征]]，记 \(e(x)=e^{2\pi ix}\)。\(\chi\) 的 **Gauss 和**（Gauss sum）是
\[
\tau(\chi)=\sum_{a\bmod N}\chi(a)\,e\!\left(\frac aN\right);
\]
更一般地，对整数 \(b\) 令 \(\tau(\chi,b)=\sum_{a\bmod N}\chi(a)\,e(ab/N)\)。它把乘性特征 \(\chi\) 与加性特征 \(a\mapsto e(ab/N)\) 配对。

若 \(\gcd(b,N)=1\)，代换 \(a\mapsto ab^{-1}\) 给出 \(\tau(\chi,b)=\bar\chi(b)\,\tau(\chi)\)。若 \(\chi\) 是[[primitive-character-conductor|本原]]的，这个等式对一切 \(b\) 成立：设 \(\gcd(b,N)>1\)，令 \(d=N/\gcd(b,N)<N\)；\(\chi\) 不经过模 \(d\)，所以有与 \(N\) 互素的 \(c\equiv1\pmod d\) 使 \(\chi(c)\neq1\)。这时 \(e(acb/N)=e(ab/N)\)，代换 \(a\mapsto ac\) 给出 \(\tau(\chi,b)=\chi(c)\tau(\chi,b)\)，所以 \(\tau(\chi,b)=0=\bar\chi(b)\tau(\chi)\)。

用 Fourier 变换的语言说：对模 \(N\) 的函数 \(g\)，取 \(\hat g(b)=\sum_{a\bmod N}g(a)e(ab/N)\)（指数取正号，不归一化），反演公式是 \(g(a)=N^{-1}\sum_{b\bmod N}\hat g(b)e(-ab/N)\)。上面的结论是：本原特征的变换是它的共轭的倍数，
\[
\hat\chi=\tau(\chi)\,\bar\chi .
\]
把它用于 \(\bar\chi\)，得到 \(\chi\) 按加性特征的展开 \(\chi(n)\,\tau(\bar\chi)=\sum_{a\bmod N}\bar\chi(a)e(an/N)\)，这是函数方程证明中要用的形式（[[functional-equation-dirichlet]]）。

本原的 \(\chi\) 满足 \(|\tau(\chi)|=\sqrt N\)。证明：一方面 \(\sum_{b\bmod N}|\tau(\chi,b)|^2=\varphi(N)|\tau(\chi)|^2\)，因为 \(\gcd(b,N)>1\) 的项为零；另一方面展开平方，对 \(b\) 求和时只有 \(a=a'\) 的项留下，所以左边等于 \(N\sum_a|\chi(a)|^2=N\varphi(N)\)。又由 \(\overline{e(a/N)}=e(-a/N)\) 得 \(\overline{\tau(\chi)}=\chi(-1)\tau(\bar\chi)\)，所以本原时 \(\tau(\chi)\tau(\bar\chi)=\chi(-1)N\)。

对奇偶指标为 \(\mathfrak a\)（[[character-parity]]）的本原特征，
\[
\varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N}
\]
称为 \(\chi\) 的**根数**（root number），它的模为 \(1\)，是函数方程中的常数。

非本原的情形：若 \(\chi\) 由模 \(N^*\) 的本原特征 \(\chi^*\) 诱导，则 \(\tau(\chi)=\mu(N/N^*)\,\chi^*(N/N^*)\,\tau(\chi^*)\)。所以非本原特征的 Gauss 和可以为零，绝对值也可以不是 \(\sqrt N\)。

二次的情形由 Gauss 完全确定。对奇素数 \(p\)，令 \(p^*=(-1/p)\,p\)，则 \(\tau\bigl((\cdot/p)\bigr)^2=p^*\)，并且 \(p\equiv1\pmod4\) 时 \(\tau\bigl((\cdot/p)\bigr)=\sqrt p\)，\(p\equiv3\pmod4\) 时 \(\tau\bigl((\cdot/p)\bigr)=i\sqrt p\)。更一般地，对每个基本判别式 \(D\)（[[quadratic-character-field]]），\(D>0\) 时 \(\tau(\chi_D)=\sqrt D\)，\(D<0\) 时 \(\tau(\chi_D)=i\sqrt{|D|}\)；也就是说，每个实本原特征的根数都是 \(1\)。

## 直观理解

\(|\tau(\chi)|=\sqrt N\) 说 \(\varphi(N)\) 个模为 \(1\) 的复数相加，结果恰好是平方根大小：相消既不完全，也没有偏向。这是“特征和的平方根相消”最简单、并且完全精确的实例。在有限域上，同样的现象推广为 Weil 对特征和的界，它来自有限域上曲线的黎曼猜想（[[weil-bound-character-sums]]）。

二次 Gauss 和给出 \(\sqrt{p^*}\in\mathbb Q(\zeta_p)\)。再加上 \(\sqrt{-1}=\zeta_4\)、\(\sqrt2=\zeta_8+\zeta_8^{-1}\)、\(\sqrt{-2}=\zeta_8+\zeta_8^3\)，并注意到每个基本判别式都是 \(-4\)、\(\pm8\) 与诸 \(p^*\) 中若干个的乘积，就得到 \(\mathbb Q(\sqrt D)\subset\mathbb Q(\zeta_{|D|})\)：每个二次域都含在一个分圆域里（[[cyclotomic-fields]]）。

## 例子

模 \(5\)（\(\zeta=e^{2\pi i/5}\)，特征表见 [[dirichlet-character]]）。对 \(\chi_2=(\cdot/5)\)，
\[
\tau(\chi_2)=\zeta-\zeta^2-\zeta^3+\zeta^4=2\cos72^\circ-2\cos144^\circ=0.618034+1.618034=\sqrt5 .
\]
它是偶特征，\(\varepsilon(\chi_2)=1\)，与 \(5\equiv1\pmod4\) 的结论一致。对奇特征 \(\chi_1\)（\(\chi_1(2)=i\)），
\[
\tau(\chi_1)=(\zeta-\zeta^4)+i(\zeta^2-\zeta^3)=2i\sin72^\circ-2\sin144^\circ\approx-1.175571+1.902113\,i,
\]
\(|\tau(\chi_1)|^2=1.381966+3.618034=5\)。根数 \(\varepsilon(\chi_1)=\tau(\chi_1)/(i\sqrt5)\approx0.850651+0.525731\,i\)，辐角约 \(31.72^\circ\)，不是 \(\pm1\)。

模 \(3\)：\(\tau(\chi_{-3})=e^{2\pi i/3}-e^{4\pi i/3}=i\sqrt3\)，奇特征，\(\varepsilon=1\)。模 \(4\)：\(\tau(\chi_{-4})=i-(-i)=2i\)，\(\varepsilon=1\)。模 \(12\) 的本原实特征（判别式 \(12\)）：直接求和得 \(\tau=2\sqrt3=\sqrt{12}\)。

模 \(7\) 的二次 Gauss 和。模 \(7\) 的平方是 \(1,2,4\)，非平方是 \(3,5,6\)，即 \(-4,-2,-1\)；又 \(\zeta_7^a-\zeta_7^{-a}=2i\sin\tfrac{2\pi a}7\)，所以
\[
\tau\bigl((\cdot/7)\bigr)=2i\Bigl(\sin\tfrac{2\pi}7+\sin\tfrac{4\pi}7-\sin\tfrac{\pi}7\Bigr)=2i\,(0.781831+0.974928-0.433884)=2.645751\,i=i\sqrt7 ,
\]
与 \(7\equiv3\pmod4\) 的结论一致；于是 \(\sqrt{-7}\in\mathbb Q(\zeta_7)\)。

非本原的情形。模 \(25\) 的特征 \(\chi\) 由 \((\cdot/5)\) 诱导。写 \(a=b+5k\)（\(b=1,\dots,4\)，\(k=0,\dots,4\)），则 \(\chi(a)=(b/5)\)，
\[
\tau(\chi)=\sum_{b=1}^4\Bigl(\frac b5\Bigr)e\!\left(\frac b{25}\right)\sum_{k=0}^4e\!\left(\frac k5\right)=0 ,
\]
与公式一致，因为 \(\chi^*(25/5)=(5/5)=0\)。模 \(5\) 的主特征：\(\tau(\mathbf 1_5)=\zeta+\zeta^2+\zeta^3+\zeta^4=-1=\mu(5)\)。

对模不超过 \(30\) 的全部本原特征，\(|\tau(\chi)|^2=N\) 的数值核对见[计算一栏](#/computations?at=functional-equations)。

## 在本问题中的作用

主线用到本页的四件事。本原特征的 \(|\tau(\chi)|=\sqrt N\) 是 [[polya-vinogradov|Pólya–Vinogradov 不等式]]的输入，而这是[[choice-of-d]]中唯一的特征和估计；通过 \(\hat\chi=\tau(\chi)\bar\chi\)，它也是 theta 级数变换公式的输入，后者在同一个证明中给出各扭的完全 \(L\) 函数在 \(\operatorname{Re}s=\tfrac12\) 上的界（[[dirichlet-theta-series]]）；那里只需要模长，不需要根数。带根数 \(\varepsilon(\chi)\) 的函数方程只用于从半平面过渡到临界线，那里对 \(\varepsilon(\chi)\) 除了有限之外一无所求（[[endgame-reduction]]）。对素数 \(d\equiv3\pmod4\)，二次 Gauss 和给出 \(\sqrt{-d}=\sum_{a\bmod d}\chi_d(a)\zeta_d^a\)，所以 \(K=\mathbb Q(\sqrt{-d})\subset\mathbb Q(\zeta_d)\)；因此域 \(E=K(\zeta_{q_1})\) 嵌入 \(\mathbb Q(\zeta_{q_1d})\)，在 \(\mathbb Q\) 上是交换的，并且 \(q_1\) 阶分圆多项式在 \(K\) 上不可约（[[sizes-of-data]] 的命题 6）。最后，\(\mathbb F_p\) 上的 Gauss 和出现在定理 C 的同余部分。商 \(g(\chi)^c/g(\chi^c)\) 是 \(p\) 单位，即在不在 \(p\) 之上的每个位处都是单位；它们的 Galois 作用是已知的，Stickelberger 定理给出它们在 \(p\) 之上一个位处的阶。由它们构造 Gauss 和的 Euler 系（[[euler-systems]]），它用一个显式整数对每个素数 \(\ell\) 界住一个奇余循环模的长度，余循环取值在 Tate 扭 \(\mathcal O/\ell^n(-e)\) 中，\(\mathcal O\) 是 \(\mathbb Q_\ell\) 的一个有限扩张的整数环。这个模是一个 CM 域以这些为系数的 Tate–Shafarevich 群 \(\text{Ш}^1\) 的奇部分的模型，两者之间的比较没有证明（[[odd-class-bound]]）。

## 常见误区

\(|\tau(\chi)|=\sqrt N\) 只对本原特征成立，见上面模 \(25\) 与主特征的例子。根数一般不是 \(\pm1\)：实本原特征的根数是 \(1\)，这是 Gauss 关于二次 Gauss 和符号的定理，并不平凡；复特征的根数是一般的模为 \(1\) 的复数。除二次情形外，\(\tau(\chi)\) 的辐角一般没有闭形式，例如三次 Gauss 和的辐角如何分布，至今只部分解决。

## 出处

- Davenport 2000：Gauss 和，本原特征的 \(|\tau(\chi)|=\sqrt N\)，二次 Gauss 和的符号。
- Montgomery–Vaughan 2007：非本原特征的 Gauss 和公式。
- Ireland–Rosen 1990：二次 Gauss 和与二次域在分圆域中的嵌入。
- Washington 1997：Gauss 和与分圆域。
- Lean，commit `72fead10`：`Lib/Analytic/PolyaVinogradov.lean` 中的 `New.norm_gaussSum_of_isPrimitive`；`Lib/Analytic/DirichletTheta.lean` 中的 `New.norm_thetaSeries_inv`；`Lib/General/NumberTheory/ImaginaryQuadraticField.lean` 中的 `New.QuadField.embOfPrimitiveRoot`，用于 `New/Reduction/Data/FieldsAndPlaces.lean` 的 `New.Parameters.irreducible_cyclotomic` 与 `New.Parameters.toCycloField`；`Lib/Cyclotomic/Stickelberger.lean`（Stickelberger 分解的弱形式：在 \(p\) 之上一个位处的阶，`New.OddPart.stickelberger`；商构成的族，`New.OddPart.exists_isJacobiFamily`），用于 `Lib/Cyclotomic/OddSha.lean`，其中的 `New.exists_length_shaOdd_le` 界住奇余循环模 `New.Selmer.shaOdd` 的长度；该文件头说明没有证明它与 \(\text{Ш}^1\) 的比较。
