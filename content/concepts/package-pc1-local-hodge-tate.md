## 内容

### 数学内容

协体积界要求平均斜率的下界对水平一致（[[cusp-form-covolume-bound]]）。一致性来自好素数 \(p\) 处的一个精确恒等式。在嵌入 \(\tau\) 处，记万有阿贝尔概形的 Lie 代数与余切空间的 \(\tau\) 部分为 \(\mathrm{Lie}_\tau\)、\(\omega_\tau\)，Hodge–Tate 格为 \(W_\tau\)，Hodge–Tate 映射的像为 \(\omega^{\mathrm{HT}}_\tau\)，\(w=\zeta_p-1\)（于是 \(w^{p-1}\) 是 \(p\) 的单位倍）。整 Hodge–Tate 序列给出夹逼 \(\mathrm{Lie}_\tau\subseteq W_\tau\subseteq w^{-1}\mathrm{Lie}_\tau\)（[[abelian-varieties]]），恒等式归结为一个素数处的两条格关系
\[
\mathrm{ck}_k(\mathrm{Lie}_\tau,W_\tau)+\mathrm{ck}_k(\omega_\tau,\omega^{\mathrm{HT}}_\tau)=h_\tau-\frac{\lambda_\tau}{p-1},\qquad p^kh_\tau=h_{\mathrm{Fr}\tau}+\lambda_{\mathrm{Fr}\tau},
\]
其中 \(\mathrm{ck}_k\) 与 \(\lambda_\tau\) 的含义见 [[cusp-form-covolume-bound]]，\(\mathrm{Fr}\) 是嵌入上的 Frobenius。

命题（轨道上的解）。设 \(k\ge1\)，\(\tau\) 跑遍 \(\mathrm{Fr}\) 的一个有限轨道。则第二条关系有唯一解
\[
h_\tau=\sum_{n\ge0}p^{-k(n+1)}\lambda_{\mathrm{Fr}^{n+1}\tau}.
\]

证明。轨道有限，所以 \(\lambda\) 在轨道上只取有限多个值，级数绝对收敛；用它定义 \(h_\tau\)。存在性：把求和指标平移一位，\[p^kh_\tau=\sum_{n\ge0}p^{-kn}\lambda_{\mathrm{Fr}^{n+1}\tau}=\lambda_{\mathrm{Fr}\tau}+\sum_{n\ge0}p^{-k(n+1)}\lambda_{\mathrm{Fr}^{n+2}\tau}=\lambda_{\mathrm{Fr}\tau}+h_{\mathrm{Fr}\tau}.\]唯一性：若 \(d\) 是两解之差，则 \(p^kd_\tau=d_{\mathrm{Fr}\tau}\)；设轨道长为 \(r\)，绕一圈得 \(p^{kr}d_\tau=d_\tau\)，由 \(k\ge1\) 得 \(d_\tau=0\)。\(\square\)

这个包是两条关系之下的全部：(a) \(p\) 挠群概形 \(G[p]\) 的格族满足的测试点事实，即 \(\ker H_\tau=(\zeta_p-1)^{-1}\mathrm{Lie}_\tau\)、\(\operatorname{im}H_\tau=\omega_\tau\)，以及 \(\mathbb F\) 向量空间概形坐标上的 Frobenius 步；(b) 这个格族的构造；(c) 离散赋值环上模型的 Chern 特征演算；(d) 换模型；(e) 平凡旗与夹逼。机制已知：Raynaud 对 \(\mathbb F\) 向量空间概形的描述，配合 Fargues 的整 Hodge–Tate 序列。若 (a) 与这两项已发表的结果一致，这一部分就成为已发表定理在代码内部的一个证明。

### 读到了哪里

两条格关系、由它们推出精确恒等式的论证与上面的解都已有书面重构；包之上的部分（好原点的联系、两层之间的联系、幂和的换模型公式、Hodge–Tate 部分的主命题等）读完了。包之内的证明体没有读。本书读了最早一条未读声明的陈述：它是一条以五条有名字的陈述为假设的定理，这五条是 Fargues 的整 Hodge–Tate 序列、有限平坦群概形的商、Zarhin 技巧、一条 Hodge–Tate 资料的陈述与一条平常曲线的陈述，结论是上面的测试点事实；它的证明本书没有读。

## 证据与范围

这是七个包中最大的一个。重构估计它的证明目录的导入闭包至多 779 个文件、50,664 行；最早未读的声明所在文件有 137 行（本书数得）。重构把它的风险评为中等。

## 在本问题中的作用

它支撑 [[cusp-form-covolume-bound]] 中平均斜率界对水平的一致性；经由协体积界，它进入可除性链接条件 [[divisibility-link-condition]] 中目标格斜率的那一款，也就是 (A4) 一侧的大小。在整条路线中，协体积界是最依赖尚未还原到已发表定理的算术几何的一步，这个包是其中最大的未读部分。其余各包见 [[internal-packages-overview]]。

## 出处

- paper-adriazola-route §1.3（第一个包），§4.6（夹逼与两条格关系，精确恒等式），§11 表格（“好素数处的精确恒等式”一行）。
- 重构仓库：`RECONSTRUCTION_STATUS.md` §3 PC-1；`audit/Post_Closure_Internal_Residuals.md` PC-1（(a)–(e) 的清单、规模、机制与下游）。
- 归档（alpoge-lean-archive）：`Development/AutomorphicSpectrum/Proofs/GeometryProofs/OrdinaryCurveHodgePrime.lean` 第 54 行 `testFacts`（假设 `FarguesHodgeTate`、`QuotientByFiniteFlatStatement`、`ZarhinStatement`、`HodgeTateDatumStatement`、`OrdinaryCurveStatement`）。
- Raynaud 1974（\(\mathbb F\) 向量空间概形）；Fargues 的整 Hodge–Tate 序列按 paper-adriazola-route §4.6 的引用。
