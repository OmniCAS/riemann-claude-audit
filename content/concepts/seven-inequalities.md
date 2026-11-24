## 陈述

提升链的目标格的斜率有两个估计：一个来自有限位处的可除性，一个来自阿基米德侧的大小。记账把这两侧写成七个关于实数的不等式，并证明它们推出惰性素数上的和不超过一个显式的主项加误差。先固定记账中的量。

### 记账中的量

设 \(\mathbb L\) 是包含宿主域的全复 Galois 数域（系数域）。对 \(\mathbb L\) 的有限位 \(w\)，记 \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\)，\(e_w\) 为 \(w\) 在其下素数上的分歧指数，
\[
\sigma(w,y)=2\ell_we_w\,y .
\]
斜率取规范化斜率 \(\mu=2\widehat\mu\)（[[normalised-slopes]]），它用平方范数度量大小（[[column-chain]] 的命题 2、3）。

引理 1（有限位处的修改）。设 \(N\) 是 \(\mathcal O_{\mathbb L}\) 格，\(\mathfrak p_w\) 是 \(w\) 的素理想，\(k\) 是整数。则 \(\mu(\mathfrak p_w^{-k}N)=\mu(N)+2k\ell_w=\mu(N)+\sigma(w,k/e_w)\)，与秩无关。特别地，在 \(p\) 之上的全部位处同时乘以 \(p^{-y}\)，斜率增加 \(2y\log p\)。

一组记账数据由下列量组成。词的有限集 \(W\)（[[words-and-codes]]）；对每个词 \(u\)，权 \(d_u>0\)（\(N_u\) 的秩）、水平 \(T_u>0\)、除过的格 \(N_u\) 的斜率 \(\mu^N_u\)、基格 \(M_u\) 的斜率 \(\mu^M_u\)、周期配对 \(B_u\colon N_u\times R\to\mathbb L\) 的高度 \(h_u\)（[[height-of-linear-map]]）；目标格 \(R\) 的对偶 \(R^\vee\) 的斜率 \(\mu_C\)；顶 \(\tau\) 的权 \(a_\tau>0\)（\(1\le\tau\le N_T\)），\(A=\sum_\tau a_\tau\)；第 \(j\) 次提升在 \(f\) 个位处的节点 \(w_{j\rho}>0\)（\(1\le j\le m\)，\(1\le\rho\le f\)）；三个有限位上的和
\[
\Phi=\sum_{j=1}^m\sum_w\sigma\bigl(w,F_j(w)\bigr),\qquad E_u=\sum_{j=1}^m\sum_w\sigma\bigl(w,E_{u,j}(w)\bigr),\qquad \Gamma=\sum_w\sigma\Bigl(w,\sum_{j=1}^m\operatorname{gain}_j(w)-\omega(w)\Bigr),
\]
其中 \(\operatorname{gain}_j(w)\) 是第 \(j\) 次提升在 \(w\) 处赢得的可除指数，\(\omega(w)\) 是一个余长度项；实数 \(v>0\)、\(g\)、\(\lambda_1\)，以及
\[
\log\Omega=\gamma+\log\frac\pi v-\lambda_1,\qquad \operatorname{ph}(y)=y\log y-y ;
\]
最后是惰性素数上的和 \(S=\sum_\tau \sum_j\mathrm{ASK}(a_\tau,\tau,w_j)\)（[[balance-identity]] 中的局部超出量）。这一页的 \(\Phi\) 是有限位上的和，不是 CM 型。\(\operatorname{ph}(a)\) 与 \(\log a!\) 只差低阶项。

### 定理

定理（记账）。设 \(m,f,N_T\ge1\) 是整数，\(W\) 非空，\(e_1,\dots,e_7\) 是实数，并且对每个 \(u\in W\)：
\[
\begin{array}{ll}
\text{(A1)} & S\le\Gamma+e_1,\\[2pt]
\text{(A2)} & \mu^M_u+\Gamma+\Phi-E_u-e_2\le\mu^N_u,\\[2pt]
\text{(A3)} & \dfrac{\sum_{u'}d_{u'}(\mu^N_{u'}-h_{u'})}{\sum_{u'}d_{u'}}-e_3\le\mu_C,\\[2pt]
\text{(A4)} & \mu_C+h_u-\Phi\le\sum_\tau \bigl(m\operatorname{ph}(a_\tau)-m\,a_\tau\log\Omega-a_\tau\log T_u\bigr)+e_4,\\[2pt]
\text{(A5)} & E_u\le mAg+e_5,\\[2pt]
\text{(A6)} & \log T_u\ge\sum_{j=1}^m\dfrac1f\sum_{\rho=1}^f\log\dfrac{w_{j\rho}v}\pi+mg-e_6,\\[2pt]
\text{(A7)} & \mu^M_u\ge-e_7 .
\end{array}
\]
则
\[
S\le\sum_{j=1}^m\sum_{\tau=1}^{N_T}a_\tau\Bigl(\log a_\tau-1-\gamma+\lambda_1-\frac1f\sum_{\rho=1}^f\log w_{j\rho}\Bigr)+e_1+e_2+e_3+e_4+e_5+Ae_6+e_7 .
\]
若 \(e_2,e_4,e_5,e_6,e_7\) 依赖于 \(u\)，结论在把它们换成对 \(u\) 的加权平均 \(\langle e_i\rangle=\sum_ud_ue_{i,u}/\sum_ud_u\) 之后仍然成立。

右边的双重和称为**主项**，记作 \(\mathrm{Main}\)。

## 证明

引理 1。\(\mathfrak p_w^{-k}N/N\cong(\mathcal O_{\mathbb L}/\mathfrak p_w^{k})^{\operatorname{rk}N}\) 有 \(N(w)^{k\operatorname{rk}N}\) 个元素，所以 Arakelov 次数增加 \(k\operatorname{rk}N\log N(w)\)（[[arakelov-degree]]），Bost 规范化的斜率 \(\widehat\mu=\widehat\deg/([\mathbb L:\mathbb Q]\operatorname{rk})\) 增加 \(k\log N(w)/[\mathbb L:\mathbb Q]=k\ell_w\)，\(\mu=2\widehat\mu\) 增加 \(2k\ell_w\)。在 \(p\) 之上，乘以 \(p^{-y}\) 就是在每个 \(w\mid p\) 处取 \(k=e_wy\)，而 \(\sum_{w\mid p}e_wf_w=[\mathbb L:\mathbb Q]\)，\(\log N(w)=f_w\log p\)，所以总增量是 \(2y\log p\)。

定理。记 \(\langle X\rangle=\sum_ud_uX_u/\sum_ud_u\) 为对 \(W\) 的加权平均；\(W\) 非空且权为正，所以这是凸组合，保持不等式，平均常数不变；证明中不用误差的符号。

第一步，增益夹在两个斜率之间。由 (A2)，\(\Gamma\le\mu^N_u-\mu^M_u-\Phi+E_u+e_2\)；由 (A7)，\(-\mu^M_u\le e_7\)。所以对每个 \(u\)
\[
\Gamma\le\mu^N_u-\Phi+E_u+e_2+e_7 .
\]

第二步，对词平均并用框架不等式。取加权平均，写 \(\mu^N_u=(\mu^N_u-h_u)+h_u\)，再用 (A3)：
\[
\Gamma\le\langle\mu^N-h\rangle+\langle h+E\rangle-\Phi+e_2+e_7\le\mu_C-\Phi+\langle h+E\rangle+e_2+e_3+e_7 .
\]

第三步，高度相消。记 \(R_u\) 为 (A4) 的右边（含 \(e_4\)）。对 (A4) 取加权平均，\(\mu_C+\langle h\rangle-\Phi\le\langle R\rangle\)。代入上式，\(\langle h\rangle\) 与 \(\Phi\) 都消去：
\[
\Gamma\le\langle R+E\rangle+e_2+e_3+e_7 .
\]

第四步，水平与局部项相消。由 (A5) 与 (A6)，并因为 \(A\ge0\)，
\[
\begin{aligned}
R_u+E_u&\le m\sum_\tau a_\tau\bigl(\log a_\tau-1-\log\Omega\bigr)-A\log T_u+mAg+e_4+e_5\\
&\le\sum_{j=1}^m\sum_\tau a_\tau\Bigl(\log a_\tau-1-\log\Omega-\frac1f\sum_\rho\log\frac{w_{j\rho}v}\pi\Bigr)+e_4+e_5+Ae_6 .
\end{aligned}
\]
第一行用了 \(m\operatorname{ph}(a_\tau)-ma_\tau\log\Omega=ma_\tau(\log a_\tau-1-\log\Omega)\)；第二行中 (A6) 的 \(mg\) 乘以 \(-A\) 正好抵消 \(mAg\)，而 \(m\sum_\tau =\sum_{j=1}^m\sum_\tau \)。最后
\[
-\log\Omega-\log\frac v\pi=-\gamma-\log\frac\pi v+\lambda_1-\log\frac v\pi=-\gamma+\lambda_1,
\]
所以双重和就是 \(\mathrm{Main}\)，\(v\) 也消去了。

第五步，由增益到素数和。(A1) 给出 \(S\le\Gamma+e_1\le\mathrm{Main}+e_1+e_2+e_3+e_4+e_5+Ae_6+e_7\)。误差依赖于 \(u\) 时，上面每一步都只通过加权平均用到 (A2)、(A4)–(A7)，所以换成 \(\langle e_i\rangle\) 即可。

## 例子

一组使每个不等式都取等号的数据。取 \(m=f=N_T=1\)，一个词，\(a=100\)，\(w=2\)，\(v=\pi\)，\(\lambda_1=0\)，全部 \(e_i=0\)，并取 \(h=50\)、\(\Phi=30\)、\(g=1\)。则 \(\log\Omega=\gamma\)，\(\operatorname{ph}(100)=360.5170\)。
\[
\begin{array}{ll}
\text{(A6)} & \log T=\log2+1=1.693147\\
\text{(A5)} & E=mAg=100\\
\text{(A4)} & \mu_C=\operatorname{ph}(100)-100\gamma-100\log T-h+\Phi=360.5170-57.7216-169.3147-50+30=113.4807\\
\text{(A3)} & \mu^N=\mu_C+h=163.4807\\
\text{(A7)} & \mu^M=0\\
\text{(A2)} & \Gamma=\mu^N-\mu^M-\Phi+E=163.4807-30+100=233.4807\\
\text{(A1)} & S=\Gamma=233.4807
\end{array}
\]
而主项 \(100(\log100-1-\gamma-\log2)=233.4807\)。高度 \(h\)、有限位的和 \(\Phi\) 与水平中的 \(g\) 都没有留在结论里：换成 \(h=\Phi=g=0\)，同样得到 \(\Gamma=233.4807\)。定理在等号情形不损失任何东西；全部损失都在 \(e_1,\dots,e_7\) 里。

\(S\) 取二次情形的局部超出量时（宿主为 \(\mathbb Q(\sqrt{-q},\sqrt{-d})\)，每个位处节点相同），由[[inert-prime-identity|惰性素数恒等式]]，\(S-\mathrm{Main}=\sum_{j,\tau}w_j\bigl(G-G_\chi\bigr)(a_\tau/w_j)\)（取 \(\lambda_1=\frac{L'}L(1,\chi)\)）。定理于是成为 \(G-G_\chi\) 在各节点处取值的加权和的上界（[[main-term-cancellation]]）。

## 在本问题中的作用

定理本身只是实数之间的加权平均与代入，在这里完整证明；引理 1 是 Arakelov 次数的经典计算。抽象地看这七个不等式没有内容，内容全在于其中的数是一条真实的 theta 提升链的格不变量。这条路线声称在后面各部对实际的格证明它们；在这里它们是接口陈述中的假设（[接口陈述与联系数据的存在](#/book/x-interface)）：

1. (A1) 损失：惰性素数处的局部超出量至多比增益多出显式的损失，即增益在每个惰性位处支配截断信用之和（[损失与 Hecke 算子的非退化](#/book/i-loss)，[[link-condition-lg]]）。
2. (A2) 除过的格的斜率：\(N_u\) 的斜率比基格多出增益与局部项，这是引理 1 对除过的格的应用（[[divisibility-link-condition]] 的引理 2）加上余长度的估计；其中的增益是闭公式定义的数，不用提升的可除性（[损失与 Hecke 算子的非退化](#/book/i-loss)，[[hecke-nondegeneracy]]）。
3. (A3) 框架定理：周期配对是整的，\(B_u(N_u)\subset R^\vee\)，并对全部词满足一个平均的斜率不等式，形式上是 [[bost-slope-inequality]] 的平均（[近正交与框架定理](#/book/a-frame)，[[frame-theorem]]）；整性来自惰性素数处 theta 核的可除性（[惰性素数处的增益](#/book/i-gain)），配对 \(B_u\) 等于一个非零常数乘以与一个 Poincaré 级数的内积（[[bessel-identity]]），这由 theta 积分的恒等式推出（[沿链的 seesaw 恒等式](#/book/w-seesaw)）；在 [[column-chain]] 的假设 (W) 之下，它读作 Bessel 周期。
4. (A4) 高度与目标：配对的阿基米德大小至多是 \(m\) 倍接近 \(\sum_\tau \log\Gamma(a_\tau)\) 的量，用 CM 周期度量，连同目标格斜率的上界（[周期映射的高度与 CM 周期](#/book/a-heights)，[尖点形式格的协体积](#/book/a-covolume)）。\(\operatorname{ph}(a_\tau)\) 前的因子 \(m\) 是 \(m\) 次提升各在周期映射的高度中贡献一份；误差 \(e_4\) 中扭位处的损失由 Tate–Shafarevich 群的窗口界控制（[Tate–Shafarevich 群的窗口界](#/book/gal-sha)）。
5. (A5)–(A7) 局部项、水平与基格的簿记，由记录的构造提供（[整结构与记录](#/book/w-records)）。

乘积公式于是迫使有限位的增益，连同素数和，低于阿基米德的大小。在形式化的陈述中，增益 \(\operatorname{gain}_j(w)\) 是由闭公式定义的数；增益的链接条件（[[link-condition-lg]]）给出 (A1) 所需的增益下界与 (A2) 中的余长度界，它在最终路径上是在全部核映射取零的情形下证明的，所以 (A1)、(A2) 都不用赋值估计。提升的可除性只通过整性 \(B_u(N_u)\subset R^\vee\) 进入，它与 (A4) 一起出现在同一个接口陈述中 {{status:code-review}}。

记账的完整形式（十一条假设与显式的误差）是[[bookkeeping-lemma|簿记引理]]；主项与素数和的主项相消见 [[main-term-cancellation]]；误差的大小与指数 \(\tfrac12\) 见 [[three-error-shapes]]。对 \(\zeta\) 的情形，可以把整个记账写成一条“可除性对大小”的主不等式 (M)：对平移、顶与提升平均后，宿主表中的素数和减去它的中心化主项不超过 \(x^{C\varepsilon}(x/m+xm/k+m+k/n^2)\) 乘以样本的总权重；在那种写法中 (M) 是作为输入引用的，没有常规证明 {{status:unverified}}。

## 出处

- paper-adriazola-route §1（Result 2），§4.1 Proposition 4.1 及其证明、其后对七条假设在归档中名字的说明，§4.5（式 (4.14)、(4.15)：有限位处修改的次数公式），§6（R1–R4）。
- paper-rubinstein-zeta §I.5（主不等式 (M)），§I.7（(M) 的来源），§III.7。
- paper-zhang-ihes §4（用自守周期界定素数幂的和）。
- alpoge-lean-archive：`Formalism/RankGapBounds/MeanBoundSecondForm.lean`（`Consts`、`Data`、`ph`、`wmean`、`Data.logOm`、`Data.Main`、`Data.DIV`、`Data.Slopes`、`Data.SlopeIneq`）；`Formalism/SizeWindowBrackets/QuotientSlopeBoundsWith.lean`（`QuotientSlopeBoundsWith`、`EComp5`、`Count5`、`LossBounds`、`PointwiseBoundVariant`）；`Formalism/SizeWindowBrackets/SChain.lean`（`SizeData₂`）；`Formalism/SizeWindowBrackets/ChainSlopeWindows/LevelOfCongruence.lean`（`each_unit_bound_statement`）；`Formalism/SharpRestriction/GlobalTheoremInputs.lean`（`LinkDIV_at`、`LinkMu`、`LinkG`）。
