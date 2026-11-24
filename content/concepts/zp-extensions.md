## 定义

设 \(K\) 是数域，\(p\) 是素数。Galois 扩张 \(K_\infty/K\) 称为 **\(\mathbb Z_p\) 扩张**，如果 \(\Gamma=\operatorname{Gal}(K_\infty/K)\cong\mathbb Z_p\)；它的**第 \(n\) 层** \(K_n\) 是 \(\Gamma^{p^n}\) 的固定域，\([K_n:K]=p^n\)。\(K(\mu_{p^\infty})\) 含有唯一的 \(\mathbb Z_p\) 扩张，称为**分圆 \(\mathbb Z_p\) 扩张**；若 \(\mu_p\subset K\)（\(p=2\) 时 \(\mu_4\subset K\)），它就是 \(K(\mu_{p^\infty})\) 本身，第 \(n\) 层是 \(K(\mu_{p^{n+c}})\)（\(p^c\) 是 \(K\) 中 \(p\) 幂次单位根的阶）。

**Iwasawa 代数**是 \(\Lambda=\mathbb Z_p\llbracket\Gamma\rrbracket=\varprojlim\mathbb Z_p[\Gamma/\Gamma^{p^n}]\)；取生成元 \(\gamma\)，\(\gamma\mapsto1+T\) 给出 \(\Lambda\cong\mathbb Z_p\llbracket T\rrbracket\)。设 \(A_n\) 是 \(K_n\) 的类群的 \(p\) 部分，\(X=\varprojlim A_n\)（关于范数映射），它是有限生成的挠 \(\Lambda\) 模，称为 **Iwasawa 模**。

## 陈述

定理 1（结构定理）。有限生成的挠 \(\Lambda\) 模 \(X\) 伪同构（核与余核有限的同态）于
\[
\bigoplus_i\Lambda/(p^{m_i})\ \oplus\ \bigoplus_j\Lambda/(f_j(T)^{n_j}),
\]
\(f_j\) 是不可约的特殊多项式（首一，其余系数被 \(p\) 整除）。\(\mu=\sum m_i\)、\(\lambda=\sum n_j\deg f_j\) 称为 \(X\) 的 **Iwasawa 不变量**，\(\prod p^{m_i}\prod f_j^{n_j}\) 称为特征幂级数。\(X\) 作为 \(\mathbb Z_p\) 模有限生成当且仅当 \(\mu=0\)，这时它的秩是 \(\lambda\)。

定理 2（Iwasawa）。存在整数 \(\nu\)，使对充分大的 \(n\)，\(\#A_n=p^{\mu p^n+\lambda n+\nu}\)。

定理 3（控制）。若 \(K_\infty/K\) 中只有一个素位分歧且完全分歧，则 \(X/\omega_nX\cong A_n\)，\(\omega_n=(1+T)^{p^n}-1\)。一般情形下，设 \(K_\infty/K\) 中分歧的素位从第 \(e_0\) 层起都完全分歧，则对 \(n\ge e_0\)，\(A_n\cong X/\nu_{n,e_0}Y_{e_0}\)，其中 \(Y_{e_0}\subseteq X\) 是与 \(n\) 无关的子模，\(\nu_{n,e_0}=1+\gamma^{p^{e_0}}+\gamma^{2p^{e_0}}+\cdots+\gamma^{(p^{n-e_0}-1)p^{e_0}}\)。当分歧的素位多于一个时，\(X/\omega_nX\) 可以是无限的。对 Selmer 群也有相应的控制定理（Mazur）。

定理 4（Kida 公式）。设 \(p\) 为奇素数，\(L/K\) 是 CM 域之间的 \(p\) 幂次 Galois 扩张，\(\mu_p\subset K\)，\(\mu^-_K=0\)。则 \(\mu^-_L=0\)，并且
\[
\lambda^-_L-1=[L_\infty:K_\infty]\,(\lambda^-_K-1)+\sum_w\bigl(e(w/v)-1\bigr),
\]
\(w\) 取遍 \(L_\infty^+\) 中不在 \(p\) 上方、并且在 \(L_\infty\) 中分裂的有限位，\(e(w/v)\) 是 \(L_\infty^+/K_\infty^+\) 中的分歧指数。这是 Riemann–Hurwitz 公式的类比。

## 证明

定理 1 中关于 \(\mu=0\) 的一句：\(\Lambda/(p^m)\) 作为 \(\mathbb Z_p\) 模不是有限生成的（它模 \(p\) 是 \(\mathbb F_p\llbracket T\rrbracket\)），而 \(\Lambda/(f^n)\)（\(f\) 特殊）由除法定理是秩为 \(n\deg f\) 的自由 \(\mathbb Z_p\) 模；伪同构不改变有限生成性。其余的证明见出处。

### 扭与“中心”

这一部用到的是带 Tate 扭的余不变量。设 \(\mu=0\)，\(X\cong\mathbb Z_p^\lambda\)，\(\gamma\) 在 \(X\) 上作用为矩阵 \(g\)，其特征值为 \(\alpha_1,\dots,\alpha_\lambda\)。对 \(u\in\mathbb Z_p^\times\)，\(X/(\gamma-u)X\) 有限时其长度是 \(v_p(\det(g-u))=\sum_jv_p(\alpha_j-u)\)（Smith 标准形）。把 \(u=\kappa^i\) 换成扭 \(i\)，\(\kappa=\chi_{\mathrm{cyc}}(\gamma)\in1+p\mathbb Z_p\)，并设 \(\alpha_j=\kappa^{s_j}\)，\(s_j\in\mathbb Z_p\)，则 \(v_p(\alpha_j-\kappa^i)=v_p(\log_p\kappa)+v_p(i-s_j)\)。所以长度是常数加上 \(\sum_jv_p(i-s_j)\)：只有当 \(i\) 在 \(p\) 进意义下靠近某个 \(s_j\) 时它才变大。这些 \(s_j\) 称为“中心”。

## 例子

\(K=\mathbb Q(\zeta_{37})\)，\(p=37\)。由 Kubota–Leopoldt \(p\) 进 \(L\) 函数与主猜想（Mazur–Wiles 定理），\(A_n\) 的 \(\omega^5\) 分量由 \(L_{37}(s,\omega^{32})\) 控制；它在 \(\mathbb Z_{37}\) 上有一个单零点，\(\lambda=1\)。计算一栏显示了这一点在扭上的影子：\(\mathbb Q\) 上 \(i\equiv31\pmod{36}\) 的 \(\text{Ш}^1_{37}(\mathbb Q,i)\) 的长度（由 Mazur–Wiles 定理，它是 \(v_{37}(B_{i+1}/(i+1))\)）在 \(i\le2659\) 中都是 \(1\)，只有 \(i\equiv283\pmod{1332}\) 时是 \(2\)，正是“常数加 \(v_p(i-s)\)”、只有一个中心的形状（[计算一栏](#/computations?at=sha-bernoulli)）。\(p\) 正则时（例如 \(p<37\)），\(\mathbb Q(\zeta_{p^{n+1}})\) 的类数都与 \(p\) 互素，\(\mu=\lambda=\nu=0\)。

## 在本问题中的作用

\(\text{Ш}\) 窗口界的证明在 \(\ell=2\) 与有限个小素数 \(\ell\) 处用分圆 \(\mathbb Z_\ell\) 塔。塔条件要求塔的 Iwasawa 模由至多 \(R\) 个元素生成（由 Ferrero–Washington 定理得到，[[ferrero-washington]]），由它推出 Iwasawa 界 \((\mathrm{Iw})\)：扭 \(i\) 的长度不超过层的项加上一个与 \(\max_jv_\ell(i-s_j)\) 成正比的项，\(s_j\) 是至多 \(R\) 个中心（[[window-theorem-w]]）。这正是上面“中心”的形状，只是代码不把中心等同于特征幂级数的零点，而把它们当作陈述中的数据。至多 \(R\) 个中心给出至多 \(R\) 个例外扭；窗口引理选出的窗口使这些扭在窗口上都很小（不超过 \(x^\eta\)），它们再由有效有限性界处理（[[window-lemma]]、[[effective-finiteness-k]]）。中心的个数 \(R\) 必须与辅助素数 \(q,d\) 无关，Kida 公式是估计 \(\lambda\) 在扩张中如何变化的标准工具；代码用另一个论证得到这一一致性。

## 出处

- Washington 1997（\(\mathbb Z_p\) 扩张、\(\Lambda\) 模的结构定理、Iwasawa 定理、控制定理 \(A_n\cong X/\nu_{n,e_0}Y_{e_0}\)、\(\lambda\) 与 \(p\) 进 \(L\) 函数；控制定理只有一个素位分歧时的情形是第一版的 Prop. 13.22，经 paper-rubinstein-zeta §III.9.5 核对）；Iwasawa 1959、1973；Mazur 1972（Selmer 群的控制定理）；Kida 1980；Iwasawa 1981（Riemann–Hurwitz 公式）。
- 中心与 Iwasawa 理论的关系、代码中中心是数据：paper-rubinstein-zeta §III.9.4；paper-naskrecki-guide §6；paper-zhang-ihes §5.5。
- 代码中的塔模：alpoge-lean-archive：`src/Development/AutomorphicArithmetic/AutomorphicVarieties/GaloisLibrary/KummerTheory/Mk0IdMapCongr.lean`（`XDual`、`Dinf`、`Xinf`）；`src/Development/AutomorphicArithmetic/AutomorphicVarieties/NumberFieldTowers/XTwApplyApply.lean`（`IsTower`、`ShaD`、`Ye`）。
