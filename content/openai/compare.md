## 从旧书到新证明，先看两个素数

旧书从一个同余类里有多少素数出发。OpenAI 的第 384 组工作把问题移到了数域里。想知道这一步多出了什么信息，可以试着在模 \(7\) 和模 \(31\) 下分解 \(T^3-2\)。

两个素数都模 \(3\) 余 \(1\)。但模 \(7\) 的非零立方只有 \(1\) 和 \(-1\)，所以这个三次式没有根，因而不可约。模 \(31\) 则有三个根，直接回乘可验

\[
T^3-2\equiv(T-4)(T-7)(T-20)\pmod{31}.
\]

取它在有理数域上的分裂域 \(K\)。原多项式由 Eisenstein 判据在 \(2\) 处不可约，判别式 \(-108\) 不是平方，所以 Galois 群是 \(S_3\)。对不分歧素数，Frobenius 在三个根上的置换，其循环长度正是模该素数分解出的各因式次数。因此 \(7\) 对应三循环，\(31\) 对应恒等元。这里可以复习[有限域上的 Frobenius 轨道](https://kconrad.math.uconn.edu/blurbs/galoistheory/finitefields.pdf#page=9)。

为什么旧问题没有自动涵盖这个区别？\(S_3\) 的一维特征只有平凡特征和符号特征，在这两种偶置换上取值都相同。要区分它们，可以看二维标准表示。它的迹等于不动点数减一，两个值分别为 \(-1\) 和 \(2\)。这说明从一维特征走向一般数域时，素数的分类发生了什么变化。换一个模数当然能把这两个具体素数分开，关键在于能否对所有不分歧素数读出同一种分解规律。

## 哪些结论确实重合

先退回二次域 \(\mathbb Q(i)\)。设 \(\chi_{-4}\) 为模 \(4\) 的非主特征。逐个检查 Euler 因子，令 \(u=p^{-s}\)。当 \(p\equiv1\pmod4\) 时有两个范数为 \(p\) 的素理想，局部因子是 \((1-u)^{-2}\)。当 \(p\equiv3\pmod4\) 时只有一个范数为 \(p^2\) 的素理想，局部因子是 \((1-u^2)^{-1}\)。在分歧素数 \(2\) 处则是 \((1-u)^{-1}\)。乘起来得到[二次域分解公式](https://math.mit.edu/juvitop/old/notes/2015_Fall/NotesF6.pdf#page=3)

\[
\zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4}).
\]

等式先在绝对收敛区成立，再由解析延拓进入临界带。带内两个因子都全纯，所以任一因子的零点都会保留在乘积中。由此，关于这个域的 ERH 恰好等价于经典 RH 与这一条 Dirichlet 零点命题同时成立。换成一般数域就要重新审查分解中是否出现极点。OpenAI [主定理和推论](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L103-L122)定位了临界带内 Artin 函数的零点和极点，仍允许临界线上有极点。

## 两条路线怎样制造高重数

共同的起点是 [Stepanov 方法](#/c/stepanov-method)。一个非零函数在 \(N\) 个点各消失至少 \(r\) 阶，若极点总次数至多 \(D\)，就有 \(rN\le D\)。整数的对应物很简单。若非零整数 \(n\) 对每个选中的 \(p\) 都被 \(p^r\) 整除，则 \(r\sum_p\log p\le\log|n|\)。困难在于让重数增大，同时把右端压得足够低。

**十一月的路线。** [原始工作与缩写版](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/)的目标包括 RH 和 Dirichlet GRH。迭代 theta 提升把多个局部整除条件累积起来。在虚二次域的惰性素数处，复乘椭圆曲线的超奇异约化使 theta 导数多出整除性。用格的大小限制这些整除能同时出现多少，就得到素数和的单侧界。阅读[旧书的证明思路](#/book/g-idea)时，可把注意力放在重数的来源。[11 月 25 日的重写](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207)沿用这条思路，具体估计须按各自版本核对。

**十二月的 OpenAI 路线。** 先假定有偏离临界线的零点，由此得到某个 Frobenius 共轭类中的加权素数持续过多。在许多变化的素数处，同余使张量的贡献受到限制。在一个事先固定的完全分裂素数处，数字位的选择又迫使贡献足够大。两边发生矛盾。回看开头的例子，若把全部素数混在一起，一类偏多可能恰被另一类偏少抵消。[按类计数的原文](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1529-L1579)正解释了为什么要保留这种信息。

### 两个重数都叫 m，怎么比较它们的大小

做一次数量级检查。若主项是 \(X\)，误差上界为主项的一半，这依然容得下 \(X^{3/4}\) 级的异常。要把零点限制到临界线，目标得逼近平方根。旧路线中，略去其他参数和对数因子，\(X/m\) 与 \(m\) 在 \(m\approx\sqrt X\) 时平衡。新文在[素数过量引理](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1686-L1703)中取 \(m\asymp X^{1/2-\delta}\)，而且 \(m\) 是固定素数 \(q\) 的幂。此时素数和已按对数尺度归一化，要求超出主量至少 \(m^{-1+\xi}\)，其中 \(\xi=\delta/1000\)。乘上 \(m\) 后，超额达到 \(m^\xi\)，随尺度增大而发散。这个小计算解释了为什么看似趋于零的差距仍能造成矛盾。两处都写 \(m\)，分别计量提升次数和张量构造的重数，不能把一篇中的估计直接代入另一篇。

## 把三份核验记录分开读

[OpenAI 的导言](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L124-L141)说明其工作开展时并不了解后来公告所指的证明，且不主张优先权。它提及的后续工作也有了新记录。12 月 13 日，[另一个项目 project-zeros 的核验报告](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html)列出 Alpöge、匿名合作者与 Claude 的 ERH、Artin 全纯性和两条 Dedekind 陈述。该报告、[十一月缩写版核验](https://math.mit.edu/~drew/shortgrh/)与 [OpenAI 第 384 组核验](https://math.mit.edu/~drew/erh/)检查的对象各不相同。

初读建议依次复习[显式公式](#/c/explicit-formula)、[Dirichlet 广义黎曼猜想](#/c/grh-dirichlet)和[有限域类比](#/book/p-function-field)，再进入[算术张量几何的第 384 组导读](https://atg.lookeng.cn/?lang=zh#/papers/384-1)。想比较旧路线时，再回到 [Dirichlet 非零性如何推出各终点](#/book/s-endgame)。
