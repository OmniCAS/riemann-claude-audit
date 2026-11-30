记账把链给出的格数据换成惰性素数上一个和的上界：七个实数不等式，经过加权平均与代入，给出“和不超过主项加误差”，而主项与惰性素数恒等式的主项逐项相消。剩下的误差有四种形状，其中两种在链长 \(m\approx\sqrt x\) 处平衡，这就是指数 \(\tfrac12\) 的来源。

## 七个不等式

记 \(\mathrm{ph}(y)=y\log y-y\)。整数 \(m\) 是链长，\(f\) 是一次提升贡献的节点个数。

定理（记账）。设 \(a_1,\dots,a_{N_T}>0\)，\(A=\sum_ta_t\)；\(w_{j\rho}>0\)（\(1\le j\le m\)，\(1\le\rho\le f\)）；\(v>0\)，\(\lambda_1,g\in\mathbb R\)，\(\log\Omega=\gamma+\log(\pi/v)-\lambda_1\)。对有限集 \(W\) 中的 \(u\)，设 \(d_u,T_u>0\)，\(\mu^N_u,\mu^M_u,h_u,E_u\in\mathbb R\)。设 \(\mu_C,\Phi,\Gamma,S\in\mathbb R\)，\(e_1,\dots,e_7\ge0\)，并且对每个 \(u\)：
\[
\begin{aligned}
\text{(A1)}\quad S&\le\Gamma+e_1,\\
\text{(A2)}\quad \mu^M_u+\Gamma+\Phi-E_u-e_2&\le\mu^N_u,\\
\text{(A3)}\quad \frac{\sum_{u'}d_{u'}(\mu^N_{u'}-h_{u'})}{\sum_{u'}d_{u'}}-e_3&\le\mu_C,\\
\text{(A4)}\quad \mu_C+h_u-\Phi&\le\sum_t\bigl(m\,\mathrm{ph}(a_t)-m\,a_t\log\Omega-a_t\log T_u\bigr)+e_4,\\
\text{(A5)}\quad E_u&\le mAg+e_5,\\
\text{(A6)}\quad \log T_u&\ge\sum_j\frac1f\sum_\rho\log\frac{w_{j\rho}v}\pi+mg-e_6,\\
\text{(A7)}\quad \mu^M_u&\ge-e_7.
\end{aligned}
\]
则
\[
S\le\sum_{j=1}^m\sum_ta_t\Bigl(\log a_t-1-\gamma+\lambda_1-\frac1f\sum_\rho\log w_{j\rho}\Bigr)+e_1+e_2+e_3+e_4+e_5+Ae_6+e_7
\]
{{status:reconstruction}}。

证明：记 \(\langle X\rangle\) 为对 \(W\) 按 \(d\) 加权的平均。由 (A2) 与 (A7)，\(\Gamma\le\mu^N_u-\Phi+E_u+e_2+e_7\)；取平均并用 (A3)，得 \(\Gamma\le\mu_C-\Phi+\langle h+E\rangle+e_2+e_3+e_7\)。对 (A4) 取平均得 \(\mu_C-\Phi\le\langle R-h\rangle\)，\(R_u\) 是 (A4) 的右边，于是高度相消：\(\Gamma\le\langle R+E\rangle+e_2+e_3+e_7\)。由 (A5) 与 (A6)，\(R_u+E_u\) 中的 \(mAg\) 相消，而 \(-\log\Omega-\log(v/\pi)=-\gamma+\lambda_1\)。最后用 (A1)。

读法。\(S\) 是惰性素数上的采样和，即节点 \(w=w_{j\rho}\) 处斜坡 \(2\log p\,(a/p^i-w)_+\) 的和；\(\Gamma\) 是可除性带来的增益。(A1) 说素数和不超过 \(m\) 次提升在有限位上的总增益，至多差一个损失；(A2) 说除过之后的格 \(N_u\) 的斜率比基格高出这个增益，至多差局部项；(A3) 是框架定理：配对是整的，\(B_u(N_u)\subset R^\vee\)，并且对它们有一个平均的斜率不等式；(A4) 是配对 \(B_u\) 的 Bost 不等式，高度沿链计算，再加上目标格斜率的上界；(A5)–(A7) 是局部项、水平与基格的簿记。由惰性素数恒等式（[新的整数](#/expert-integer)）取 \(w=w_{j\rho}\)，右边正是 \(S\) 的主项：\(a_t\log a_t\) 项、线性项与 \(\lambda_1=\operatorname{Re}\frac{L'}{L}(1,\chi)\) 项都恰好相消。剩下的是各节点处 \(w(G-G_\chi)(a/w)\) 的采样和，被误差界住。这是一个差，判据不能直接接受它（[要证明的不等式](#/expert-criterion)）；对宿主域的特征平均把它的所有二次子域的惰性素数上的和变成正组合 \(G_{\operatorname{cyc}\psi}\) 加上辅助扭（[控制损失的输入](#/expert-inputs)）。这就是[数域上的零点对极点](#/expert-bost)一页所要求的精确到一次项，也是 CM 周期必须取 Chowla–Selberg 平均、而不能是随便一个周期的原因。

代码把簿记写成十个不等式（另加一条正性条件），并证明它们推出素数和的界（[[bookkeeping-lemma]]）{{status:reconstruction}}。(A1)–(A7) 各是这十个不等式中七个的一侧：例如 (A5) 是 \(|E_u-mAg|\le c\,mB_0\) 的上半，(A6) 是 \(\log T_u\) 的下界，(A3) 就是框架定理本身。另一侧以及其余三个不等式只用来界住 \(e_2\) 与 \(e_3\)，它们在代码中是显式的量；这种压缩的出处见页末。

## 误差与平衡

把构造中的大小代进去之后，代码用一个括号界住全部误差：
\[
e_1+\dots+e_5+Ae_6+e_7\le x^{(e_D+e_L+3)\varepsilon}\mathcal B,\qquad\mathcal B=N_Ta\bigl(1+\tfrac{m^2}k\bigr)+m(B_0+N_c),
\]
其中 \(B_0=fmb\,x^\varepsilon\)，\(N_c=|T_2|\,k\,b\,x^{2\varepsilon}/n^2\)；\(a\le2xb\) 是权重，\(b=e^L\) 是节点，\(L=x^\varepsilon\)，\(k\) 是基群的秩，\(n=|H|\) 是列数，\(T_2\) 是厚集（[[three-error-shapes]]）{{status:reconstruction}}。

除以样本的总权重 \(N_Tmb\) 是初等的，只要用上构造的参数条件：\(a\le2xb\)；\(f\le2n\)，从而 \(B_0\le2nmb\,x^\varepsilon\)；\(N_T\ge\tfrac12x^{-\varepsilon/8}n\)，从而 \(f/N_T\le4x^{\varepsilon/8}\)；\(|T_2|\le n\)；以及 \(xm\le k\le n^2x^{1/2-\varepsilon}\)。这些条件是构造的参数条件，在代码中都有陈述（[[rank-scale-relation]]）{{status:definition}}。用上它们，括号的四项变成
\[
\frac{N_Ta}{N_Tmb}\le\frac{2x}m,\qquad\frac{N_Tam^2}{kN_Tmb}\le\frac{2xm}k,\qquad\frac{mB_0}{N_Tmb}\le4m\,x^{9\varepsilon/8},\qquad\frac{mN_c}{N_Tmb}\le\frac{k\,x^{2\varepsilon}}{nN_T}
\]
{{status:reconstruction}}。

- 第一项是链两端的一次性代价，被增益的 \(m\) 次收取分摊。
- 第三项是每一步的预算，在 \(m\) 步上累加；它关于 \(m\) 是线性的，因为 \(f/N_T\) 在差 \(x^{O(\varepsilon)}\) 的意义下有界。
- 第二项是 \(O(1)\)，因为 \(k\ge xm\)。
- 第四项是 \(O(x^{1/2+O(\varepsilon)})\)，因为 \(|T_2|\le n\)，\(k\le n^2x^{1/2-\varepsilon}\)，\(N_T\ge\tfrac12x^{-\varepsilon/8}n\)。

括号是从代码中读出的，除法在正文中给出。第一项与第三项在
\[
m\approx\sqrt x
\]
处平衡，两者都在差 \(x^{O(\varepsilon)}\) 的意义下等于 \(x^{1/2}\)。代码取 \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\)，\(\delta_1=x^{-\varepsilon/8}\)，即 \(m\asymp x^{1/2-\varepsilon/16}\)。最后的指数账如下。核心不等式除以的不是 \(N_Tmb\)，而是特选样本的权重 \(N_Tmb\,\delta_2/2\)，其中 \(\delta_2=|T_2|/n\ge x^{-\varepsilon}\)。由上面的四个界与链长的范围，四项之和至多 \(13x^{1/2+9\varepsilon/8}\)；再除以 \(\delta_2/2\)，多出至多 \(2x^\varepsilon\) 的因子。因为 \(3+\tfrac98+1<6\)，对大的 \(x\) 有 \(x^{(e_D+e_L+3)\varepsilon}\mathcal B\le\tfrac{10}{13}x^{1/2+(e_D+e_L+6)\varepsilon}\cdot N_Tmb\,\delta_2/2\)；核心不等式的其余误差项至多再加 \(\tfrac3{13}x^{1/2+(e_D+e_L+6)\varepsilon}\)。保留特征的组合于是至多是 \(x^{1/2+(e_D+e_L+6)\varepsilon}\) 加上辅助扭，后者至多 \(4o\,x^{1/2+\varepsilon}\)；当 \(x^\varepsilon\ge1+4o\) 时合计不超过 \(x^{1/2+(e_D+e_L+7)\varepsilon}=x^{1/2+9\varepsilon}\)（[[core-inequality]]）{{status:reconstruction}}。

这就是[模板](#/expert-stepanov)中的平衡 \(\ell+2gq/M\)，\(m\) 代替 \(M\)，\(x\) 代替 \(q\)。差别在于：Stepanov 的重数每一阶几乎不花代价，而每次提升的代价是 \(x^{O(\varepsilon)}\)。所以对每个 \(\varepsilon\)，指数是 \(\tfrac12+O(\varepsilon)\) 而不是 \(\tfrac12\)，带窗口的判据也必须允许每个 \(\varepsilon>0\)。

各份文本在 \(x/m\) 与 \(m\) 两项上一致，其余各项写法不同；有的只写三种形状，并带一个 \(\log x\) 的幂作为因子，而在代码中这个因子是 \(L=x^\varepsilon\)，被吸收进 \(x^{O(\varepsilon)}\)。这里与正文都按代码的括号写成四种形状（[[three-error-shapes]]）；各份文本的写法见页末。

## 指数三分之二

公告说，第一次记账逐次计算每次提升的代价，先验地只能停在指数 \(\tfrac23\)，必须“除”一次。流传的解释有三种，彼此不相容。

1. 若每次提升的代价是 \(x^\delta\) 而不是 \(x^{c\varepsilon}\)，误差 \(x/m\) 与 \(mx^\delta\) 在 \(m=x^{(1-\delta)/2}\) 处平衡，指数是 \(\tfrac{1+\delta}2\)；\(\delta=\tfrac13\) 时是 \(\tfrac23\)。
2. 若第二种误差是 \(m^2\) 而不是 \(m\)，平衡在 \(m=x^{1/3}\) 处，指数是 \(\tfrac23\)。
3. 论坛上一份借助 AI 的解读把它归于逐次支付每次提升的整性代价，补救是为所有列取一个公共的整格并控制交叉项。它所引的声明经另一位参与者检查，都不在证明的依赖中。

逐行读代码的各份重构都没有在代码中找到这第一次记账。这里只把这个数当作例子，说明三种解释共有的一点：指数由链的总代价怎样随 \(m\) 增长决定。指数是 \(\tfrac12\)，因为这个代价关于 \(m\) 是线性的，常数是 \(x^{O(\varepsilon)}\)；它为什么是线性的，见[提升链给出的重数](#/expert-chain)。这一节是解释，不是代码中的陈述。

## 书中对应的章节

- [七个不等式与指数二分之一](#/book/c-accounting)：[[seven-inequalities]]、[[bookkeeping-lemma]]、[[bookkeeping-lemma]]、[[main-term-cancellation]]、[[three-error-shapes]]、[[three-error-shapes]]、[[three-error-shapes]]。
- 链长与秩：[theta 提升链](#/book/c-chain)，[[rank-scale-relation]]、[[rank-scale-relation]]。
- 从记账到单点处的窗口不等式：[超出量与单点处的界](#/book/x-excess)，[[core-inequality]]、[[window-inequality-at-point]]；尺度上的数据：[宿主域与窗口各尺度上的数据](#/book/h-hosts)。
- 思想的概述：[[iterated-lifts-multiplicity-idea]]；误差随链长变化的图：[用 theta 提升链代替重数](#/ideas-chain-slopes)。

## 出处

- 公告（alpoge-remark）时间线第 14 条（第一次记账停在 \(\tfrac23\)，必须“除”）。
- 主线论文（paper-adriazola-route）§4.1，Proposition 4.1 与式 (4.10)（七个不等式，即代码十个不等式的压缩；三种误差形状 \(x\ell/m\)、\(mx^{c\varepsilon}\)、\(x\ell m/k\)，\(\ell\) 是 \(\log x\) 的幂；第一种解释，即每步代价 \(x^\delta\) 时的指数，作者称之为自己的推算，并说在归档中没有找到对应）、§7.4（组装）。
- \(\zeta\) 情形导读（paper-rubinstein-zeta）§I.5–I.8（主不等式 (M)、式 (I.35)，误差写作 \(x/m+xm/k+m+k/n^2\)；第二种解释，即第二项为 \(m^2\) 的模型）。
- 代码地图导读（paper-jaswal-zenodo）§3.5（误差写作 \(x/m+m+\sqrt x\)，\(\sqrt x\) 来自扭过的斜坡与平均的素数定理估计；指数 \(\tfrac12+9\varepsilon\)）、§7 表 3 第 14 条（代码中没有找到 \(\tfrac23\)）。
- 文献归属笔记（paper-zhang-ihes）Lemma 6.1（指数写作 \((C+4)\varepsilon\)，\(C=e_D+e_L+3\) 时与代码一致）。
- 论坛上的 AI 解读与对它的检查：见[用 theta 提升链代替重数](#/ideas-chain-slopes)的出处。
- 归档（alpoge-lean-archive）：`SizeData₂`（十个不等式）与结论 `PointwiseBoundVariant`；`ErrX5at`、`errX5at_le`（误差括号）；`BNBounds`、`RestSize`（参数条件）；`AskMainBalance`（主项相消）。
- 数值：[计算一栏](#/computations?at=error-shapes)。
