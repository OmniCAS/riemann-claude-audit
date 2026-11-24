公告把这个论证称为 Stepanov 方法的后裔。这里按 Bombieri 的写法给出 Stepanov 的证明，把它的各个部分命名，后面各页再逐一找出它们在整数上的对应。

## Stepanov–Bombieri 定理

定理（Stepanov，Bombieri）。设 \(X/\mathbb F_q\) 是亏格为 \(g\) 的光滑射影几何不可约曲线，\(q=q_0^2\)，\(q_0>(g+1)^2\)。则 \(\#X(\mathbb F_q)\le q+(2g+1)\sqrt q\) {{status:classical}}。

证明分五步。

设置。设 \(N=\#X(\mathbb F_q)>0\)，取定 \(P_0\in X(\mathbb F_q)\)，记 \(L(j)\) 为只在 \(P_0\) 处有极点、极点阶不超过 \(j\) 的函数的空间。取 \(p\) 的一个幂 \(M\le q\) 与整数 \(\ell,n\)，使 \(\ell M<q\)；取 \(L(\ell)\) 的一组极点阶互不相同的基 \(a_1,\dots,a_r\)，它存在是因为 \(\dim L(j)/L(j-1)\le1\)。令
\[
V=\Bigl\{\sum_ia_i^Mb_i^q:\ b_i\in L(n)\Bigr\}.
\]
这样的和中两个非零项的极点阶不同，因为 \(M(\operatorname{ord}a_i-\operatorname{ord}a_j)\) 是绝对值小于 \(q\) 的非零整数。所以 \(\dim V=\dim L(\ell)\dim L(n)\ge(\ell+1-g)(n+1-g)\)。

比较映射。\(\delta\bigl(\sum_ia_i^Mb_i^q\bigr)=\sum_ia_i^Mb_i\in L(\ell M+n)\) 定义良好；当 \((\ell+1-g)(n+1-g)>\ell M+n+1-g\) 时，它的核中有非零元素 \(f\)。

重数。在有理点 \(P\neq P_0\) 处 \(b_i(P)^q=b_i(P)\)，所以 \(f(P)=\delta(f)(P)=0\)。又 \(f=\bigl(\sum_ia_ib_i^{q/M}\bigr)^M\)，所以 \(f\) 在 \(P\) 处消失到至少 \(M\) 阶。

零点对极点。\(f\) 的极点至多 \(\ell M+nq\) 个，所以 \(M(N-1)\le\ell M+nq\)，即
\[
N-1\le\ell+\frac{nq}M .
\]

平衡。取 \(n=M+2g\)，\(\ell=\lfloor gM/(g+1)\rfloor+g+1\)，\(M=q_0\)。则 \(N-1\le q+\ell+2gq/M<q+(2g+1)q_0\)，最后一步用到 \(q_0>(g+1)^2\)。

## 三个要素

证明靠三样东西，每一样在后面都有对应。

- 带重数的零点：辅助函数在每个有理点上消失到 \(M\) 阶。
- 一个整体计数：非零函数的零点与极点一样多，所以消失的总阶数被一个次数界住。
- 便宜的重数：Frobenius 使 \(f\) 在有理点上与小得多的 \(\delta(f)\) 一致，所以 \(M\) 阶的消失由 \(\dim L(\ell M+n)\) 付账，而不是由 \(f\) 的次数付账。

## 平衡给出平方根

在最后的选取之前，误差是 \(\ell+2gq/M\)，其中 \(\ell\approx M\)：一项随重数增长，另一项随之减小，两者在 \(M=\sqrt q\) 处平衡，这个平衡给出平方根大小的误差。没有重数时主项就错了：取 \(M=1\)，维数条件迫使 \(n\ge g+1\)，这个论证最好的选取 \(n=g+1\)、\(\ell=2g+1\) 也只给出 \(N-1\le(g+1)q+2g+1\)。例如 \(g=1\)、\(q=7^4=2401\)：取 \(M=49\)，\(\ell=26\)，误差 \(26+98=124\)，得 \(N\le2526\)，而 Hasse–Weil 界是 \(q+1+2\sqrt q=2500\)；取 \(M=1\)，同样的参数公式只给出 \(N-1\le(2g+1)q+g+1=7205\)，另选 \(n=2\)、\(\ell=3\) 也只有 \(N-1\le4805\)，主项错了一倍 {{status:classical}}。

[记账与指数二分之一](#/expert-accounting)一页有同样的平衡：链长 \(m\) 扮演 \(M\)，尺度 \(x\) 扮演 \(q\)。

## 对照表

下表是这条路线对 Stepanov–Bombieri 证明各部分的替换。左列是上面的经典证明；右列各项在后面各页中给出陈述与状态。

| Stepanov–Bombieri | 这条路线 |
|---|---|
| \(X\) 的有理点 | 尺度 \(x\) 以下在 \(\mathbb Q(\sqrt{-d})\) 中惰性的素数 |
| 辅助空间 \(V\) | 自守形式的格 \(N_u\)（[提升链给出的重数](#/expert-chain)） |
| 消失到 \(M\) 阶 | \(m\) 次提升的复合在惰性素数处的可除性 |
| 零点数不超过极点数 | Bost 斜率不等式，由框架定理取平均 |
| 在 \(P_0\) 处的极点阶 | 周期映射的高度与协体积 |
| 在 \(M=\sqrt q\) 处平衡 | 在 \(m=\sqrt x\) 处平衡 |

## 书中对应的章节

- [有限域上的 Stepanov 方法](#/book/o-stepanov)：[[stepanov-method]]、[[bombieri-stepanov]]、[[function-field-analogy]]。
- 整体对照与重数的替代：[证明的想法](#/book/g-idea)中的 [[iterated-lifts-multiplicity-idea]]。
- 一般读者的版本：[Stepanov：用重数换精度](#/ideas-stepanov)、[用 theta 提升链代替重数](#/ideas-chain-slopes)。

## 出处

- Stepanov 1969；Bombieri 1974（Bourbaki 报告中的写法，即上面的证明）。
- 公告（alpoge-remark）第 1 页：论证是 Stepanov 方法的后裔，链长约 \(\sqrt X\) 的提升模仿重数。
- 主线论文（paper-adriazola-route）§3.1 与图 2（曲线 \(y^2=x^3+x+1\) 在 \(\mathbb F_{p^2}\) 上的计算对照）。
- 架构导读（paper-naskrecki-guide）开篇一节，第 1 页（Stepanov 各要素与路线的对照表）。
- \(g=1\)、\(q=7^4\) 的数值：正文 [[iterated-lifts-multiplicity-idea]] 的例子。
