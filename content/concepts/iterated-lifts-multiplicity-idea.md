## 内容

有限域上，Stepanov 证明曲线的 Riemann 假设时用的辅助函数在每个有理点上消失到 \(M\) 阶（[[stepanov-method]]）。设 \(X\) 是 \(\mathbb F_q\) 上亏格 \(g\) 的曲线，有 \(N\) 个有理点。辅助函数 \(f\) 的零点按重数计至少是 \(M(N-1)\)，极点在一个固定点处至多 \(\ell M+nq\) 阶，零点数不超过极点数，所以
\[
N-1\le\ell+\frac{nq}M .
\]
取 \(n=M+2g\)，误差是 \(\ell+2gq/M\)，其中 \(\ell\) 与 \(M\) 同阶：一项随消失的阶增长，另一项随之减小，两者在 \(M\approx\sqrt q\) 处平衡，误差是 \(\sqrt q\) 的量级。关键在于 Frobenius：它使 \(f\) 在有理点上与小得多的函数一致，所以高阶的消失只花空间维数的代价，不花次数的代价 {{status:classical}}。

整数上没有沿算术方向的求导，不能让一个数在素数 \(p\) 处“消失到高阶”。朴素的替代办法也不行：把辅助多项式升到 \(m\) 次方，次数与可除的指数同比例增长，可除性对大小的不等式两边同乘 \(m\)，常数不动（[[stepanov-determinant-idea]]）。

这条路线的回答是把 \(m\) 个 theta 提升复合起来。取 CM 扩张 \(E/F\) 与一串全定号的 Hermite 空间 \(X_0\subset X_1\subset\dots\subset X_m\)：\(X_0\) 的维数是 \(k\)，每一步维数增加 \(t+1\)，即 \(\dim X_j=k+j(t+1)\)。全定号酉群 \(U(X_j)\) 上的自守形式就是一个格的亏格中有限多个类上的函数（[[automorphic-forms-definite-unitary]]），所以一次提升 \(\Theta_j\) 是一个矩阵，它的矩阵元是一对格的 theta 函数在原点处的导数（[[iterated-theta-lifts]]）。矩阵相乘时可除性的指数相加：若在惰性素数 \(p\) 处 \(\Theta_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\)，前一步的目标格就是后一步的源格，则
\[
\Theta_m\circ\dots\circ\Theta_1(\Lambda_0)\subset p^{e_1+\dots+e_m}\Lambda_m .
\]
这条路线声称，每次提升在每个惰性素数处带来同样的可除性，又付出同样的阿基米德大小。若如此，\(m\) 次提升的复合就像一个消失到 \(m\) 阶的函数，这就是用链长代替重数的含义。

增益与代价都乘以 \(m\)，误差却有两种不同的形状。除以样本的总权重后，一种是 \(x/m\)：链两端格的大小只付一次，增益却收了 \(m\) 次；另一种是 \(m\,x^{c\varepsilon}\)：每一步的预算随 \(m\) 累加。两者在 \(m\approx\sqrt x\) 处平衡，都约为 \(\sqrt x\)，指数 \(\tfrac12\) 由此而来。在实际的构造中，链长取在
\[
x^{1/2-\varepsilon/16}\le m\le2x^{1/2-\varepsilon/16},
\]
另外两种误差来自辅助的参数：一种是 \(xm/k\)，要求底端的维数 \(k\) 至少是 \(xm\)，构造中取 \(k\approx x^{9/2+10\varepsilon}\)；另一种由宿主域的大小控制。四种误差都是 \(O(x^{1/2+O(\varepsilon)})\)（[[three-error-shapes]]、[[rank-scale-relation]]）{{status:reconstruction}}。

指数由代价怎样随 \(m\) 增长决定。若每次提升的代价是 \(x^\delta\) 而不是 \(x^{c\varepsilon}\)，误差 \(x/m+m\,x^\delta\) 在 \(m=x^{(1-\delta)/2}\) 处平衡，只能得到 \((1+\delta)/2\)；\(\delta=\tfrac13\) 给出 \(\tfrac23\)。若归一化后的第二种误差是 \(m^2\) 而不是 \(m\)，\(x/m+m^2\) 在 \(m=x^{1/3}\) 处平衡，同样只得到 \(\tfrac23\)。这个 \(\tfrac23\) 出现在发现过程的记录中（[[announcement-claim]]），论证中没有对应的一步，它不是证明的一部分。代价只随 \(m\) 线性增长，是阿基米德侧要证明的事。

## 例子

有限域上，取椭圆曲线（\(g=1\)）与 \(q=7^4=2401\)，\(q_0=49>(g+1)^2\)。取 \(M=q_0\)，\(\ell=\lfloor M/2\rfloor+2=26\)，误差 \(\ell+2gq/M=26+98=124\)，得 \(N\le q+125=2526\)，比 Hasse–Weil 的精确界 \(q+1+2\sqrt q=2500\) 只差一点。取 \(M=1\) 时同一论证给出 \(N-1\le(2g+1)q+g+1=7205\)，主项已经错了三倍。

整数上，误差模型 \(x/m+(\text{每步代价})\cdot m\) 在 \(x=10^{12}\) 时：

| 模型 | 最优 \(m\) | 最小误差 | 对照 |
|---|---|---|---|
| \(x/m+m\) | \(10^6\) | \(2\times10^6\) | \(x^{1/2}=10^6\) |
| \(x/m+m\,x^{0.01}\) | \(8.7\times10^5\) | \(2.3\times10^6\) | \(x^{0.505}=1.15\times10^6\) |
| \(x/m+m\,x^{1/3}\) | \(10^4\) | \(2\times10^8\) | \(x^{2/3}=10^8\) |
| \(x/m+m^2\) | \(7.9\times10^3\) | \(1.9\times10^8\) | \(x^{2/3}=10^8\) |

第二行说明 \(x^{c\varepsilon}\) 这样的小代价只把指数抬高 \(O(\varepsilon)\)，在判据里令 \(\varepsilon\to0\) 就吸收了；后两行的代价改变了指数本身。偏离最优链长一个数量级，\(x/m+m\) 就从 \(2\times10^6\) 变成 \(1.01\times10^7\)。

## 在本问题中的作用

这是这条路线最主要的新想法。链的定义、各族 Hermite 空间与秩在[theta 提升链](#/book/c-chain)一章，误差的形状与 \(m\approx\sqrt x\) 的平衡在[七个不等式与指数二分之一](#/book/c-accounting)一章，单次提升的可除性在[惰性素数处的增益](#/book/i-gain)一章，代价只线性增长的证明在[阿基米德侧](#/book/part-archimedean)。有限域上的平衡见[有限域上的 Stepanov 方法](#/book/o-stepanov)。

## 常见误区

链上的提升定义为一对格的 theta 函数在原点处的导数构成的矩阵。它与经典的、由 Weil 表示定义的 theta 提升是同一类有限和，但二者的等同没有被证明；把它们读成经典的 theta 提升是一种解释（[[seesaw-bessel-idea]]）。

## 出处

- Stepanov 1969；Bombieri 1974（有限域上的证明与平衡）。
- paper-adriazola-route §3.1（Theorem 3.1）、§4.1（Proposition 4.1 与误差形状 (4.10)）、§4.2（升幂的检验）、§9.1（Propositions 9.1、9.2）。
- paper-rubinstein-zeta §I.7、§I.8（误差 (I.35)、\(\tfrac23\) 的解释）；paper-jaswal-zenodo §3.5、Table 3。
- alpoge-remark，时间线第 8–10、14 条。
- alpoge-lean-archive：`src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean`（`RankVal`，链长的范围）；`src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean`（`chain_into`，可除性沿链相加）。
