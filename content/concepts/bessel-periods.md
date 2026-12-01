## 定义

设 \(E/F\) 是二次扩张，\(V\) 是 \(E\) 上的 Hermite 空间，\(W\subset V\) 是非退化子空间，且正交补 \(W^\perp\) 的维数是奇数 \(2r+1\)、Witt 指数为 \(r\)。取 \(W^\perp\) 中的极大迷向旗，令 \(N\) 是 \(U(V)\) 中稳定这个旗、并在 \(W\) 上平凡的抛物子群的幂幺根，\(\nu\) 是 \(N\) 的一个一般位置的特征，它在 \(U(W)\) 的共轭作用下不变。\(H=U(W)\ltimes N\) 称为 **Bessel 子群**。

设 \(\varphi\) 是 \(U(V)\) 上的尖形式，\(\varphi'\) 是 \(U(W)\) 上的尖形式（[[automorphic-forms-adelic]]）。**Bessel 周期**（Bessel period）是
\[
\mathcal P(\varphi,\varphi')=\int_{[U(W)]}\int_{[N]}\varphi(nh)\,\overline{\varphi'(h)}\,\nu(n)^{-1}\,dn\,dh .
\]
余维为 \(1\)（\(r=0\)）时 \(N\) 是平凡的，\(\mathcal P(\varphi,\varphi')=\int_{[U(W)]}\varphi(h)\overline{\varphi'(h)}\,dh\) 是 \(U(n)\subset U(n+1)\) 的 **Gan–Gross–Prasad 周期**，即 \(\varphi\) 限制到小群上与 \(\varphi'\) 的 Petersson 内积。若 \(U(W)\) 是全定号的，\([U(W)]\) 模去一个开紧子群是有限个紧群商的并，积分就是按稳定子阶的倒数加权的有限和。

定理（局部重数一）。对每个位 \(v\) 与不可约光滑表示 \(\pi_v\)、\(\pi'_v\)，\(\dim\operatorname{Hom}_{H(F_v)}\bigl(\pi_v\otimes\overline{\pi'_v}\otimes\nu_v^{-1},\mathbb C\bigr)\le1\)。

所以在 \(\pi\otimes\overline{\pi'}\) 上，整体周期 \(\mathcal P\) 是各位唯一的局部泛函之积的一个倍数；这是经典上这类周期只能确定到一个标量的原因。在无穷位处若两个群都紧，这就是 \(U(n+1)\) 到 \(U(n)\) 的无重数分支律（[[weyl-character-branching]]）。

Gan–Gross–Prasad 猜想有两种形式。按 Vogan 包的形式：局部上，对 \(U(n+1)\times U(n)\) 的一对一般的 \(L\) 参数，在所有相关的纯内形式 \((V,W)\) 上的 Vogan 包中，恰有一对表示使上面的局部 Hom 空间非零；整体上，对缓增的尖自守表示，存在一对相关的内形式与包中的成员使 \(\mathcal P\) 不恒为零，当且仅当中心值 \(L(\tfrac12,\pi_E\times\pi'_E)\ne0\)，其中 \(\pi_E,\pi'_E\) 是到 \(\mathrm{GL}\) 的基变换。逐点的精细形式（Ichino–Ikeda 型）是：对可分解的 \(\varphi,\varphi'\)，
\[
\frac{|\mathcal P(\varphi,\varphi')|^2}{\langle\varphi,\varphi\rangle\langle\varphi',\varphi'\rangle}=C\cdot\frac{L(\tfrac12,\pi_E\times\pi'_E)}{L(1,\pi,\mathrm{Ad})\,L(1,\pi',\mathrm{Ad})}\prod_v\alpha_v(\varphi_v,\varphi'_v),
\]
\(C\) 是显式常数，\(\alpha_v\) 是规范化的矩阵系数积分，几乎处处为 \(1\)。对酉群的余维 \(1\) 情形，整体猜想与精细形式都已被证明。

## 例子

紧群的情形。\(U(1)\subset U(2)\) 作为 \(\operatorname{diag}(z,1)\)，\(\pi_{(a,0)}=\operatorname{Sym}^a\mathbb C^2\) 是 \(x_1,x_2\) 的 \(a\) 次齐次多项式。单项式 \(x_1^jx_2^{a-j}\) 上 \(U(1)\) 按 \(z^j\) 作用，所以
\[
\pi_{(a,0)}\big|_{U(1)}=\bigoplus_{j=0}^{a}\pi_{(j)},
\]
\(j\) 恰好遍历满足 \(a\ge j\ge0\) 的交错条件，每个出现一次。对每个 \(j\)，\(U(1)\) 不变的配对 \(\pi_{(a,0)}\otimes\overline{\pi_{(j)}}\to\mathbb C\) 只有一个（相差常数），就是取 \(x_1^jx_2^{a-j}\) 的系数；对 \(j>a\) 没有非零的配对。这就是“周期取值 \(0\) 或 \(1\)（维数）对应交错的权”。

经典原型。\(\mathrm{SO}(2)\subset\mathrm{SO}(3)\) 的情形是 Waldspurger 公式：对定四元数代数上的形式 \(\varphi\) 与虚二次环面上的特征 \(\chi\)，环面周期 \(\mathcal P_K(\varphi,\chi)\) 满足 \(|\mathcal P_K(\varphi,\chi)|^2/\langle\varphi,\varphi\rangle=C\cdot L(\tfrac12,\pi_K\otimes\chi)/L(1,\pi,\mathrm{Ad})\cdot\prod_v\alpha_v\)，同样以伴随 \(L\) 值规范化。

## 在本问题中的作用

对定号的群，局部 Hom 空间的维数只取 \(0\) 或 \(1\)，取 \(1\) 恰好当权交错，如上例所示。

主线不用重数一与 Gan–Gross–Prasad 猜想，用的是 Bessel 子群与 Bessel 周期本身。空间 \(Y_0\) 是定号空间 \(X_0\) 加上 \(\varrho\) 个双曲平面与一条范数为 \(-N\) 的直线，所以 \(X_0^\perp\) 的维数 \(2\varrho+1\) 是奇数、Witt 指数为 \(\varrho\)：这正是上面定义中 \(V=Y_0\)、\(W=X_0\) 的情形。Bessel 子群是 \(R_0=U\rtimes\mathrm U(X_0)\)，\(U\) 带一般位置的特征 \(\psi_U\)（[[spaces-x-y-w-v]]）。对源形式 \(\varphi\)（\(\mathrm U(X_0)\) 上的代数模形式）与它的值上的线性型 \(t\)，令 \(\mathcal W_\varphi(uh)=\psi_U(u)\,t\bigl(\rho(h_\infty^{-1})\varphi(h_{\mathrm f})\bigr)\)；\(Y_0\) 上形式 \(y\) 的 Bessel 周期 \(\int_{[R_0]}\mathcal W_\varphi(r)\overline{y(rg)}\,dr\) 在紧的商 \([R_0]\) 上收敛，Poincaré 映射 \(\mathcal P\) 由 \(\langle y,\mathcal P\varphi\rangle=\) 这个周期定义（[[source-forms]]、[[poincare-map]]）。定理 B 把 \(\mathcal P\varphi\) 写成实位处 Bessel 函数的 Poincaré 级数，再把这些级数的 Petersson 内积沿 \(R_0\) 的双陪集展开（[[bessel-systems]]、[[unfolding-second-moment]]）。在定理 A 一侧，seesaw 恒等式逐步展开 Bessel 周期：一次 theta 提升把一个分次空间上的 Bessel 周期变成串短一节的空间上的周期（[[unfolding-stages]]、[[periods-unfolding]]）。

## 出处

- Gan–Gross–Prasad 2012（Bessel 子群、Bessel 周期、局部与整体猜想）；Aizenbud–Gourevitch–Rallis–Schiffmann 2010（\(p\) 进重数一）；Sun–Zhu 2012（阿基米德重数一）；Ichino–Ikeda 2010、Harris 2014（精细形式）；Beuzart-Plessis–Liu–Zhang–Zhu 2021、Beuzart-Plessis–Chaudouard–Zydor 2022（酉群余维 \(1\) 的整体猜想）；Waldspurger 1985（环面周期）；Gan–Ichino 2016（theta 提升下的 Bessel 周期）。
- Lean（提交 `72fead10`）：`Lib/DiscreteSeries/Bruhat/FloorGroups.lean` 与 `Lib/General/Groups/BesselGroups.lean`（Bessel 子群）；`New/UpperBound/Objects/PoincareMap.lean`（`New.Data.besselPeriod`、`New.Data.poincareAt`、`New.Data.inner_poincareAt`）；`New/Spanning/Unfolding/PoincareSeries.lean`（`New.Filling.Fits.poincareSeries`、`New.Filling.Fits.petersson_poincare`）；`Lib/Weil/Periods/Unfolding.lean`（`New.Grading.integral_besselGroup_unfold`：一次展开）。
- Liu，*The Rhythm of Primes*，§16.5，定义 16.10 与命题 16.11，第 97 页；附录 B.14，第 470 页；附录 B.15，命题 B.27，第 471 页。
