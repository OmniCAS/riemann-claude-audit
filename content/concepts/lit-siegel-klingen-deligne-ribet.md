## 陈述

这一束是全实域部分 \(\zeta\) 函数在负整数处的值：Siegel–Klingen 的有理性与 Deligne–Ribet 的 \(\ell\) 进同余（[[hecke-characters]]、[[bernoulli-numbers]]），以及用它们证明的一条定制陈述。设 \(F\) 全实，\(\varepsilon\) 是与模 \(\mathfrak f\) 互素的理想上、在射线类上取常值的有理值函数，\(L(s,\varepsilon)=\sum_{(\mathfrak a,\mathfrak f)=1}\varepsilon(\mathfrak a)N\mathfrak a^{-s}\)。

| 条目 | 代码中的陈述 | 进入路线 | 判定 | 状态 |
|---|---|---|---|---|
| L17 Deligne–Ribet 同余 | 设 \(\ell\) 为素数，\(n\ge1\)，\(\mathfrak f=\ell^n\mathcal O_F\)，\(\varepsilon\) 的值都是 \(\ell\) 整的，\(\mathfrak c\) 与 \(\ell\) 互素，\(k\ge1\)。则 \(L(1-k,\varepsilon)-N\mathfrak c^{\,k}L(1-k,\varepsilon_{\mathfrak c})\in\mathbb Z_{(\ell)}\)，其中 \(\varepsilon_{\mathfrak c}(\mathfrak a)=\varepsilon(\mathfrak c\mathfrak a)\) | 经 L18 | 特殊情形 | {{status:classical}} |
| L18 Siegel–Klingen 与 Deligne–Ribet | Siegel–Klingen：对任意 \(\mathfrak f\neq0\)，\(L(s,\varepsilon)\) 延拓为 \(\mathbb C\setminus\{1\}\) 上的全纯函数，且对 \(k\ge1\)，\(L(1-k,\varepsilon)\in\mathbb Q\)；与 L17 合取 | 经 L19 | 忠实 | {{status:classical}} |
| L19 五部分 CM 陈述 | 五个路线自己的命题的合取：类 \(\zeta\) 值的环面分母界、格范数的传递、扭传递、\(\zeta\) 值理想的分母、一个反射性质 | B4 | 定制 | {{status:unverified}} |

### 与原陈述的差别

L18 的 Siegel–Klingen 部分与原定理一致。L17 只对模为 \(\ell\) 的幂的射线类函数陈述；Deligne–Ribet 的定理对模 \(\mathfrak f\ell^\infty\) 上的任意局部常值函数成立，所以这是特殊情形（\(\mathfrak f=1\)）。

L19 没有对应的已发表定理。它的名字来自它的证明：代码用五条文献定理推出它，即椭圆曲线的复乘主定理（L25）、Hilbert 类域与 \(j\)（L1）（[[lit-main-theorem-cm-j]]）、L18、部分 \(\zeta\) 函数的函数方程（L16）与 Hecke–Tate 函数方程（L15）（[[lit-hecke-tate-functional-equation]]）。它的五个合取项是构造主假设表时用到的陈述；下一小节逐条写出它们、它们的经典原型，以及从这五条输入出发的证明。

### L19：五个部分及其证明

先定记号。设 \(d>4\)，\(K=\mathbb Q(\sqrt{-d})\)，\(\Lambda_K\subset\mathbb C\) 是 \(\mathcal O_K\) 的像，\(\Delta_K=g_2(\Lambda_K)^3-27g_3(\Lambda_K)^2\)，取 \(\Omega\) 使 \(\Omega^{12}=\Delta_K\)（[[complex-multiplication]]）。设 CM 域 \(E\supset K\)，\(F=E^+\)，\(n=[F:\mathbb Q]\)，\(\Phi=(\varphi_1,\dots,\varphi_n)\) 是 \(E\) 的 CM 型，每个 \(\varphi_i\) 在 \(K\) 上都是恒等嵌入，即 \(\Phi\) 由 \(K\) 诱导（[[cm-fields]]）；这时 \((E,\Phi)\) 型的 CM 阿贝尔簇同源于 \((\mathbb C/\Lambda_K)^n\)，它的周期是 \(\Omega\) 的幂的代数倍。对 \(\mathcal O_F\) 的非零理想 \(\mathfrak c\)，令 \(\mathcal O_{\mathfrak c}=\mathcal O_F+\mathfrak c\mathcal O_E\)；有限 idele \(y\in\mathbb A_{E,f}^\times\) 给出格 \(L_y=E\cap y\hat{\mathcal O}_{\mathfrak c}\)，类群 \(\operatorname{Pic}(\mathcal O_{\mathfrak c})=\mathbb A_{E,f}^\times/E^\times\hat{\mathcal O}_{\mathfrak c}^\times\) 有限。取 \(s\ge1\)，\(k=2s\)，\(\kappa\in\mathbb Z_{\ge0}^n\)，\(|\kappa|=\sum_i\kappa_i\)，\(w=nk+2|\kappa|\)。**格和**
\[
S_y(u)=\sum_{x\in(L_y\setminus0)/\mathcal O_F^\times}\ \prod_{i=1}^n\frac{\overline{\varphi_i(x)}^{\,\kappa_i}}{\varphi_i(x)^{k+\kappa_i}\,|\varphi_i(x)|^{2u}}
\]
在 \(\operatorname{Re}u>1-k/2\) 收敛，\(S_y\) 指它的整函数延拓；\(S_y(0)\) 是 \(F\) 上平行权 \(k\) 的 Hilbert 模 Eisenstein 级数作用 Maass–Shimura 算子后在 \(L_y\) 所定 CM 点上的值。对 \(E\) 的 Hecke 特征 \(\chi\)，记 \(\lambda_\chi(y)=\chi_f(y)\|y\|^s\)，\(\|y\|\) 是有限 idele 的模。称 \(\mathfrak f\) 是**容许导子**，如果 \(\mathfrak f\ne0,\mathcal O_F\)，它的每个素因子 \(v\) 在 \(E\) 中分裂、指数至多为 \(2\)、位于某个奇素数 \(\ell'\nmid d_E\) 之上，并且 \(E\) 中 \(\ell'\) 之上的素理想的范数都是 \(\ell'\)。设 \(Q\) 是 \(F\) 中在 \(E\) 里分裂、与 \(\mathfrak f\) 互素的素位的有限集，\(\mathfrak c=\mathfrak f\prod_{v\in Q}v\)。称 \(\chi\) 是（关于 \(Q\) 的）**容许特征**，如果它是酉的、在 \(\mathbb A_F^\times\) 上平凡、沿 \(\Phi\) 的无穷型由 \((\kappa_i+s)_i\) 给出，在 \(v\notin Q\) 之上的导子指数恰为 \(\mathfrak f\) 在 \(v\) 处的指数，在 \(v\in Q\) 之上至多为 \(1\)。这时 \(t_\chi(q)=\lambda_\chi(y)^{-1}S_y(0)\) 只依赖 \(y\) 在 \(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 中的类 \(q\)。对 \(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 的特征 \(\psi\)，**环面和**与归一化是
\[
T(\chi,\psi)=\sum_{q}\psi(q)^{-1}t_\chi(q),\quad T(\chi)=T(\chi,1),\quad C_0=|d_F|^{\frac{k-1}2}\prod_i\Gamma(k+\kappa_i)\Bigl(\frac{2\pi}{\sqrt d}\Bigr)^{|\kappa|},\quad x_\Omega(T)=\frac{C_0T}{\Omega^w},\quad \beta(T)=x_\Omega(T)^{12}.
\]
\(\beta(T)=(C_0T)^{12}/\Delta_K^{\,w}\) 与 \(\Omega\) 的选取无关。对代数数 \(\beta\) 与素数 \(\ell\)，\(v_\ell(\beta)\ge-b\) 指在 \(\ell\) 之上的每个素位 \(\lambda\) 处 \(v_\lambda(\beta)\ge-b\)（\(v_\lambda(\ell)=1\)）。L19 是下面五条的合取。

（1）环面分母界。设 \(d\) 是素数，\(n\ge2\)，\(E/\mathbb Q\) 是阿贝尔扩张，\(E/F\) 在所有有限素位不分歧，\(2\mid d_E\)，\(E\) 中每个单位根 \(\zeta\) 满足 \(\prod_i\varphi_i(\zeta)=1\)。则 \(F\) 的每个宽理想类 \(C\) 的部分 \(\zeta\) 函数 \(\zeta_F(C,u)\) 在 \(u=1-k\) 处取有理值 \(z(C)\)，并且对每个 \(\kappa\)、容许导子 \(\mathfrak f\)、关于 \(Q=\varnothing\) 的容许特征 \(\chi\)、素数 \(\ell\) 与不含 \(\ell\) 之上素位的 \(Q\)，每个单项 \(t_\chi(q)\) 与每个 \(T(\chi,\psi)\)（\(\psi\) 跑遍 \(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 的特征）都满足 \(v_\ell(\beta)\ge-12b_\ell\)，其中
\[
b_\ell=c_E(\ell)+n_\ell+w\,a_0(\ell),\qquad c_E(\ell)=\max_C\max\bigl(0,-v_\ell(z(C)/2^n)\bigr),
\]
\(a_0(\ell)\) 是 \(\mathfrak f\) 在 \(\ell\) 之上素位处的最大指数；\(n_\ell=nk\,c+|\kappa|(2c+1+\tau)\)，\(c=0\) 时 \(n_\ell=0\)；\(\mathfrak f\) 有 \(\ell\) 之上的素因子时 \(c=a_0(\ell)\)，否则 \(c=v_\ell(d_E)/[E:\mathbb Q]\)；\(\tau=[\ell=2]+\tfrac12[\ell=d]\)。

（2）格范数的传递。设 \(d_K=-d\)。对每个固定 \(K\) 的 \(\sigma\in\operatorname{Aut}(\mathbb C)\) 有有限 idele \(t_\sigma\in\mathbb A_{K,f}^\times\)、分式理想 \(\mathfrak a_\sigma=K\cap t_\sigma^{-1}\hat{\mathcal O}_K\) 与格 \(\Lambda_\sigma=\mathfrak a_\sigma\subset\mathbb C\)，使 \(j(\Lambda_\sigma)=\sigma(j(\Lambda_K))\)，并且这族数据在类群上均匀分布：\(j(\Lambda_K)\) 是代数数；\([\mathfrak a_\sigma]=[\mathfrak a_{\sigma'}]\) 当且仅当 \(\sigma j(\Lambda_K)=\sigma'j(\Lambda_K)\)；对包含 \(K\) 与 \(j(\Lambda_K)\) 的每个有限 Galois 扩张 \(L/\mathbb Q\) 与每个 \(C\in\operatorname{Cl}(K)\)，恰有 \([L:\mathbb Q]/(2h_K)\) 个嵌入 \(L\to\mathbb C\) 是某个 \([\mathfrak a_\sigma]=C\) 的 \(\sigma\) 的限制。并且对 \(\mathbb Q\) 上 Galois、\(E/F\) 在有限处不分歧、\(n\ge2\) 的 \(E\)，所有 \(\kappa_i\ge1\)、容许的 \(\mathfrak f\)、\(Q\) 与关于 \(Q\) 的容许特征 \(\chi\)：\(\beta(T(\chi))\) 是代数数；若 \(\sigma\) 固定 \(K\)，\(\kappa'\) 是 \(\kappa\) 经 \(\sigma\) 在 \(\Phi\) 上的置换搬过去的权（\(\sigma\varphi_i=\varphi_j\) 时 \(\kappa'_j=\kappa_i\)），\(\chi'\) 是满足 \(\lambda_{\chi'}=\sigma\circ\lambda_\chi\)、无穷型为 \(\kappa'+s\) 的特征，\(T(\chi')\) 用权 \(\kappa'\) 的格和，则
\[
\sigma\bigl(\beta(T(\chi))\bigr)=\frac{\bigl(C_0\,N\mathfrak a_\sigma^{-|\kappa|}\lambda_{\chi'}(t_\sigma)^{-1}T(\chi')\bigr)^{12}}{\Delta(\Lambda_\sigma)^{w}},\qquad \bigl|\sigma\bigl(\beta(T(\chi))\bigr)\bigr|=\frac{(C_0|T(\chi')|)^{12}}{\bigl(N\mathfrak a_\sigma^{6}|\Delta(\Lambda_\sigma)|\bigr)^{w}};
\]
两个这样的环面和之比 \(T_1/T_2\) 是代数数，且 \(\sigma(T_1/T_2)=\lambda_{\chi_1'}(t_\sigma)^{-1}T_1'\big/\bigl(\lambda_{\chi_2'}(t_\sigma)^{-1}T_2'\bigr)\)。

（3）扭传递。对任意 \(d>0\)，存在 \(\Omega_0\ne0\)，使下面成立。考虑 \(E/F\) 在有限处不分歧（由此 \(n\ge2\)）、所有 \(\kappa_i\ge1\)、容许的 \(\mathfrak f\) 与 \(Q\) 的数据，不要求 \(E/\mathbb Q\) Galois；与第 2 条不同，这里 \(\chi\) 是关于 \(Q=\varnothing\) 的容许特征。对 \(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 的每个特征 \(\psi\)，\(x_{\Omega_0}(T(\chi,\psi))\) 是代数数；并且对固定 \(K\) 的 \(g\in\operatorname{Aut}(\mathbb C)\) 与满足 \(\operatorname{Art}(t)^{-1}=g|_{K^{\mathrm{ab}}}\) 的 \(t\in\mathbb A_{K,f}^\times\)，存在 \(\Omega_1\ne0\)，对所有这些数据
\[
g\bigl(x_{\Omega_0}(T(\chi,\psi))\bigr)=x_{\Omega_1}\Bigl(\|t\|^{-|\kappa|}\bigl(\lambda_{\chi'}(t)\,\psi^g([t])\bigr)^{-1}T(\chi',\psi^g)\Bigr),
\]
其中 \(\psi^g=g\circ\psi\)，\([t]\) 是 \(t\) 在 \(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 中的类。

（4）\(\zeta\) 值理想的分母。对每个 CM 域 \(E\)（这一条不涉及 \(K\)，也允许 \(n=1\)）与 \(s\ge1\)，令 \(m=nk\)。每个宽类 \(C\) 的 \(z(C)=\zeta_F(C,1-k)\) 存在且是有理数；对每个素数 \(\ell\)，
\[
c_E(\ell)\le n\,v_\ell(2)+\mu_\ell(m),\qquad \mu_\ell(m)=\min\{v_\ell(a^m-1):a\ge2,\ \ell\nmid a\},
\]
其中 \(\mu_2(m)=2+v_2(m)\)；\(\ell\) 奇且 \((\ell-1)\mid m\) 时 \(\mu_\ell(m)=1+v_\ell(m)\)，否则 \(\mu_\ell(m)=0\)；并且 \(m\ge16\) 时 \(\sum_\ell c_E(\ell)\log\ell\le m\log(m+1)\)。

（5）反射性质。在主假设表定号一侧的格点数据中固定一对指标，每个扭参数 \(\theta\) 给出 \(E\) 的特征 \(\nu_\theta\)，基点给出 \(\nu_0\)，\(\Lambda_\theta,\Lambda_0\) 是它们的 \(L\) 函数（只含有限素位的 Euler 因子，延拓为整函数）。对 \(1-e_0\le r\le0\) 的每个整数 \(r\)（\(e_0\ge0\) 由格点数据给出），存在系数域 \(M\) 中的 \(\varepsilon\)，它在不整除 \(Q_\theta\) 的素位处都是单位（\(Q_\theta\) 是扭位的范数之积），使
\[
\Lambda_\theta(r)\Lambda_0(1-r)=\varepsilon\,\Lambda_\theta(1-r)\Lambda_0(r).
\]
与主假设表的其他行一样，这一条在常数足够大时成立。

代码中的推导如下。先由 L16 得到权 \(2\) 格和的延拓与单项 \(t_\chi(q)\) 的类不变性；Hilbert Eisenstein 级数的 Fourier 展开（常数项为 \(2^{-n}z(C)\)，其余系数为整数）由 L16、这一权 \(2\) 延拓与一条无条件证明的 Lipschitz 公式推出；再由 L16、L18 与这一展开得到关于单个格和的三条引理：

- (A) 代数性：\(x_\Omega(S_y(0))\) 是代数数；
- (B) 共轭：设 \(g\in\operatorname{Aut}(\mathbb C)\) 固定 \(K\)，\(t\in\mathbb A_{K,f}^\times\)，\((\Lambda_1,\Omega_1)\) 是 \((\Lambda_K,\Omega)\) 沿 \(t\) 的传递，即 \(g\) 把 \(g_2/\Omega^4\)、\(g_3/\Omega^6\) 与挠点 \(p\) 处的 \(\wp/\Omega^2\)、\(\wp'/\Omega^3\) 变成 \(\Lambda_1,\Omega_1\) 在 \(p'\)（\(tp'\equiv p\)）处的相应值；则 \(g\bigl(x_\Omega(S^{\kappa}_y(0))\bigr)=x_{\Omega_1}\bigl(\|t\|^{-|\kappa|}S^{\kappa'}_{yt^{-1}}(0)\bigr)\)；
- (C) 整性：\(y\) 在 \(\ell\) 之上的分量为 \(1\) 时，\(v_\ell\bigl(\beta(S_y(0))\bigr)\ge-12b_\ell\)。

然后第 1 条由第 4 条给出的 \(z\) 与 (C) 得到；第 2 条由 L1、(A)、(B) 与一条无条件证明、不用 L25 的传递引理得到；第 3 条由 L25 给出的、与 Artin 符号相容的传递与 (A)、(B) 得到；第 4 条只用 L18；第 5 条只用 L15 与格点数据构造的性质 (a)–(f)。L25 与 L1 名义上也是 (A)、(B)、(C) 的前提，但在它们的证明中没有用到。

第 4 条的证明，它是 Siegel 的全实域 \(\zeta\) 值分母界的变体：\(\prod_\ell\ell^{\mu_\ell(m)}=w_m(\mathbb Q)\) 正是 \(\zeta(1-m)/2=-B_m/(2m)\) 的分母，第 4 条说 \(w_{nk}(\mathbb Q)\,\zeta_F(C,1-k)\in\mathbb Z\)，这里经由 Deligne–Ribet 同余证明，并且对宽理想类陈述。第一步，\(C\) 的示性函数在模 \(1\) 的窄射线类上为常值（窄类群映满宽类群），所以 L18 的 Siegel–Klingen 部分（取模 \(\mathcal O_F\)）给出 \(\zeta_F(C,u)\) 到 \(\mathbb C\setminus\{1\}\) 的延拓与 \(z(C)\in\mathbb Q\)，解析延拓的唯一性给出 \(z\) 的唯一性。同样，对 \(\ell\) 之上素位的任一集合 \(R\)，只对与 \(R\) 互素的理想求和的 \(\zeta_R(C,u)\) 在 \(1-k\) 处取有理值 \(z_R(C)\)。第二步，对 \(\mathfrak p\notin R\)，\(C\) 中被 \(\mathfrak p\) 整除的理想写成 \(\mathfrak p\mathfrak b\)，\(\mathfrak b\in C[\mathfrak p]^{-1}\)，所以
\[
z_{R\cup\{\mathfrak p\}}(C)=z_R(C)-N\mathfrak p^{\,k-1}z_R\bigl(C[\mathfrak p]^{-1}\bigr).
\]
第三步，取 \(a\ge2\)，\(\ell\nmid a\)，\(P\) 是 \(\ell\) 之上全部素位。\(C\) 在与 \(\ell\) 互素的理想上的示性函数 \(\varepsilon\) 在模 \(\ell\mathcal O_F\) 的射线类上为常值，取值 \(\ell\) 整；对 \(\mathfrak c=a\mathcal O_F\) 有 \(\varepsilon_{\mathfrak c}=\varepsilon\)（主理想不改变宽类）与 \(N\mathfrak c^k=a^m\)，所以 L17 给出 \((1-a^m)z_P(C)\in\mathbb Z_{(\ell)}\)。第四步，逐个加回 \(\ell\) 之上的 Euler 因子要用一个引理：设 \(G\) 是有限交换群，\(\gamma\in G\)，\(\ell\mid q\)，\(\eta\colon G\to\mathbb Q\) 对所有 \(C\) 满足 \(\eta(C)-q\,\eta(C\gamma)\in\mathbb Z_{(\ell)}\)，则 \(\eta\) 取值于 \(\mathbb Z_{(\ell)}\)。事实上，设 \(h\) 是 \(\gamma\) 的阶，
\[
(1-q^h)\,\eta(C)=\sum_{j=0}^{h-1}q^j\bigl(\eta(C\gamma^j)-q\,\eta(C\gamma^{j+1})\bigr)\in\mathbb Z_{(\ell)},
\]
而 \(1-q^h\) 是 \(\ell\) 进单位。对 \(\eta=(a^m-1)z_R\)、\(\gamma=[\mathfrak p]^{-1}\)、\(q=N\mathfrak p^{k-1}\)（\(k\ge2\)，所以 \(\ell\mid q\)）反复用这个引理，从 \(R=P\) 减到 \(R=\varnothing\)，得 \((a^m-1)z(C)\in\mathbb Z_{(\ell)}\)。所以 \(v_\ell(z(C))\ge-\mu_\ell(m)\)，从而 \(c_E(\ell)\le n\,v_\ell(2)+\mu_\ell(m)\)。第五步，\(m\) 是偶数。\(\ell=2\) 时，\(a\) 奇则 \(v_2(a^m-1)=v_2(a-1)+v_2(a+1)+v_2(m)-1\ge2+v_2(m)\)，\(a=3\) 取等号。\(\ell\) 奇且 \((\ell-1)\nmid m\) 时，取模 \(\ell\) 的原根 \(a\ge2\)，\(a^m\not\equiv1\pmod\ell\)，所以 \(\mu_\ell(m)=0\)。\(\ell\) 奇且 \((\ell-1)\mid m\) 时，\(b=a^{\ell-1}\equiv1\pmod\ell\)，由升幂引理 \(v_\ell(a^m-1)=v_\ell(b-1)+v_\ell(m)\ge1+v_\ell(m)\)；又 \((a+\ell)^{\ell-1}\equiv a^{\ell-1}-\ell\,a^{\ell-2}\pmod{\ell^2}\)，所以 \(a\) 与 \(a+\ell\) 中至少有一个满足 \(a^{\ell-1}\not\equiv1\pmod{\ell^2}\)，取它得等号。第六步，设 \(m\ge16\)。由以上各步，\(\sum_\ell c_E(\ell)\log\ell\le n\log2+\log\bigl(2^{2+v_2(m)}\prod_{\ell\ \text{奇},\,(\ell-1)\mid m}\ell^{1+v_\ell(m)}\bigr)\)。这里 \(2^{v_2(m)}\prod_{\ell\ \text{奇},\,(\ell-1)\mid m}\ell^{v_\ell(m)}\le m\)；满足 \((\ell-1)\mid m\) 的奇素数 \(\ell\) 不超过 \(m+1\)，个数不超过 \(m\) 的因子个数 \(\le2\sqrt m\le m/2\)；又 \(k\ge2\) 给出 \(n\le m/2\)。所以左边至多 \(\tfrac m2\log2+\log(4m)+\tfrac m2\log(m+1)\)，而 \(m\ge16\) 时 \(\log(4m)\le\tfrac m2\log\tfrac{m+1}2\)，合起来不超过 \(m\log(m+1)\)。例如 \(E=\mathbb Q(i)\)，\(F=\mathbb Q\)，\(n=1\)：\(s=1\) 时 \(z=\zeta(-1)=-\tfrac1{12}\)，\(v_2(z)=-2\ge-\mu_2(2)=-3\)，\(v_3(z)=-1=-\mu_3(2)\)；\(s=8\) 时 \(z=\zeta(-15)=\tfrac{3617}{8160}\)，\(8160=2^5\cdot3\cdot5\cdot17\)，\(\mu_2(16)=6\)，\(\mu_3=\mu_5=\mu_{17}=1\)，\(\sum_\ell c_E(\ell)\log\ell=\log(2^6\cdot3\cdot5\cdot17)\approx9.70\le16\log17\approx45.3\)。这一条，书中给出完整证明。

第 5 条的证明，它是 Hecke–Tate 函数方程加上 Tate 局部常数计算的变体。格点数据的构造给出六条性质：(a) \(\nu_\theta=\nu_0\xi_\theta\)，\(\xi_\theta\) 是有限阶 \(N\) 的特征，在 \(\mathbb A_F^\times\) 上平凡，处处至多驯分歧，值在 \(M\) 中；(b) 在 \(\xi_\theta\) 分歧而 \(\nu_0\) 不分歧的素位 \(w\)，剩余域的阶是素数 \(q\)，\(q\mid Q_\theta\)，\(M\) 含 \(q\) 次单位根；(c) 在两者都分歧的素位，剩余域的阶是素数 \(q\)，\(w\) 在 \(q\) 上不分歧，\(\nu_0\) 的导子指数是 \(2\)；(d) \(\prod_w\nu_0(\varpi_w)=1\)，\(w\) 跑遍 (b) 中的素位；(e) \(\nu_0\) 是酉的且在 \(\mathbb A_F^\times\) 上平凡，由 (a) \(\nu_\theta\) 也是，所以 \(\nu^{-1}=\nu\circ c\)（\(c\) 是 \(E/F\) 的非平凡自同构），从而 \(L(u,\nu^{-1})=L(u,\nu)\)；(f) \(\nu_0\)（从而 \(\nu_\theta\)）的无穷型的每个分量 \(m_i\) 都大于 \(e_0\)。这六条是格点数据的构造在代码中无条件证明的性质，书中只追踪到陈述 {{status:code-review}}。记 \(L_\infty(u)=\prod_i2(2\pi)^{-(u+m_i)}\Gamma(u+m_i)\)，它对 \(\nu_\theta\) 与 \(\nu_0\) 相同；由 (f)，\(r+m_i\ge2\)，\(1-r+m_i\ge1\)，所以 \(L_\infty\) 在 \(r\) 与 \(1-r\) 处有限且不为零。L15 对酉的 \(\nu\) 给出 \(L_\infty(u)\Lambda(\nu,u)=\varepsilon_f(\nu,u)\,L_\infty(1-u)\Lambda(\nu^{-1},1-u)\)，\(\varepsilon_f=\prod_w\varepsilon_w\) 是有限位局部常数之积；由 (e)，右边的 \(\Lambda(\nu^{-1},\cdot)\) 就是 \(\Lambda(\nu,\cdot)\)。下面逐位比较给出 \(\varepsilon_f(\nu_\theta,r)=\varepsilon\,\varepsilon_f(\nu_0,r)\)，其中 \(\varepsilon\in M\) 在不整除 \(Q_\theta\) 的素位处是单位。于是
\[
L_\infty(r)\Lambda_\theta(r)\Lambda_0(1-r)=\varepsilon\,\Lambda_\theta(1-r)\cdot\varepsilon_f(\nu_0,r)L_\infty(1-r)\Lambda_0(1-r)=\varepsilon\,L_\infty(r)\Lambda_\theta(1-r)\Lambda_0(r),
\]
第一个等号用 \(\nu_\theta\) 的函数方程与 \(\varepsilon_f(\nu_\theta,r)=\varepsilon\,\varepsilon_f(\nu_0,r)\)，第二个用 \(\nu_0\) 的函数方程；消去 \(L_\infty(r)\ne0\) 即得反射等式。逐位比较：\(\xi_\theta\) 在 \(w\) 不分歧时，\(\varepsilon_w(\nu_0\xi_\theta,r)=\xi_\theta(\varpi_w^{a_w+d_w})\,\varepsilon_w(\nu_0,r)\)（\(a_w,d_w\) 是导子与差积的指数），因子是单位根；在 (b) 的素位，\(\varepsilon_w(\nu_0\xi_\theta,r)=g_w\,\nu_0(\varpi_w)\,\varepsilon_w(\nu_0,r)\)，\(g_w\in M\) 是驯特征的 Gauss 和与 \(q\) 的整数次幂之积，Gauss 和的绝对值平方是 \(q\)，所以 \(g_w\) 在不整除 \(q\) 的素位处是单位，而 \(q\mid Q_\theta\)；在 (c) 的素位，\(\nu_0\) 的导子指数 \(2\) 不小于 \(\xi_\theta\) 的导子指数的两倍，局部常数的扭曲公式给出 \(\varepsilon_w(\nu_0\xi_\theta,r)=\xi_\theta(y_w)\,\varepsilon_w(\nu_0,r)\)，\(y_w\in E_w^\times\) 由 \(\nu_0\) 决定，因子又是单位根。各位相乘，(d) 消去 \(\nu_0(\varpi_w)\)，\(\varepsilon\) 是单位根与各 \(g_w\) 之积。在 (a)–(f) 之下，这是完整的证明。

第 3 条在 (A)、(B) 之下的证明。取 \(\Omega_0=\Omega\)。每个 \(\lambda_\chi(y)\) 是代数数：\(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 有限，所以 \(y^h=\alpha u\)，\(\alpha\in E^\times\)，\(u\in\hat{\mathcal O}_{\mathfrak c}^\times\)，\(\chi_f(u)=1\)，\(\chi_f(\alpha)=\chi_\infty(\alpha)^{-1}\) 是 \(\varphi_i(\alpha)\) 及其共轭的单项式，而 \(\|y\|\in\mathbb Q\)；\(\psi(q)\) 是单位根。于是由 (A)，\(x_\Omega(T(\chi,\psi))=\sum_q\psi(q)^{-1}\lambda_\chi(y_q)^{-1}x_\Omega(S_{y_q}(0))\) 是代数数。对共轭，L25（Shimura 形式的复乘主定理，[[main-theorem-cm]]）用于 \(\mathbb C/\Lambda_K\) 与坐标 \(\wp/\Omega^2,\wp'/\Omega^3\)，给出满足 (B) 中传递条件的 \((\Lambda_1,\Omega_1)\)。逐项作用 \(g\)：\(g(\psi(q))=\psi^g(q)\)，\(g(\lambda_\chi(y))=\lambda_{\chi'}(y)\)，由 (B) 得 \(g\bigl(x_\Omega(S^\kappa_y(0))\bigr)=x_{\Omega_1}\bigl(\|t\|^{-|\kappa|}S^{\kappa'}_{yt^{-1}}(0)\bigr)\)；再用 \(\lambda_{\chi'}(yt^{-1})=\lambda_{\chi'}(y)\lambda_{\chi'}(t)^{-1}\)，并把求和变量换成 \(q[t]^{-1}\)，就得到第 3 条的公式，因子 \(\bigl(\lambda_{\chi'}(t)\psi^g([t])\bigr)^{-1}\) 正来自这次换元。

第 2 条在 (A)、(B) 之下的证明。对固定 \(K\) 的 \(\sigma\)，一条无条件证明、不用 L25 的传递引理给出 \(t_\sigma\) 与 \((\Lambda_\sigma,\Omega_\sigma)\)，满足 (B) 中的传递条件，\(\|t_\sigma\|=N\mathfrak a_\sigma\)；比较 \(1728g_2^3/\Delta\) 得 \(j(\Lambda_\sigma)=\sigma(j(\Lambda_K))\)。均匀分布来自 L1：\(H=K(j(\Lambda_K))\) 是 Hilbert 类域，\(j(\mathfrak a)=j(\mathfrak b)\) 当且仅当 \([\mathfrak a]=[\mathfrak b]\)，所以 \([\mathfrak a_\sigma]=[\mathfrak a_{\sigma'}]\) 当且仅当 \(\sigma j=\sigma'j\)；经 \(\operatorname{Gal}(H/K)\cong\operatorname{Cl}(K)\)，\([\mathfrak a_\sigma]\) 只依赖 \(\sigma|_H\)，而 \(L\) 的 \([L:\mathbb Q]/2\) 个在 \(K\) 上为恒等的嵌入在 \(\operatorname{Gal}(H/K)\) 的每个元素上各有 \([L:H]\) 个。传递公式与第 3 条同样逐项计算（\(\psi=1\)，\(\Omega_\sigma^{12}=\Delta(\Lambda_\sigma)\)）。绝对值：\(\chi'\) 的无穷型是酉的，而无穷型为酉的 Hecke 特征本身是酉的（\(|\chi'|\) 在无穷分量与某个开紧子群上平凡，经过有限群 \(\mathbb A_E^\times/E^\times E_\infty^\times U\) 分解，正值特征在有限群上平凡），所以 \(|\chi'_f(t_\sigma)|=1\)；\(t_\sigma\) 在 \(E\) 中的模是 \(N\mathfrak a_\sigma^{\,n}\)，所以 \(\bigl(N\mathfrak a_\sigma^{|\kappa|}|\lambda_{\chi'}(t_\sigma)|\bigr)^{12}=N\mathfrak a_\sigma^{12(|\kappa|+ns)}=N\mathfrak a_\sigma^{6w}\)。两个环面和之比中周期因子约去。

第 1 条在 (C) 之下的证明。\(z\) 取第 4 条的值。\(\operatorname{Pic}(\mathcal O_{\mathfrak c})\) 有限，由弱逼近，每个类有代表元 \(y\) 在 \(\ell\) 之上的分量为 \(1\)；这时 \(\|y\|\) 与 \(\chi_f(y)\) 都是 \(\ell\) 进单位（\(y^h=\alpha u\) 中的 \(\alpha\) 在 \(\ell\) 之上是单位），所以 \(x_\Omega(t_\chi(q))\) 是 \(\ell\) 进单位乘 (C) 中的量；\(x_\Omega(T(\chi,\psi))\) 是这些量乘单位根之和，赋值不低于各项的最小值。

缺的一步是 (A)、(B)、(C)。它们是关于 CM 点上 Eisenstein 级数值的三条经典定理，限于由 \(K\) 诱导的 CM 型，因而只出现 \(\mathbb C/\Lambda_K\) 的周期：(A) 是 Damerell 定理及其对 CM 域的推广，(B) 是 Shimura 互反律，(C) 是 Katz 的整性定理，其中分母由 Eisenstein 级数的常数项 \(2^{-n}z(C)\) 以及 Maass–Shimura 算子带来的阶乘与 \(2\pi/\sqrt d\) 控制。书中没有从 L16、L18 推出这三条，所以 L19 没有完整的书面证明：第 4 条完整，第 5 条在 (a)–(f) 之下完整，第 1 至 3 条归结为 (A)、(B)、(C) {{status:unverified}}。

## 例子

取 \(F=\mathbb Q\)，\(\ell=5\)，\(n=1\)，\(\varepsilon\equiv1\)（在与 \(5\) 互素的理想上），\(\mathfrak c=(2)\)。这时 \(L(s,\varepsilon)=(1-5^{-s})\zeta(s)\)，\(\varepsilon_{\mathfrak c}=\varepsilon\)，同余式中的量是
\[
(1-2^k)(1-5^{k-1})\zeta(1-k),\qquad \zeta(1-k)=-\frac{B_k}k .
\]
\(k=2\)：\(\zeta(-1)=-\tfrac1{12}\)，量为 \((-3)(-4)(-\tfrac1{12})=-1\)。\(k=4\)：\(\zeta(-3)=\tfrac1{120}\)，量为 \((-15)(-124)/120=\tfrac{31}2\)，是 \(5\) 进单位。若去掉因子 \(1-2^k\)，\(k=4\) 时得到 \(-\tfrac{124}{120}=-\tfrac{31}{30}\)，不是 \(5\) 进整数：正是 \(\mathfrak c\) 的这个因子消去了分母中的 \(5\)。

## 在本问题中的作用

L19 是非内窥束 B4 的字段，与 Hecke–Tate 函数方程 L15 一起，被主假设表定号一侧的构造读取：测试向量的组装、Fourier 系数的拟合与求值网格都用到这两项（[[master-hypothesis-list]]）。L17 与 L18 只用来证明 L19，不直接进入任何束。三条都在代码中无条件地证明，不用 \(O\)（[[literature-module]]）{{status:code-review}}。Bernoulli 数的 \(\ell\) 进性质在路线的 Galois 侧另有用处（[[bernoulli-numbers]]）。

## 出处

- Siegel 1969、Klingen 1962（部分 \(\zeta\) 值的有理性）；Deligne–Ribet 1980（\(\ell\) 进同余与 \(p\) 进 \(L\) 函数）；Cassou-Noguès 1979；Washington 1997（\(\mathbb Q\) 上的 Kummer 同余与例子中的 Bernoulli 数）。
- L19 的经典原型：Siegel 1970（全实域 \(\zeta\) 值分母的界）；Damerell 1970–1971（CM 点上 Eisenstein–Kronecker 值的代数性）；Shimura 1975、1977（CM 点上模形式值的代数性与互反律，近全纯导数）；Katz 1976、1978（CM 值的 \(p\) 进整性与 CM 域的 \(p\) 进 \(L\) 函数）；Tate 1979、Deligne 1973（局部常数，非分歧扭与 Gauss 和，导子指数 \(a(\chi)\ge2a(\xi)\) 时的扭曲公式）。
- alpoge-lean-archive，文献模块（`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`）：
  - L17 `deligne_ribet_of_literature`；`GlobalTheory.Published.DeligneRibet`（`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/SiegelKlingenDeligneRibet.lean`，模为 `powMod F l n`）。
  - L18 `siegel_klingen_deligne_ribet_of_literature`，由 `PositivityTheory.Prw.siegelKlingen_holds` 与 L17 合成；`GlobalTheory.Published.SiegelKlingenDeligneRibet := SiegelKlingen ∧ DeligneRibet`（同一文件）。
  - L19 `join_out_of_literature`，证明 `GlobalTheory.JoinFun.joinOut_of_five`（L25、L1、L18、L16、L15）；`GlobalTheory.Mem.LiteralAutomorphy.JoinOut`（`…/Definitions/Divisors/HypothesisBundleConversions.lean`）。B4 中它与 L15 由 `UpperTheory.Lit.nonempty_hyps_definite_side_of_closed_bound` 读取（`C.join`、`C.fe`）。
  - L19 的五个合取项：`GlobalTheory.IndefiniteRowSideFullHecke.ClassZetaValuationBounds.ToricDenominator`（`…/BlockTheory/DivisorBase/VpBounds.lean`）、`…LatticeNormTransport.Transport`（`…/DivisorBase/LatticeNormTransport.lean`）、`GlobalTheory.ToricTransport.TwistedTransport`（`…/Proofs/DivisorProofs/TwistedTransport.lean`）、`…ZetaValueIdeals.ZetaDenominators`（`…/DivisorBase/ZetaValueIdeals.lean`）、`GlobalTheory.SqTop.Refl`（`…/Statements/PlaceShiftStatements/NormSmall.lean`）；格和、环面和与归一化：`GlobalTheory.CMVal.IsLatSum`、`IsToricSum`、`C0`、`beta`、`IsValChar`、`IsBaseCond`（`…/Definitions/Divisors/EntireEqOfHalfPlane.lean`、`…/IsFinSetSplitPlacesCoprimeConductor.lean`）。
  - 推导：`joinOut_of_five` 经 `GlobalTheory.JoinFun.joinOut_of_jetInt` 与 `joinOut_of_lat`（`…/Proofs/DivisorProofs/ToricPeriodZetaOfLatticeValueStatements.lean`）。(A)、(B)、(C) 是 `GlobalTheory.LatVal.LatAlg`、`LatConj`、`LatIntRam`/`LatIntUnr`（`…/Definitions/Divisors/TorsTransport.lean`），由 `GlobalTheory.RoadELatAlg.latAlg_of_siegelKlingen`、`GlobalTheory.LatConjEll.latConj`、`GlobalTheory.JetIntElliptic.jetInt`（只用 L16）与 `GlobalTheory.T.cmLattice_derivClassInvariance_of_hecke` 证明，前两者只用 L18 与 L16，L1、L25 的参数未被使用；Fourier 展开是 `GlobalTheory.T.hilbertEisensteinExpansion_of_lipschitz_hecke_zeta`，由 `GlobalTheory.T.lipschitz_formula_totally_real_poisson`（无条件）、`GlobalTheory.T.heckeWeightTwoContinuation_of_functionalEquation`（L16）与 L16 推出。第 1 条：`GlobalTheory.ToricDenomRow.toricDenominator`；第 2 条：`GlobalTheory.TransportProof.transport_of`（L1；传递引理 `GlobalTheory.EllipticCM.exists_transports` 无条件证明）；第 3 条：`GlobalTheory.TwistedTransportProof.main`，传递数据 `GlobalTheory.LatVal.periodEx_of_mainTheorem`（L25）；第 4 条：`GlobalTheory.ZetaDenom.zetaDenominators`（L18）；第 5 条：`GlobalTheory.SqTop.refl_of_functionalEquation`、`refl_square`（L15），函数方程的比值形式是 `GlobalTheory.ReflVal.reflect_of_finEps`，它要求 `IsUnitary` 与 `TrivOnF`，并用 `GlobalTheory.T.isPrimitiveHeckeLFunction_inv_of_trivialOnMaxReal` 把 \(\nu^{-1}\) 的 \(L\) 函数换成 \(\nu\) 的；格点数据的性质 (a)–(f) 是 `GlobalTheory.T.twist_only_ramified_place_prime_residue_dvd_norm`、`twist_and_nu_ramified_place_degree_one_exponent_two`、`finprod_nu_values_twist_only_ramified_eq_one`、`GlobalTheory.FunObj.SqNum.Model.isValChar_nu`、`GlobalTheory.FunObj.SqNum.Model.kap_add` 等，局部常数的两条引理是 `GlobalTheory.T.localEpsilonFactor_tame_finiteOrder_twist` 与 `tateLocalEpsilonFactor_mul_tameChar`。
