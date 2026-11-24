## 陈述

Arakelov 几何度量整数环上的簇上线丛截面构成的格。这一页规定其中的对象，并陈述把这种格的大小与一个相交数相比较的定理。

定义。**算术簇**是正则的整概形 \(\mathcal X\)，在数域 \(K\) 的整数环 \(\mathcal O_K\) 上平坦且射影；记 \(n=\dim\mathcal X_K\)，于是 \(\dim\mathcal X=n+1\)。它的复点 \(\mathcal X(\mathbb C)\) 构成带反全纯对合的紧复流形。**Hermitian 线丛** \(\overline{\mathcal L}=(\mathcal L,\|\cdot\|)\) 是 \(\mathcal X\) 上的线丛，\(\mathcal L_{\mathbb C}\) 上带一个对对合不变的光滑 Hermite 度量（[[hermitian-vector-bundles]]）；若第一 Chern 形式 \(c_1(\overline{\mathcal L})\) 为正，称度量**为正**。

Gillet 与 Soulé 的**算术 Chow 群** \(\widehat{\mathrm{CH}}^p(\mathcal X)\) 由余维 \(p\) 的循环与 Green 流组成的对 \((Z,g_Z)\)（\(dd^cg_Z+\delta_Z\) 光滑）模有理等价构成；它们有相交积、拉回与推出，以及**算术次数** \(\widehat{\deg}\colon\widehat{\mathrm{CH}}^{n+1}(\mathcal X)\to\mathbb R\)，在闭点 \(P\) 上取值 \(\log\#k(P)\)。Hermitian 线丛有类 \(\widehat c_1(\overline{\mathcal L})=[(\operatorname{div}s,-\log\|s\|^2)]\)，\(s\) 是任意有理截面。\(\mathcal X\) 的**高度**是 \(h_{\overline{\mathcal L}}(\mathcal X)=\widehat{\deg}\,\widehat c_1(\overline{\mathcal L})^{n+1}\)，子簇的高度由限制定义；对一个点，它就是限制所得直线的 Arakelov 次数，即 Weil 高度。

对 \(r\) 维、\(\delta\) 次的子簇 \(Y\subset\mathbb P^N_K\)，**Chow 形式** \(F_Y\) 是 \(r+1\) 组、每组 \(N+1\) 个变量的不可约多项式，对每组的次数为 \(\delta\)，它为零当且仅当相应的 \(r+1\) 个超平面在 \(Y\) 上有公共点；它决定 \(Y\)，\(Y\) 的高度与 \(F_Y\) 的对数 Mahler 测度相差 \(\delta\) 的一个显式倍数。

截面 \(H^0(\mathcal X,\mathcal L^{\otimes N})\) 在一个实向量空间中构成格，带上确界范数 \(\|s\|_{\sup}=\sup_{\mathcal X(\mathbb C)}\|s\|\)。**算术体积**是
\[
\widehat{\operatorname{vol}}(\overline{\mathcal L})=\limsup_{N\to\infty}\frac{\log\#\{s\in H^0(\mathcal X,\mathcal L^{\otimes N}):\ \|s\|_{\sup}\le1\}}{N^{n+1}/(n+1)!}.
\]

定理（算术 Hilbert–Samuel；Gillet–Soulé、Bismut–Vasserot、Abbes–Bouche、Zhang）。若 \(\mathcal L\) 相对丰沛，\(\overline{\mathcal L}\) 的度量为正，则
\[
\widehat{\deg}\bigl(H^0(\mathcal X,\mathcal L^{\otimes N}),\|\cdot\|_{\sup}\bigr)=\frac{N^{n+1}}{(n+1)!}\,\widehat c_1(\overline{\mathcal L})^{n+1}+o(N^{n+1}),
\]
并且 \(\widehat{\operatorname{vol}}(\overline{\mathcal L})=\widehat c_1(\overline{\mathcal L})^{n+1}\)。对 nef 的 Hermitian 线丛，体积仍等于自交数（Moriwaki）；体积连续，并满足算术 Siu 不等式（Yuan）。

误差项 \(o(N^{n+1})\) 依赖于 \(\mathcal X\) 与 \(\overline{\mathcal L}\)：这个定理对幂次 \(N\) 是渐近的。

## 例子

\(\mathcal X=\mathbb P^1_{\mathbb Z}\)，\(\mathcal L=\mathcal O(1)\) 带 Fubini–Study 度量 \(\|s\|(z)=|s(z_0,z_1)|/(|z_0|^2+|z_1|^2)^{1/2}\)；这里 \(n=1\)，\(\widehat c_1(\overline{\mathcal O(1)})^2=\frac12\)。单项式 \(x^ay^{N-a}\) 是 \(H^0(\mathcal O(N))\) 的一组基，对 \(L^2\) 度量正交，并且 \(\|x^ay^{N-a}\|_{\sup}^2=a^a(N-a)^{N-a}/N^N\)。在相差 \(O(N\log N)\) 的意义下，\(\widehat{\deg}\) 是
\[
-\sum_{a=0}^N\log\|x^ay^{N-a}\|_{\sup}=\frac12\sum_{a=0}^N\bigl(N\log N-a\log a-(N-a)\log(N-a)\bigr)\approx\frac{N^2}4=\frac{N^2}{2!}\cdot\frac12 ,
\]
因为 \(\int_0^1-(t\log t+(1-t)\log(1-t))\,dt=\frac12\)。数值上，\(N=10,100,1000\) 时这个和是 \(24.56\)、\(2499.37\)、\(249999.18\)，对照 \(N^2/4=25\)、\(2500\)、\(250000\)。

## 在本问题中的作用

链的目标格与中间的格 \(M_j\) 都是酉 Shimura 簇（[[shimura-varieties]]）上自守线丛截面的格，它们的斜率是规范化的算术次数（[[arakelov-slope]]）。这个定理把这种次数与可以计算或估计的算术相交数联系起来。但路线需要的界要在 Shimura 簇塔的每一层都成立，常数与水平无关，而经典定理的误差依赖于簇，给不出这样的界。路线改用的是好的深覆盖上的有效不等式，代码用 Nesterenko–Philippon 式的 Chow 形式行列式论证来证明它，用到 Kawamata–Viehweg 消没（[[kawamata-viehweg-vanishing]]）、一条 Bertini 定理与一个 Bergman 界 {{status:code-review}}；它与平均体积斜率的下界一起给出协体积界（[[cusp-form-covolume-bound]]）。循环的高度出现在路线的文献输入之中（[[lit-arithmetic-hilbert-samuel]]）。

## 出处

- Arakelov 1974；Gillet–Soulé 1990（算术相交理论）、1992（算术 Riemann–Roch）；Bismut–Vasserot 1989；Soulé 1992（Arakelov 几何讲义）；Abbes–Bouche 1995（算术 Hilbert–Samuel 定理的初等证明）；Zhang 1995（正线丛，逐次极小）；Bost–Gillet–Soulé 1994（射影空间的高度与 Chow 形式）；Philippon 1991（高度与 Chow 形式）；Nesterenko 1977；Moriwaki 2009、Yuan 2008（算术体积）。
- paper-adriazola-route §4.6（一个好的深覆盖上的有效不等式及其 Chow 形式证明；对所有好的深覆盖的所有分支一致）。
- paper-jaswal-zenodo §4.6、§6（协体积输入中的带 Kleiman 判别法的算术 Hilbert–Samuel 与算术 big 性）。
- 数值：直接计算。
