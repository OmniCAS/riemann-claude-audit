## 定义

提升链底层的形式由每个无穷位处的一组整数与半整数描述；记账中的“词”是这些参数的一族小扰动。下面固定秩向量 \(k,m,t\)（[[rank-scale-relation]]），\(r=k+m-1\)。这一页里 \(t\) 只表示秩向量中的奇数，顶记作 \(\tau\)。

定义 1（Harish-Chandra 参数）。秩向量的一个 **Harish-Chandra 参数**由四组有理数组成：半整数 \(u_1,\dots,u_k\)，整数 \(v_1,\dots,v_{k-1}\)，整数 \(\beta_1,\dots,\beta_m\) 与 \(e_1,\dots,e_m\)，满足交错条件
\[
u_1>v_1>u_2>v_2>\dots>v_{k-1}>u_k>-\beta_1,
\]
以及间隔条件 \(e_j-\beta_j\ge\tfrac{t+3}2\)（\(1\le j\le m\)）、\(\beta_{j+1}-e_j\ge\tfrac{t+3}2\)（\(1\le j<m\)）。

命题 1。Harish-Chandra 参数的 \(2r+1\) 个数排成严格递减的序列
\[
u_1>v_1>u_2>\dots>v_{k-1}>u_k>-\beta_1>-e_1>-\beta_2>-e_2>\dots>-\beta_m>-e_m .
\]
把它们分成两组：\(\{u_1,\dots,u_k,-e_1,\dots,-e_m\}\) 有 \(r+1\) 个数，\(\{v_1,\dots,v_{k-1},-\beta_1,\dots,-\beta_m\}\) 有 \(r\) 个数；在这个序列中两组交替出现，以第一组开始，也以第一组结束。

参数与记账中的量相连。对每个顶 \(\tau\)，首尾两个分量由顶的权决定：\(u_1=a_\tau+\tfrac{k-1}2\)，\(u_k=-c_\tau-\tfrac{k-1}2\)，其中 \(a_\tau\) 是 \([a,\,a+a/(kx^{13})]\) 中的整数，\(c_\tau\ge b'\) 是整数，并且 \(\beta_1-c_\tau>\tfrac{k-1}2+3\)。第 \(j\) 次提升在一个位处的节点就是那里的 \(e_j\)；第 \(j\) 步的两个规范化指数是 \(e_j-\tfrac12N_{j-1}\) 与 \(e_j-\tfrac12N_j\)，相差 \(\tfrac{t+1}2\)（[[column-chain]]）。

定义 2（词与编码）。设基参数满足 \(v_l-v_{l+1}=4s\)（\(1\le l\le k-2\)）与 \(u_{l+1}=v_l-\tfrac12\)（\(1\le l\le k-2\)），\(s\) 是正整数。对二进制串 \(\gamma\in\{0,1\}^{k-2}\)，**词** \(\gamma\) 的参数把内部的分量 \(u_{l+1}\) 在 \(\gamma_l=1\) 时换成 \(u_{l+1}-s\)，其余分量不变。尺度 \(x\) 处的**词集** \(W\) 是一个有限集，带单射的**编码** \(W\to\{0,1\}^{k-2}\)，所以 \(|W|\le2^{k-2}\)；它的元素个数是
\[
|W|=\bigl\lceil C_0\Gamma_P^2/\sigma\bigr\rceil,\qquad x^{-C_F}/C_0^2\le\sigma\le x^{-C_F},
\]
其中 \(\Gamma_P\) 是阿基米德侧的常数，\(\log\Gamma_P=C_\Gamma\,m^5f\,x^{\varepsilon}\)。大小条件另外要求 \(|W|\le2^{k-3}\)。

命题 2。词的参数仍是 Harish-Chandra 参数，不同的词给出不同的参数。

## 证明

命题 1。交错条件给出 \(u_1>\dots>u_k>-\beta_1\)。由 \(e_j-\beta_j>0\) 得 \(-\beta_j>-e_j\)，由 \(\beta_{j+1}-e_j>0\) 得 \(-e_j>-\beta_{j+1}\)。序列的前 \(2k-1\) 项是 \(u_1,v_1,\dots,v_{k-1},u_k\)，交替地属于第一组与第二组；接下来是 \(-\beta_1,-e_1,\dots,-\beta_m,-e_m\)，交替地属于第二组与第一组。所以两组交替出现，首尾都是第一组。计数：\(k+m=r+1\) 与 \(k-1+m=r\)。

命题 2。只需检查被改动的 \(u_{l+1}\) 仍夹在 \(v_l\) 与 \(v_{l+1}\) 之间：\(v_l>v_l-\tfrac12-s=u_{l+1}-s\)，而 \(u_{l+1}-s-v_{l+1}=4s-\tfrac12-s=3s-\tfrac12>0\)。首尾分量 \(u_1,u_k\) 与 \(\beta,e\) 不变，所以其余条件照旧。\(\gamma\) 可以从参数读回：\(\gamma_l=1\) 当且仅当 \(u_{l+1}\ne v_l-\tfrac12\)。

## 例子

取 \(k=6\)，\(m=2\)，\(t=13\)，\(r=7\)；秩向量的条件 \(m+3\le k\)、\(k+m+4=12\le t\)、\(3m<t\) 都成立，间隔要求 \(\tfrac{t+3}2=8\)。取步长 \(s=1\)：
\[
v=(20,16,12,8,4),\qquad u=(25.5,\ 19.5,\ 15.5,\ 11.5,\ 7.5,\ -3.5),\qquad (\beta_1,e_1,\beta_2,e_2)=(7,15,23,31).
\]
这里 \(u_1=a_\tau+\tfrac52\) 对应 \(a_\tau=23\)，\(u_6=-c_\tau-\tfrac52\) 对应 \(c_\tau=1\)，而 \(\beta_1-c_\tau=6>\tfrac52+3\)。十五个数 \(25.5>20>19.5>16>15.5>12>11.5>8>7.5>4>-3.5>-7>-15>-23>-31\) 严格递减；第一组是 \(25.5,19.5,15.5,11.5,7.5,-3.5,-15,-31\)，第二组是 \(20,16,12,8,4,-7,-23\)，两者交替。词 \(\gamma=(1,0,1,0)\) 把 \(u_2\) 换成 \(18.5\)、\(u_4\) 换成 \(10.5\)，仍有 \(20>18.5>16\) 与 \(12>10.5>8\)。长度 \(k-2=4\) 的串有 \(16\) 个，而大小条件只允许至多 \(2^{k-3}=8\) 个词。

## 在本问题中的作用

词是记账中求平均的指标：每个词 \(u\) 带一个格 \(N_u\)，其秩 \(d_u\) 是加权平均的权，水平 \(T_u\) 与斜率进入[[seven-inequalities|七个不等式]]，框架定理（[[frame-theorem]]）对全部词一起作斜率估计，误差中有一项 \(\log|W|\)。词数必须达到 \(\Gamma_P^2x^{C_F}\) 的量级，而大小条件要求 \(\log|W|\le(k-3)\log2\)（单射编码本身只给出 \(|W|\le2^{k-2}\)），这把基秩推到 \(k\approx x^{9/2}\)（[[rank-scale-relation]]的命题 2）。

一种读法是：每个词对应最小酉群 \(U(X_0)\) 上一族自守形式中的一员，参数描述它在无穷位处的离散序列（[[discrete-series]]、[[harish-chandra-modules]]）。其中 \((u,v)\) 的交错是 \((U(k),U(k-1))\) 上一对离散序列参数的交错（\(k\) 为偶数，\(u\) 是半整数；\(k-1\) 为奇数，\(v\) 是整数），也就是 Gan–Gross–Prasad 意义下周期可以不为零的形状（[[bessel-periods]]）；整个序列混合了半整数 \(u_i\) 与整数 \(e_j\)，所以不是 \(U(r+1)\) 的参数。第 \(j\) 步把秩从 \(N_{j-1}\) 增加到 \(N_j=N_{j-1}+t+1\)，可读作在 Arthur 参数中加入一个 \(t+1\) 维的 Speh 型块（[[speh-representations]]、[[theta-towers-stable-range]]）。这些读法以 [[column-chain]] 中的假设 (W) 为前提，路线本身不使用这套词汇 {{status:unverified}}。

## 出处

- paper-adriazola-route §6（R3：指标 \(u\) 至多 \(2^{k-3}\) 个），§9.1（秩与 \(r=k+m-1\)）。
- paper-rubinstein-zeta §I.5（\(k=x^{9/2+O(\varepsilon)}\)）。
- alpoge-lean-archive：`Formalism/LocalRingCardinality/Params.lean`（`HCParam`、`factHCMono`、`sExp`、`sExp'`、`FactSShift`）；`Formalism/LocalRingCardinality/SpanPowerMembership/CodeRecordDiscriminantLevel.lean`（`hcLet`、`hcWord`、`hcLet_mid`、`card_word_le`）；`Formalism/LocalRingCardinality/DataParams₂.lean`（`wj`、`SizeData₂.aT_win`、`SizeData₂.top_u`、`SizeData₂.top_b`、`SizeData₂.Gam_eq`）；`Formalism/LocalRingCardinality/DataParams.lean`（`ParameterChoice'.words_le`、`ParameterChoice'.SgWin`）；`Formalism/SizeWindowBrackets/MatrixFamilyBoundsOfCardEqCeil.lean`（`WordCount`）。
