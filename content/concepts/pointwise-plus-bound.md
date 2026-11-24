## 陈述

记号同 [[plus-part-to-characters]] 与 [[case-split]]。\(E\) 是宿主数据 \(h\) 的 \(\chi\) 域，\(T=N_ht\)。

### 计数陈述

对情形 \(\mathrm X\in\{\mathrm Z,\mathrm{II},\mathrm{III},\mathrm V\}\)，计数 \((\mathrm{CX})\) 说：对每个本原 \(\psi\) 有常数 \(C\)，使得对 \(t\) 大的宿主数据、奇素数 \(\ell\)、\(0<i<t\) 与情形 \(\mathrm{X}\) 中的 \((\ell,i,\eta)\)，\(V(i,\eta)\) 有限且 \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^C\)。情形 \(\mathrm{V}\) 分成两支：\((\mathrm{CV})\) 处理 \(R_1(\ell,\eta)\le2^{c_2(\eta)}\) 的特征，\((\mathrm C'\mathrm V)\) 处理其余的特征；这里 \(c_2(\eta)\) 是 \(\eta\) 的 \(2\) 分量的导子中 \(2\) 的指数，\(R_1(\ell,\eta)=16\,o\,(\ell M)^2\,4^{n_0}\)，\(n_0=v_2(\ell^f-1)\)，\(f\) 是 \(\ell\) 模 \(\operatorname{lcm}(4,\operatorname{ord}\theta')\) 的阶，\(\theta'\) 是 \(\theta_\ell\) 去掉 \(2\) 分量后的特征。计数 (CI) 是对一组素数求和的形式，见 [[one-character-congruence-oc]]。

层界。对 \(\ell\in B_\psi\)、\(j\ge0\)、\(t\ge1\)、\(B\ge0\)，\(\mathrm{LB}_\psi(\ell,j,t,B)\) 指：对每个同构于 \(\mathbb Q(\zeta_{\ell M})\) 的数域 \(L_0\) 及其上每个次数为 \(\ell^j\) 的层 \(L_1\)（[[window-theorem-w]]），\(h_\ell(L_1,i)\) 对 \(0<i<t\) 有限且 \(\sum_{0<i<t}h_\ell(L_1,i)\le B\)。

### 五个命题

命题 1 (CIV)。对 \(\ell\in B_\psi\) 与 \(j\)，取 \(C=\ell M\ell^j+3\)。若 \(t\ge2\)，宿主数据 \(t\) 大，\(\mathrm{LB}_\psi(\ell,j,t,B)\) 成立，则对每个核包含 \(H_h\)、\(\eta^\circ_\ell\) 的阶为奇数的 \(\eta\)，\(V(i,\eta)\)（\(0<i<t\)）有限且 \(\sum_{0<i<t}V(i,\eta)\le B+T^C\)。

命题 2 \((\mathrm C'\mathrm V)\)。由 Poitou–Tate 对偶与有效有限性 (K)（[[effective-finiteness-k]]）可推出 \((\mathrm C'\mathrm V)\)。

命题 3（外和）。由 (CI)、(CZ)、(CII)、(CIII) 推出：对每个 \(\psi\) 有 \(C\) 与素数 \(r_1,r_2\)，使得对 \(t\ge2\)、\(t\) 大且 \(r_1,r_2<\min(q,d)\) 的宿主数据，以及每个不含 \(2\) 与 \(B_\psi\) 中素数的有限素数集 \(S\)，
\[
\sum_{\ell\in S}\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le T^C .
\]

命题 4（内和）。由 (CII)、(CV)、\((\mathrm C'\mathrm V)\)、(CIV) 推出：对 \(\ell\in B_\psi\) 与 \(j\) 有 \(C\)，使得对 \(t\ge2\)、\(t\) 大的宿主数据与满足 \(\mathrm{LB}_\psi(\ell,j,t,B)\) 的 \(B\ge0\)，\(\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le T^C+CB\)。

命题 5（逐点加部界 (Ppt)）。由外和与内和推出：对每个 \(\psi\) 与每个 \(j\colon B_\psi\to\mathbb N\) 有 \(C\) 与素数 \(r_1,r_2\)，使得在命题 3 的条件下，若对每个 \(\ell\in B_\psi\) 有 \(\mathrm{LB}_\psi(\ell,j(\ell),t,B)\)，则
\[
\sum_{\ell\ \text{奇}}\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le T^C+CB .
\]
在窗口定理 \((\mathrm{Win})\) 给出的窗口上，(Ppt) 推出加部界 (P)（[[plus-part-bound-p]]）。

## 证明

下面各处 \(T=N_ht\ge2t\)，\(N_h\ge16\)。

引理（限制的核）。设 \(L/\mathbb Q\) 是有限交换扩张，\(\eta\) 是模 \(N\) 的 Dirichlet 特征，在 \(G_L\) 上平凡，\(\ell\) 奇，\(i\ge1\)。令 \(\nu=\max(v_\ell(N),1)+v_\ell(i)\)（若 \(\ell\mid N\) 或 \((\ell-1)\mid i\)），否则 \(\nu=0\)；于是 \(\nu\le2Ni\)。则 \(H^0(G_{\mathbb Q},\rho_{i,\eta})\) 的规范长度不超过 \(\nu\)，限制 \(H^1(G_{\mathbb Q},\rho_{i,\eta})\to H^1(G_L,\rho_{i,\eta})\) 的核的规范长度不超过 \([L:\mathbb Q]\cdot\nu\)。

证明。对 \(\sigma\in G_{\mathbb Q(\mu_N)}\)，\(\eta(\sigma)=1\)，所以 \(H^0(G_{\mathbb Q},\rho_{i,\eta})\) 被 \(\chi_{\mathrm{cyc}}(\sigma)^i-1\) 零化。\(\chi_{\mathrm{cyc}}(G_{\mathbb Q(\mu_N)})\) 在 \(\ell\nmid N\) 时是 \(\mathbb Z_\ell^\times\)，在 \(\ell^a\parallel N\)（\(a\ge1\)）时是 \(1+\ell^a\mathbb Z_\ell\)。若 \(\ell\nmid N\) 且 \((\ell-1)\nmid i\)，有 \(u\) 使 \(u^i\not\equiv1\pmod\ell\)，于是 \(H^0=0\)；否则取这个群的拓扑生成元 \(u\)，\(v_\ell(u^i-1)=\nu\)，\(H^0\subseteq\mathcal D[\ell^\nu]\)，其规范长度为 \(\nu\)。核：由膨胀–限制，它是 \(H^1(\Gamma,A)\)，\(\Gamma=\operatorname{Gal}(L/\mathbb Q)\)，\(A=\rho_{i,\eta}^{G_L}\)。\(G_L\) 经 \(\chi_{\mathrm{cyc}}^{-i}\) 作用，这个特征在开子群 \(G_L\) 上不平凡，所以 \(A\) 是有限循环 \(\mathcal O\) 模，\(\Gamma\) 经一个特征 \(\varphi\) 作用于 \(A\)，\(A^\Gamma=H^0(G_{\mathbb Q},\rho_{i,\eta})\)。取 \(\gamma_0\) 使 \(u=\varphi(\gamma_0)-1\) 在 \(\operatorname{End}A\) 中的赋值最小，于是 \(A^\Gamma=A[u]\)，并且每个 \(\varphi(\gamma)-1=r_\gamma u\)。\(\Gamma\) 交换，由 \(c(\gamma\gamma_0)=c(\gamma_0\gamma)\) 得 \(u\,c(\gamma)=(\varphi(\gamma)-1)c(\gamma_0)\)，所以 \(c(\gamma)-r_\gamma c(\gamma_0)\in A[u]\)。映射 \(c\mapsto\bigl(c(\gamma_0)\bmod uA,\ (c(\gamma)-r_\gamma c(\gamma_0))_{\gamma\ne\gamma_0}\bigr)\) 的核恰是上边缘：若 \(c(\gamma_0)=ua\)，则 \(c(\gamma)=(\varphi(\gamma)-1)a\)。\(A\) 循环，\(A/uA\) 与 \(A[u]\) 长度相同；所以 \(H^1(\Gamma,A)\) 的长度不超过 \(|\Gamma|\) 乘以 \(A^\Gamma\) 的长度。（\(u=0\) 时 \(H^1=\operatorname{Hom}(\Gamma,A)\)，结论相同。）∎

命题 1。先证 \(\eta\) 的导子整除 \(M\)。\(\eta\) 在 \(2\)、\(q\)、\(d\) 处的分量的阶都是 \(2\) 的幂（\(H_h\) 的定义）。\(\ell\in B_\psi\) 是奇数且小于 \(\min(q,d)\)，所以 \(\ell\ne2,q,d\)；\(\kappa_\ell\) 在这三处的分量的阶既是 \(\ell\) 的幂又是 \(2\) 的幂，为 \(1\)；于是 \(\eta\)、\(\theta_\ell\)、\(\eta^\circ_\ell\) 在这三处的分量相同，而 \(\eta^\circ_\ell\) 的阶为奇数，这些分量都平凡。剩下的分量在 \(M\) 的素因子处，所以导子整除 \(M\)。取 \(L_0=\mathbb Q(\zeta_{\ell M})\)，\(L_1\) 为其上次数 \(\ell^j\) 的层，\([L_1:\mathbb Q]\le\ell M\ell^j\)，\(\eta\) 在 \(G_{L_1}\) 上平凡。\(\rho_{i,\eta}\) 作为 \(G_{L_1}\) 模就是 \(\mathcal D(\chi_{\mathrm{cyc}}^{-i})\)；处处不分歧、在 \(\ell\) 处局部平凡的类限制到 \(G_{L_1}\) 后在 \(L_1\) 的每个位处不分歧、在 \(\ell\) 上方局部平凡，所以限制把 \(\mathrm{Sel}(i,\eta)\) 映入 \(\text{Ш}^1_\ell(L_1,i)\otimes\mathcal O\)。由引理（取 \(N=N_h\)），核的规范长度不超过 \([L_1:\mathbb Q]\,\nu\le\ell M\ell^j\cdot2N_h i\)。于是
\[
\sum_{0<i<t}V(i,\eta)\le\sum_{0<i<t}h_\ell(L_1,i)+\ell M\ell^j\cdot2N_ht^2\le B+T^{\ell M\ell^j+3}.
\]

命题 2。条件 \(2^{c_2(\eta)}<R_1(\ell,\eta)\) 界住 \(\eta\) 的 \(2\) 分量的导子，从而界住它的阶；\(\eta\) 在 \(M\) 的素因子处的分量的阶整除 \(o\)，在 \(q\)、\(d\) 处的阶整除 \(2\)；而 \(R_1(\ell,\eta)\) 只依赖 \(\psi\) 与 \(\ell\in B_\psi\)（\(f\) 整除 \(\operatorname{lcm}(4,2o)\) 的 Euler 函数值）。所以 \(\eta\) 经一个交换域 \(L\supseteq\mathbb Q(\mu_\ell)\) 分解，\([L:\mathbb Q]\le(\ell-1)\operatorname{ord}\eta\) 有只依赖 \(\psi\) 的上界 \(m_\psi\)，\(L\) 全虚，导子整除 \(\ell N_h\)，所以 \(\log|d_L|\le[L:\mathbb Q]\log(\ell N_h)\)。由引理，\(V(1,\eta)\le h_\ell(L,1)+m_\psi\nu\)；\(\text{Ш}\) 的长度不超过 \(H^2(G_{L,S_\ell},\mathbb Z_\ell(2))\) 的长度（Poitou–Tate，[[sha-of-tate-twist]]）；(K) 以 \(i=1\) 给出 \(\log\#H^2\le(2|d_L|)^{(2m_\psi)^{C_K}}\le(\ell N_h)^{C}\)。这些估计是初等的，深的输入是 (K)。

命题 3。固定 \(0<i<t\)。由 [[plus-part-to-characters]] 的 (a)，对 \(\ell\in S\)，\(h^+_\ell(E,i)\le\sum_{\eta\in X_i}V(i,\eta)\)。把 \(S\) 分成 \(S_{\mathrm I}=\{\ell:(\ell-1)\nmid2i\}\) 与其余部分 \(S'\)。\(S_{\mathrm I}\) 中的素数都在情形 \(\mathrm{I}\)，(CI) 给出 \(\sum_{\ell\in S_{\mathrm I}}\log\ell\sum_\eta V(i,\eta)\le T^{C_{\mathrm I}}\)。\(S'\) 中 \(\ell\le2i+1\le2t\)，个数不超过 \(2t\)；由分情形引理，每个 \(\eta\in X_i\) 在情形 \(\mathrm{Z}\)、\(\mathrm{II}\) 或 \(\mathrm{III}\)，所以 \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^K\le T^{3K}\)，\(K\) 是三个常数的最大值；\(|X_i|\le N_h\)。所以 \(S'\) 的贡献不超过 \(2t\cdot N_h\cdot T^{3K}=2T^{3K+1}\)。对 \(i\) 求和，总和不超过 \(t\,(T^{C_{\mathrm I}}+2T^{3K+1})\le T^{C_{\mathrm I}+3K+4}\)。

命题 4。由 [[plus-part-to-characters]] 的 (b)（它只从代码中读到，所以这里的推导是相对于 (b) 的 {{status:code-review}}），\(h^+_\ell(E,i)\le\sum_{\eta\in X_i}(V(i,\eta)+\lambda)\)，\(\lambda\le(N_h i)^6\le T^6\)。由分情形引理每个 \((\ell,i,\eta)\) 在情形 \(\mathrm{II}\)、\(\mathrm{IV}\) 或 \(\mathrm{V}\)。情形 \(\mathrm{II}\) 与 \(\mathrm{V}\)（两支）给出 \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^{C_m}\le T^{2C_m}\)（\(\ell<\min(q,d)\le N_h\)）。情形 \(\mathrm{IV}\) 中的特征导子整除 \(M\)（命题 1 的证明），至多 \(M\) 个，各自对 \(i\) 的和不超过 \(B+T^{C_4}\)。所有特征都在 \((\mathbb Z/N_h)^\times/H_h\) 的特征群中，至多 \(N_h\) 个。合起来，
\[
\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le tN_hT^{2C_m}+\ell M\,(B+T^{C_4})+\ell\,tN_hT^6\le T^{C}+CB,\qquad C=C_4+2C_m+9+\ell M .
\]

命题 5。奇素数分成 \(B_\psi\) 之外与之内两部分。外部由命题 3 不超过 \(T^{C_0}\)；内部至多 \(K=|B_\psi|\) 个素数，各自不超过 \(T^D+DB\)，\(D\) 是命题 4 的常数的最大值。所以总和不超过 \(T^{C_0}+K(T^D+DB)\le T^{C'}+C'B\)，\(C'=C_0+D+K+KD\)。

(Ppt) 推出 (P)。窗口定理 \((\mathrm{Win})\) 的窗口 \([Y,Y^2]\) 上，对每个 \(x\) 与 \(\ell\in B_\psi\)，层界 \(\mathrm{LB}_\psi(\ell,j_0(\ell),t(x),\exp(x^{4\varepsilon/5}))\) 成立（[[window-theorem-w]] 的 \((\mathrm{WinB})\)）。若 \(q,d>2X^{401}+1\) 并且大于 \(M,o,p_K,h^\ast,p_1,r_1,r_2\)，则因 \(t(x)\le x^{401}\le X^{401}\)，宿主数据 \((\psi,e(x),q,d)\) 是 \(t(x)\) 大的；又 \(N_h\) 等于 \(E\) 的导子。命题 5 给出 (P) 的不等式，常数相同。∎

## 例子

一个小的宿主。\(\psi=1\)，\(e=2\)，\(q=11\equiv3\pmod8\)，\(d=23\equiv7\pmod{16}\)：\(N_h=16\cdot11\cdot23=4048\)，\(\operatorname{Gal}(E/\mathbb Q)\cong\mathbb Z/4\times\mathbb Z/2\times\mathbb Z/2\)，\([E:\mathbb Q]=16\)。\(t\) 大要求 \(2t+1<11\)，取 \(t=4\)，扭 \(i=1,2,3\)。\(B_\psi=\{3,7\}\) 之外，\((\ell-1)\mid2i\) 的奇素数只有 \(\ell=5\)、\(i=2\)；其余一切 \((\ell,i)\) 都在情形 \(\mathrm{I}\)。在 \((5,2)\) 处，\(X_2\) 有 \(8\) 个偶特征：\(\eta=1\) 在情形 \(\mathrm{Z}\)，贡献为零（[[case-z-trivial]]）；其余 \(7\) 个阶为 \(2\) 或 \(4\)，在情形 \(\mathrm{II}\)。在 \(\ell\in\{3,7\}\) 处，\(i=1\) 是情形 \(\mathrm{V}\)；\(i=2\) 时 \(\eta=1\) 在情形 \(\mathrm{IV}\)，其余偶特征在情形 \(\mathrm{II}\)；\(i=3\) 时 \(X_3\) 由 \(8\) 个奇特征组成，阶为 \(2\) 或 \(4\)，都在情形 \(\mathrm{II}\)。所以外和几乎全部由 (CI) 承担，内和由 (CII)、(CV)、(CIV) 承担。

大小。在窗口上 \(\log(N_ht)\le2x^{\varepsilon/4}\)（[[joint-window-statement]]），所以 \(T^C\le\exp(2Cx^{\varepsilon/4})\)，而第二项是 \(C\exp(x^{4\varepsilon/5})\)；两者都远小于 \(\exp(\tfrac12x^\varepsilon)\)，但阈值依赖 \(C\)，代码没有给出它的值。

## 在本问题中的作用

这是加部界 (P) 的组装（[[plus-part-bound-p]]）：分情形的计数在这里合成一个对一切奇素数的界。这一页的推导都写出了证明：外和、(CIV) 与 \((\mathrm C'\mathrm V)\) 是完整的（后两者只用层界、Poitou–Tate 对偶与 (K)），内和与 (Ppt) 是相对于 [[plus-part-to-characters]] 的 (b) 的，而 (b) 的损失估计只从代码中读到。真正的深度在 (CI)、(CII)、(CIII)、(CV) 中（[[one-character-congruence-oc]]、[[gsp4-automorphy-sp4]]、[[r-equals-t-rt3]]），层界来自窗口定理 \((\mathrm{Win})\) 中的 Iwasawa 理论（[[window-theorem-w]]）。

## 出处

- paper-jaswal-zenodo §5.2（各情形的形状：情形 \(\mathrm{II}\)、\(\mathrm{III}\)、\(\mathrm{V}\) 每个特征至多 \((\ell Ni)^C\)；Count IV 在 \(B_\psi\) 处给出 \(B+(Nt)^C\)；组装后为 \((\operatorname{cond}(E)t)^C+C\exp(x^{4\varepsilon/5})\)）。
- paper-rubinstein-zeta §III.9.4（分解表中的 SumIn、SumOut；它们被列为没有已发表对应的陈述）。
- alpoge-lean-archive，以下路径都在 `src/Development/AutomorphicArithmetic/AutomorphicVarieties/` 之下：`HeightAndVanishing/Counts.lean`（`CountShape`、`CountII`、`CountIII`、`CountV`、`CountVs`、`CountZ`）；`HeightAndVanishing/LayerLe.lean`（`LayerLe`、`CountIV`、`PlusLe`、`SumIn`、`SumOut`、`PointHV`）；`HeightAndVanishing/CountIV.lean`（`countIV`）；`HeightAndVanishing/CountVs.lean`（`countVs`）；`HeightAndVanishing/SumOut.lean`（`sumOut`）；`HeightAndVanishing/FinalLe.lean`（`sumIn`）；`HeightAndVanishing/PointArith.lean`（`point`）；`HeightAndVanishing/ThmHV.lean`（`thmHV`）；`HeightAndVanishing/HostOdd.lean`（`hostOdd`）；`HeightAndVanishing/HostCond.lean`（`hostCond`：\(N_h\) 是 \(E\) 的导子）；`CharacterLevelBounds/LiftGens.lean`（`Chr.upV`）。
