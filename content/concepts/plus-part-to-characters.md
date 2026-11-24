## 陈述

### 宿主数据与 \(t\) 大

设 \(\psi\) 是本原 Dirichlet 特征，导子 \(M\)，阶 \(o\)。一组**宿主数据** \(h=(\psi,e,q,d)\) 由整数 \(e\ge2\) 与素数 \(q\equiv3\pmod8\)、\(d\equiv7\pmod{16}\) 组成，\(qd\) 与 \(M\) 互素。它的**水平**与子群是
\[
N_h=\operatorname{lcm}(2^{e+2},M)\,qd,\qquad H_h=\Bigl\{a\in(\mathbb Z/N_h)^\times:\ a\equiv\pm1\ (2^{e+2}),\ \psi(a)=1,\ \Bigl(\frac aq\Bigr)=\Bigl(\frac ad\Bigr)=1\Bigr\}.
\]
\(H_h\) 在 \(\mathbb Q(\zeta_{N_h})\) 中的不动域就是 \(\chi\) 域 \(E=E_{\psi,e,q,d}\)（[[sha-window-bound-v]]）：它是 CM 域，\(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/N_h)^\times/H_h\)，导子为 \(N_h\)，次数 \([E:\mathbb Q]=4c\,2^e\)，\(c\mid o\)。对整数 \(t\ge1\)，称宿主数据 **\(t\) 大**，如果 \(2t+1<\min(q,d)\)，并且 \(M\)、\(o\) 以及 [[case-split]] 中定义的三个辅助数 \(p_K,h^\ast,p_1\) 都小于 \(\min(q,d)\)。

### 特征层面的 Selmer 长度

设 \(\ell\) 是奇素数，\(\mathcal O\) 是 \(\mathbb Z_\ell\) 上有限的完备离散赋值环，\(e_{\mathcal O}\) 是它的绝对分歧指数（即 \(\mathcal O/\ell\mathcal O\) 的长度），\(\mathcal D=\operatorname{Frac}(\mathcal O)/\mathcal O\)。对有限阶连续特征 \(\eta\colon G_{\mathbb Q}\to\mathcal O^\times\) 与 \(i\ge1\)，令 \(\rho_{i,\eta}=\mathcal D(\eta^{-1}\chi_{\mathrm{cyc}}^{-i})\)，即 \(\sigma\) 以 \(\eta(\sigma)^{-1}\chi_{\mathrm{cyc}}(\sigma)^{-i}\) 作用的 \(\mathcal D\)（[[continuous-group-cohomology]]）。定义
\[
\mathrm{Sel}(i,\eta)=\bigl\{c\in H^1(G_{\mathbb Q},\rho_{i,\eta}):\ c|_{I_p}=0\ \text{对一切素数}\ p,\ c|_{G_{\mathbb Q_\ell}}=0\bigr\},\qquad V(i,\eta)=\frac{\operatorname{len}_{\mathcal O}\mathrm{Sel}(i,\eta)}{e_{\mathcal O}} .
\]
这是一个 Selmer 群（[[selmer-groups]]）：处处不分歧、在 \(\ell\) 处局部平凡的类。分母 \(e_{\mathcal O}\) 使 \(V(i,\eta)\) 与系数环的选取无关：换成更大的 \(\mathcal O'\) 时，长度与 \(e_{\mathcal O}\) 同乘 \(\mathcal O'/\mathcal O\) 的分歧指数。Dirichlet 特征 \(\eta\colon(\mathbb Z/N)^\times\to\mathcal O^\times\) 经模 \(N\) 的分圆特征看作 \(G_{\mathbb Q}\) 的特征。

### 命题

设 \(E\) 是 \(\mathbb Q(\zeta_N)\) 中子群 \(H\) 的不动域，并且是 CM 域；\(\ell\) 是奇素数，\(i\ge1\)，\(\mathcal O\) 含 \((\mathbb Z/N)^\times/H\) 的全部特征值。令
\[
X_i=\bigl\{\eta\colon(\mathbb Z/N)^\times\to\mathcal O^\times:\ H\subseteq\ker\eta,\ \eta(-1)=(-1)^i\bigr\}.
\]
记 \(h^+_\ell(E,i)\) 为 \(\text{Ш}^1_\ell(E,i)\) 加部的长度（[[sign-decomposition]]）。

(a) 若 \(\ell\nmid[E:\mathbb Q]\)，则 \(h^+_\ell(E,i)=\sum_{\eta\in X_i}V(i,\eta)\)。

(b) 一般地，\(h^+_\ell(E,i)\le\sum_{\eta\in X_i}\bigl(V(i,\eta)+\lambda\bigr)\)，其中损失项 \(\lambda=\lambda(\ell,N,[E:\mathbb Q],i)\) 是显式的整数，在 \([E:\mathbb Q]\le N\) 时不超过 \((Ni)^6\)。

对 \(t\) 大的宿主数据与 \(\ell\notin B_\psi\)（[[case-split]]），\(\ell\) 不整除 \([E:\mathbb Q]=4c\,2^e\)，因为 \(c\) 的奇素因子都整除 \(o\)，从而属于 \(B_\psi\)；所以 (a) 适用于 \(B_\psi\) 之外的全部奇素数，(b) 只在 \(B_\psi\) 的素数处使用。

## 证明

(a) 记 \(G=G_{\mathbb Q}\)，\(U=G_E\)，\(\Delta=G/U=\operatorname{Gal}(E/\mathbb Q)\)，\(W=\mathcal D(\chi_{\mathrm{cyc}}^{-i})=(\mathbb Q_\ell/\mathbb Z_\ell)(-i)\otimes\mathcal O\)。

第一步，系数扩张。\(\mathcal O\) 是自由 \(\mathbb Z_\ell\) 模，所以 \(\text{Ш}^1_\ell(E,i)\otimes\mathcal O\) 是 \(H^1(U,W)\) 中在 \(\ell\) 之外不分歧、在 \(\ell\) 上方各位处平凡的类构成的群，而 \(\operatorname{len}_{\mathcal O}(A\otimes\mathcal O)=e_{\mathcal O}\operatorname{len}_{\mathbb Z_\ell}A\)。在 \(\ell\) 上方局部平凡蕴含在那里不分歧，所以这些类处处不分歧。

第二步，按特征分解。\(\Delta\) 以共轭作用于 \(H^1(U,W)\)，保持上述局部条件。\(|\Delta|\) 在 \(\mathcal O\) 中可逆，幂等元 \(e_\eta=|\Delta|^{-1}\sum_\delta\eta(\delta)^{-1}\delta\) 给出 \(\text{Ш}^1_\ell(E,i)\otimes\mathcal O=\bigoplus_\eta\text{Ш}(\eta)\)，\(\text{Ш}(\eta)\) 是 \(\Delta\) 经 \(\eta\) 作用的部分。复共轭是 \(\sigma_{-1}\)，在 \(\text{Ш}(\eta)\) 上作用为 \(\eta(-1)\)，所以加部（特征值 \((-1)^i\)）张量 \(\mathcal O\) 是 \(\bigoplus_{\eta\in X_i}\text{Ш}(\eta)\)。

第三步，膨胀–限制（[[continuous-group-cohomology]]）。作为 \(U\) 模，\(\rho_{i,\eta}=W\)；\(\Delta\) 在 \(H^1(U,\rho_{i,\eta})\) 上的作用是 \(W\) 上的作用乘以 \(\eta^{-1}\)，所以 \(H^1(U,\rho_{i,\eta})^\Delta=H^1(U,W)(\eta)\)。限制映射 \(H^1(G,\rho_{i,\eta})\to H^1(U,\rho_{i,\eta})^\Delta\) 的核与余核落在 \(H^1(\Delta,\rho_{i,\eta}^U)\) 与 \(H^2(\Delta,\rho_{i,\eta}^U)\) 中，它们被 \(|\Delta|\) 零化，又是 \(\ell\) 准素的，所以为零。限制是同构。

第四步，局部条件。设 \(v\) 是 \(E\) 在 \(p\) 上方的位。\(I_v=I_p\cap U\) 在 \(I_p\) 中正规，指标整除 \(|\Delta|\)，与 \(\ell\) 互素；同样的膨胀–限制论证说明 \(c|_{I_p}=0\) 当且仅当 \(c|_{I_v}=0\)。对 \(v\mid\ell\)，\(G_{E_v}\) 在 \(G_{\mathbb Q_\ell}\) 中的指标也与 \(\ell\) 互素，限制再余限制是乘以这个指标，所以 \(c|_{G_{\mathbb Q_\ell}}=0\) 当且仅当 \(c|_{G_{E_v}}=0\)。不同的分解群彼此共轭，结论与选取无关。于是限制把 \(\mathrm{Sel}(i,\eta)\) 同构地映到 \(\text{Ш}(\eta)\) 上。取长度并除以 \(e_{\mathcal O}\) 即得 (a)。∎

代码证明的是 (a) 中的不等号“\(\le\)”，路线只用这个方向。代码中的长度还要求类在 \(N\) 的素因子处局部平凡；当 \(\ell\nmid[E:\mathbb Q]\) 时两者相同，理由如下。设 \(p\ne\ell\)。若 \(\eta\) 在 \(p\) 处分歧，\(\eta|_{I_p}\) 的阶整除 \([E:\mathbb Q]\)，与 \(\ell\) 互素，所以 \(\rho_{i,\eta}^{I_p}=0\)，不分歧类自动局部平凡；若 \(\eta\) 在 \(p\) 处不分歧，Frobenius 在 \(\rho_{i,\eta}\) 上乘以 \(u=\eta(p)^{-1}p^{-i}\neq1\)，而 \(\mathcal D\) 可除，\((u-1)\mathcal D=\mathcal D\)，所以不分歧类的群 \(\rho_{i,\eta}/(u-1)\rho_{i,\eta}\) 为零。

(b) 没有可读的书面证明。损失来自两处：\(\ell\mid|\Delta|\) 时第三、四步中 \(\Delta\) 与惯性商的上同调不再为零，其长度由 \(v_\ell([E:\mathbb Q])\) 与局部 \(H^0\) 的长度控制；以及 \(N\) 的素因子处的局部条件。代码给出 \(\lambda=([E:\mathbb Q]+[E:\mathbb Q]^2)\nu+\omega(N)\bigl([E:\mathbb Q]+1\bigr)v_\ell([E:\mathbb Q])\)，其中 \(\nu\le2Ni\) 界住局部 \(H^0\) 的长度，\(\omega(N)\) 是 \(N\) 的素因子个数；由此 \(\lambda\le(Ni)^6\) 是初等的估计。

## 例子

最小的 CM 域 \(E=\mathbb Q(\sqrt{-1})\)：\(N=4\)，\(H=\{1\}\)，特征是 \(1\) 与 \(\chi_4\)，\(\chi_4(-1)=-1\)。对奇素数 \(\ell\)，\(i\) 为偶数时 \(X_i=\{1\}\)，命题给出 \(h^+_\ell(\mathbb Q(\sqrt{-1}),i)=V(i,1)\)，即 \(\mathbb Q\) 上 \(\text{Ш}^1_\ell(\mathbb Q,i)\) 的长度；由 [[tate-shafarevich-groups]] 的命题，对 \((\ell-1)\nmid i\) 它非零当且仅当 \(\mathbb Q(\zeta_\ell)\) 类群的 \(\omega^{-i}\) 分量非零，所以这些加部恰是 Vandiver 猜想所说的群（[[vandiver-conjecture]]）。\(i\) 为奇数时 \(X_i=\{\chi_4\}\)，加部是 \(V(i,\chi_4)\)。

\(\chi\) 域上的规模。对 \(\psi=1\)，\([E:\mathbb Q]=4\cdot2^e\)，每个 \((\ell,i)\) 有 \(|X_i|=2^{e+1}\) 个特征 Selmer 群；窗口上 \(2^e\approx x^{2+8\varepsilon}\)，所以加部之和化为约 \(2x^{2+8\varepsilon}\cdot x^{401}\) 个 \(\mathbb Q\) 上的 Selmer 长度的加权和。

## 在本问题中的作用

这是加部界 (P) 的第一步（[[plus-part-bound-p]]）：数域 \(E\) 上的加部化为 \(\mathbb Q\) 上带扭系数的 Selmer 长度，之后按 \((\ell,i,\eta)\) 分情形计数（[[case-split]]），而 Galois 表示的论证都在 \(\mathbb Q\) 或虚二次域上进行。外和对 \(B_\psi\) 之外的素数用 (a)，内和对 \(B_\psi\) 的素数用 (b)（[[pointwise-plus-bound]]）。与 [[sign-decomposition]] 的命题 4 合起来，它是类群的加部、减部分解在 Tate 扭上的版本（[[cyclotomic-class-groups-plus-minus]]）。

## 出处

- Washington 1997（特征分解与幂等元）；Neukirch–Schmidt–Wingberg 2008（膨胀–限制，系数扩张）。
- paper-jaswal-zenodo §5.2（“The plus part”：按特征约化，\(\ell\nmid[(\mathbb Z/N)^\times:H]\) 时的不等式与一般情形加损失项；使用的素数范围）。
- paper-rubinstein-zeta §III.9.3（加部在代码中的不等式 (III.259)），§III.9.5（\(\mathbb Q(\sqrt{-1})\) 的情形）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`HeightAndVanishing/RedPrime.lean`（`UpperTheory.V.HV.redPrime`）；`HeightAndVanishing/RedAll.lean`（`UpperTheory.V.HV.redAll`）；`HeightAndVanishing/LayerLe.lean`（`lossAll`）；`HeightAndVanishing/LossLe.lean`（`lossLe`：\(\lambda\le(Ni)^6\)，\(\nu\le2Ni\)）；`HeightAndVanishing/DirichletPrimeToLPartMulLPowerPart.lean`（`Host`、`Host.N`、`Host.H`、`Host.Big`、`Host.X`、`Vlen`、`Vn`）；`CharacterLevelBounds/ShaFamMono.lean`（`Chr.rho`、`Chr.V`、`Chr.V'`、`Chr.evenSet`）；`CharacterLevelBounds/VLe.lean`（`Chr.vLe`：\(\ell\nmid n\) 时 \(V=V'\)）；`CharacterLevelBounds/EigV.lean`（`Chr.eigV`）；`CharacterLevelBounds/PartModel.lean`（`Chr.partModel`）。
