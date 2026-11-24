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

在这条路线中，格数据为每个词 \(u\) 存放一个配对 \(B_u\)，它把词格 \(N_u\) 与链顶端的形式格 \(R\) 配起来（[[seven-inequalities]]）。代码中的 Bessel 恒等式说：存在等距 \(V\)、\(U_u\) 与非零常数 \(a_u\)，使 \(B_u(\varphi,F)=a_u\langle s(VF),P_u(U_u\varphi)\rangle\)，右边是与一个 Poincaré 级数 \(P_u\) 的内积，\(s\) 是共轭线性等距；它由一条在代码中是定理、证明未读的 theta 积分恒等式推出（[[bessel-identity]]）{{status:code-review}}。代码把这个内积称为 Bessel 泛函；它与上面定义的 Bessel 周期的联系来自沿链的 seesaw 恒等式，即迭代提升的周期等于链顶端下降形式的 Bessel 周期（[[seesaw-along-chain]]、[[seesaw-bessel-idea]]），这些展开在最终定理的依赖闭包中，经由记录一侧行的构造进入；代码中的 Bessel 恒等式则另由 theta 积分恒等式得到。\(P_u\) 是不定号酉群 \(U(p,q)\) 上由实离散序列构造的 Poincaré 级数，所以这个 Bessel 泛函是与不定号群上一个尖形式的 Petersson 内积，是非紧商上的积分（[[frame-theorem]]）。只有定号塔中各群上的周期才是有限和，没有解析的收敛问题。研究这类周期的一般工具是相对迹公式（[[pretrace-formula]]）。

## 出处

- Gan–Gross–Prasad 2012（Bessel 子群、Bessel 周期、局部与整体猜想）；Aizenbud–Gourevitch–Rallis–Schiffmann 2010（\(p\) 进重数一）；Sun–Zhu 2012（阿基米德重数一）；Ichino–Ikeda 2010、Harris 2014（精细形式）；Beuzart-Plessis–Liu–Zhang–Zhu 2021、Beuzart-Plessis–Chaudouard–Zydor 2022（酉群余维 \(1\) 的整体猜想）；Waldspurger 1985（环面周期）。
- alpoge-remark 第 4 页时间线第 7、12 条（把路线中的周期称为 GGP 周期，取值 \(0,1\) 对应交错的权；迭代提升的周期是 Bessel 周期）。
- paper-adriazola-route §4.6（不定号群上的 Poincaré 级数）、§4.7（定号群上的周期是有限和，分支的重数一）；paper-jaswal-zenodo §4.3（列周期的形式与 Bessel 恒等式）。
- alpoge-lean-archive：`src/Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`BesselId`）；`src/Formalism/LocalRingCardinality/RhoDetPrimeEqMuTildeMulChiPow.lean`（`besS`，与 Poincaré 级数的内积）。
