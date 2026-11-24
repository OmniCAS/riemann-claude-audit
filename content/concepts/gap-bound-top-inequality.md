## 陈述

[[bookkeeping-lemma|簿记引理]]是关于一个抽象斜率记录的实数不等式：它的“素数和” \(S_u\) 只是记录中的一个数。要让它成为惰性素数上的和，必须把记录中的量与宿主的算术数据等同起来。这一页给出这个等同 (Id)，并由簿记引理与误差的吸收推出每个平移上的间隙界。

记号同 [[balance-identity]] 与 [[bookkeeping-lemma]]：算术数据 \((q,d,I_p,\sigma_p)\) 满足宿主事实 \((\mathrm{HF})_S\)，\(\ell\) 是非平凡特征上的常数，\(T\subseteq H\) 是顶的集合，\(a_\tau>0\) 是顶的权，\(w(u_0,j,\cdot)\colon\Phi\to(0,\infty)\) 是平移 \(u_0\) 处第 \(j\) 次提升的节点。斜率记录以基指标 \(u\) 为索引，每个 \(u\) 有平移 \(\operatorname{tr}(u)\in H\)、词集、顶 \(\iota\) 的权 \(a_\iota\)、\(m\) 次提升在 \(f\) 个位处的节点 \(w_{u,j,\rho}\)、Euler 常数的位置上的数 \(\gamma_D\)、常数 \(\lambda_1\) 与素数和 \(S_u\)。

定义（识别假设 (Id)）。称记录与算术数据由**识别假设**（identification hypothesis）联系，如果有双射 \(e_T\colon\{\text{顶}\}\to T\) 与 \(e_P\colon\{1,\dots,f\}\to\Phi\)，使得

(Id1) \(a_\iota=a_{e_T(\iota)}\)；

(Id2) \(w_{u,j,\rho}=w\bigl(\operatorname{tr}(u),j,e_P(\rho)\bigr)\)；

(Id3) \(\gamma_D=\gamma\)；

(Id4) \(\lambda_1=\operatorname{Re}\ell(\chi_C)\)；

(Id5) \(S_u=\sum_{\tau\in T}\sum_{j=1}^m\mathrm{ASK}\bigl(a_\tau,\tau,w(\operatorname{tr}(u),j)\bigr)\)。

平移 \(u_0\) 处的**间隙**是
\[
\operatorname{gap}(u_0)=\sum_{\tau\in T}\sum_{j=1}^m\bigl(\mathrm{ASK}-\operatorname{Re}\mathrm{MAIN}\bigr)\bigl(a_\tau,\tau,w(u_0,j)\bigr)=\sum_{\tau\in T}\sum_{j=1}^m\operatorname{Re}\mathrm{De}\bigl(a_\tau,\tau,w(u_0,j)\bigr),
\]
第二个等号是平衡恒等式。

定理（间隙界）。设 (Id) 成立；记录对每个 \(u\) 满足簿记引理的十一条假设 (H1)–(H11)；[[three-error-shapes]] 命题 1 的误差窗口与“\(x\) 足够大”的条件成立，常数为 \(e_D,e_L,K,c_F,e_K\)；并且
\[
B_0\le2nmb\,x^{\varepsilon},\qquad N_c\le\frac{|T_2|\,kb\,x^{2\varepsilon}}{n^2}.
\]
则对每个基指标 \(u\)，
\[
\operatorname{gap}(\operatorname{tr}u)\le x^{(e_D+e_L+3)\varepsilon}\,\mathcal B,\qquad \mathcal B=N_Ta\Bigl(1+\frac{m^2}k\Bigr)+m\Bigl(2nmb\,x^{\varepsilon}+\frac{|T_2|\,kb\,x^{2\varepsilon}}{n^2}\Bigr).
\]

## 证明

第一步，主项。由 \(\mathrm{MAIN}\) 的定义（[[balance-identity]]），
\[
\sum_{\tau,j}\operatorname{Re}\mathrm{MAIN}\bigl(a_\tau,w(u_0,j)\bigr)=\sum_{j=1}^m\sum_\tau a_\tau\Bigl(\log a_\tau-1-\gamma+\operatorname{Re}\ell(\chi_C)-\frac1f\sum_{\rho\in\Phi}\log w(u_0,j,\rho)\Bigr).
\]
由 (Id1)–(Id4)，取 \(u_0=\operatorname{tr}u\)，右边就是记录的主项 \(\mathrm{Main}_u\)（[[main-term-cancellation]] 的命题 1）：\(e_T\) 与 \(e_P\) 是双射，所以对顶与对位处的求和只是换了指标。

第二步，素数和。由 (Id5)，\(\sum_{\tau,j}\mathrm{ASK}=S_u\)，所以 \(\operatorname{gap}(\operatorname{tr}u)=S_u-\mathrm{Main}_u\)。

第三步，簿记引理给出 \(S_u\le\mathrm{Main}_u+\mathcal R\)，\(\mathcal R\) 是八项误差之和。

第四步，[[three-error-shapes]] 命题 1 给出 \(\mathcal R\le x^{(e_D+e_L+3)\varepsilon}\mathcal E\)，\(\mathcal E=N_Ta(1+m^2/k)+m(B_0+N_c)\)；由 \(B_0\) 与 \(N_c\) 的界，\(\mathcal E\le\mathcal B\)。

## 例子

\(H\) 平凡、一个顶、一次提升、一个节点 \(w=1\) 时，间隙就是 \(w(G-G_\chi)(a/w)\)（[[inert-prime-identity]]）。\(d=7\)、\(a=10^4\)：素数和 \(76493.871\)，主项 \(76487.604\)，间隙 \(6.267\)。

(Id4) 的分量不能放松。在 [[balance-identity]] 的 \(\zeta\) 表中（\(q=3\)，\(d=23\)，\(a=10^4\)），取正确的 \(\ell(\chi_C)=\frac{L'}L(1,(\tfrac\cdot{23}))=-0.42212\) 时 \(\mathrm{ASK}-\mathrm{MAIN}=17.152\)；若记录中的 \(\lambda_1\) 取 \(0\)，主项增加 \(0.42212\,a=4221.2\)，“间隙”变成 \(-4204.1\)。一般地，\(\lambda_1\) 偏离 \(\operatorname{Re}\ell(\chi_C)\) 时间隙多出 \((\operatorname{Re}\ell(\chi_C)-\lambda_1)\,mA\)，除以样本的总权重后是 \(x\) 的量级。

## 在本问题中的作用

间隙界是记账与特征平均之间的接口：它对 \(A_0\) 的每个元素使用，然后[[core-inequality|核心不等式]]对平移与顶平均，在 Fourier 一侧孤立出 \(G_{\operatorname{cyc}\psi}(x)\)（[[window-inequality-at-point]]）。指数账目中的第一项 \((e_D+e_L+3)\varepsilon\) 在这里产生（[[three-error-shapes]]）。

证明是代入，没有新的数学；重量全在假设上。(Id5) 是素数唯一进入记录的地方。如果记录直接把 \(S_u\) 定义为算术和，(Id5) 成为同义反复，内容就转移到簿记引理的假设 (H8a)，即 (A1)：实际的格在惰性位处的增益支配截断信用之和（[[seven-inequalities]]）。识别的另一部分是把宿主域的位处与 \(\mathcal G\) 的元素等同、并让第 \(j\) 次提升在编码为 \(g\) 的位处的节点等于 \(w(u_0,j,g)\)；它是联系链条件的一部分（[[tied-chain-condition]]），这条路线声称实际的提升链满足它。

## 出处

- paper-adriazola-route §7.4（组装的第一个陈述），§4.1（记账），§9.2 末段（节点与位处的等同）。
- paper-jaswal-zenodo §3.5，§3.7。
- paper-rubinstein-zeta §III.9（损失项与格的指数缺陷的等同在所读的声明中未建立）。
- alpoge-lean-archive：`Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean`（`IdentU`，即 (Id1)–(Id5)；`gapA`；`BNBoundsU`）；`Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChTop.lean`（`Deduction.ch_top`，即定理；`ch_top_main_eq`，即第一步）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/LevelOfCongruence.lean`（`each_unit_bound_statement`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean`（`errX5at_le`）；`Formalism/SizeWindowBrackets/ErrorFormsWeakWindowsFalse.lean`（`errorBracketSizeWindows`、`ErrWindows`、`LargeX`、`CErr`）。
