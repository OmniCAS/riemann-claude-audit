2026 年 11 月 20 日以后，有人沿着这条路线做了再推导、副产品与推广的尝试。到 11 月 23 日为止，这些工作都没有经过同行评审，多数由 AI 生成或大量借助 AI，作者大多不是该领域的研究者。下面按与证明思路的远近转述它们，并写明哪些部分有机器检查、哪些只是纸面论证 {{status:unverified}}。

## 公告脚注里的有限域玩具

公告的一个脚注说，有限域上有一个“只用符号”的 Weil 界证明，记号是 \(q^N=M^k+R\)（[[path-quadric-idea]]）。有人把它写成了一串定理，其中的恒等式读作 \(qN=M^k+R\)。设 \(f\in\mathbb F_p[x]\) 无平方因子、次数 \(d\ge3\) 为奇数，\(\chi\) 是二次特征，\(t(x)=\chi(f(x))\)，\(M=\sum_xt(x)\)。取路径二次型 \(Q(x)=c_1x_1x_2+c_2x_2x_3+\cdots+c_{k-1}x_{k-1}x_k\)，令
\[
S(h)=\sum_{x\in\mathbb F_p^k}t(x_1)\cdots t(x_k)\,e_p\bigl(hQ(x)\bigr),\qquad N=\sum_{Q(x)=0}t(x_1)\cdots t(x_k).
\]
对 \(h\) 求和得到恒等式 \(pN=M^k+R\)，其中 \(R=\sum_{h\ne0}S(h)\)；迭代 Parseval \(k-1\) 次得到 \(|S(h)|\le(p-r)p^{(k-1)/2}\)，\(r\) 是 \(f\) 在 \(\mathbb F_p\) 中的根数。这两步是初等的 {{status:classical}}。第三步是“不相消”：若 \(R\) 中模最大的 Frobenius 特征值 \(\alpha\) 的 \(k\) 次幂的系数不为零，就有 \(|\alpha|^k\le p^{(k+3)/2}\)，即 \(|\alpha|\le p^{1/2+3/(2k)}\)，\(k\to\infty\) 时趋于 \(\sqrt p\)。这与 Deligne 的张量幂技巧同一类型：\(k\) 重乘积把误差指数摊成 \(\tfrac12+\tfrac3{2k}\)。

[计算一栏](#/computations?at=toy-finite-field)在 \(p=11,13,29,31\)、\(k=3,4\)、系数全为 1 时精确核对了恒等式与 Parseval 界。例如 \(p=13\)、\(k=4\) 时 \(M=N=4\)，\(R=pN-M^k=-204\)，\(\max_h|S(h)|\approx357.8\)，不超过界 562.5。但由此得到的指数只有 1（\(k=3\)，与平凡界相同）与 \(\tfrac78\)（\(k=4\)）；要到 \(\tfrac12\) 必须 \(k\to\infty\)，而关键的不相消一步没有被检验。

全部的不平凡之处压在一个符号陈述上：二次锥上某个层的紧支上同调只在中间次数非零。照字面，它对 \(k\ge4\) 没有证明，对某些二次型是错的：\(k=4\) 时只要 \(c_1+c_2+c_3=0\) 就失败，包括特征 3 中系数全为 1 的情形；已知的证法都要用到权，即 Weil 型的纯性，会循环 {{status:unverified}}。作者随后换了一条路线：对一般位置的系数做 \(k-1\) 轮 \(\ell\) 进 Fourier 变换再与特征层作张量，用 Grothendieck–Ogg–Shafarevich 公式控制每一步，再用一个二择一代替符号陈述，仍得到 \(|\alpha|^k\le p^{(k+3)/2}\)；作者自述没有已知的缺口，但不称之为定理。另一个变体把二次特征换成加法特征，自述对一切偶数 \(k\ge4\) 不用权就能闭合，给出 \(\bigl|\sum_x\psi(f(x))\bigr|\le(d-1)\sqrt p\)。初等的一半在 Lean 中检查过；上同调的一半只有纸面证明，在 Lean 中作为假设（[[weil-bound-character-sums]]、[[etale-cohomology-basics]]）。另有一个更早的独立工作在 Lean 中形式化了 Kloosterman 和的界 \(\bigl|\sum_{x\in\mathbb F_p^\times}e_p(ax+b/x)\bigr|\le2\sqrt p\)，路线正是 Stepanov 的辅助多项式（[[stepanov-method]]）。

## K 理论的副产品

开发中有一条声明，把一族 Selmer 群长度的对数加权和多项式地界住。有人注意到，若开发中的 Selmer 群与经典的一致，这个和等于 \(\log|K_{2e}(\mathbb Z)|\)，于是得到 \(\log|K_{4n}(\mathbb Z)|\) 的多项式界，而据这份笔记，已知文献给出的是指数型的界（[[k-theory-reading]]、[[algebraic-k-theory]]）。公告的脚注也说相信由此可推出 \(\mathbb Z\) 的若干 \(K\) 群为零。经典的事实是：\(K_{4n}(\mathbb Z)\) 都是有限群，并且它们对一切 \(n\ge1\) 为零等价于 Vandiver 猜想（[[vandiver-conjecture]]）{{status:classical}}。另有人在显式的比较假设下，在 Lean 中证明了 \(\log|K_{4m}(\mathbb Z)|\le C(m+1)^A\)，开发中的那条界在其中作为未证明的假设重述；作者写明，结果只与那条声明一样可靠。

关键的保留是：那条声明只被两个汇总文件使用，而这两个文件不在五条最终定理的依赖里，所以针对最终定理的内核检查与陈述比对都不覆盖它；它是否在开发中被证明，需要单独检查 {{status:unverified}}。还有人称用 AI 辅助的脚本验证了 \(n\le15\) 时 \(K_{4n}(\mathbb Z)=0\)，没有形式化，也没有人核对。同一方向上，一份 AI 写成的笔记用 \(K\) 理论的论证替换开发中的一处同调论证，把一个一致指数从 150 降到 \(4709/300\approx15.70\)；改动的八个模块独立重放通过，完整构建与陈述比对没有做。

## Robin 型判据

另一条线与证明的方法无关。Robin 判据把黎曼猜想写成关于因子和 \(\sigma(n)\) 的初等不等式（[[robin-criterion]]）。有人借助 AI 写出数域上的类比：把理想的因子和 \(\sigma_K(\mathfrak a)/N\mathfrak a\) 与一个形如 \(e^\gamma\log\log N\mathfrak a\)、带有依赖于 \(K\) 的常数与修正项的上界比较，声称对一切分圆域成立等价于 Dirichlet L 函数的广义黎曼猜想，对一切数域成立等价于 Dedekind zeta 函数的扩展黎曼猜想（[[extended-riemann-hypothesis]]）；不加修正项的版本在 \(\mathbb Q(\zeta_{17})\) 上会无穷多次失败。证明梗概用单侧的 Mellin 变换与 Landau 定理，与这条路线的窗口判据同一类工具。仓库说明称这些等价已在 Lean 中证明，陈述由维护者写、证明由编程代理写，并明说没有专家审阅；一位数论学者回应说查过文献没有见到，可能是新的 {{status:unverified}}。它的用处是把要核对的陈述写成初等不等式，与第三方由这份开发得到的、不含 \(\zeta\) 的 Robin 型推论同类（[[robin-corollary]]）。

## 推广到其他 L 函数

到 11 月 23 日，没有人把这条路线搬到 Dedekind zeta 函数、Hecke L 函数、椭圆曲线或一般的自守 L 函数上，只有社区的计划（[[hecke-l-functions]]、[[automorphic-l-functions]]）。核验覆盖的陈述只涉及 \(\zeta\) 与 \(\mathbb Q\) 上的 Dirichlet L 函数，也就是 \(\mathbb Q\) 上的有限阶 Hecke 特征（[[grh-dirichlet]]）。路线在几处用到这一特殊性，例如宿主域是分圆域的子域，特征平均靠的是它的交换 Galois 群。同一时期另有一份声称覆盖一切数域与一切酉 Hecke 特征的证明稿；此前另一个 AI 团队公布过一个 Siegel 型的论证，对 \(\mathbb Q\) 与 \(\mathbb Q(\sqrt{-3})\) 上的有限阶 Hecke 特征给出零点离临界线不超过 \(\tfrac38\)，公告把它称为“没有重数的 Stepanov”。这些对照都没有人核对。其余的讲解、交互页、依赖图网站与 AI 写成的科普书没有新的数学；其中一本科普书里“单个特征停在 \(\tfrac23\)、粘合后降到 \(\tfrac12\)”的曲线自标为示意，不是由代码算出。

## 尚未回答的问题

- 每一次 theta 提升是否真的带来所需的可除性。主不等式（[[main-inequality-m-exposition]]）与承重点 (B) 还没有常规证明。
- “\(\tfrac23\)”指的是哪一次记账，是否存在一个更简单、只到 \(\tfrac23\) 的论证（[[iterated-lifts-multiplicity-idea]]）。
- 函数域上是否有 theta 链的对应物；目前没有人找到（[[function-field-analogy]]）。
- 有限域玩具中的符号陈述能否不用权来证明。
- \(K\) 理论的界在开发中是否被证明，开发中的 Selmer 群是否就是经典的。
- 方法能否推广到 Dedekind zeta 函数、Hecke 与自守 L 函数，哪些步骤依赖于 Dirichlet 特征。
- 公告预期论证会大幅简化；哪些部分可以去掉，例如 Behrend 集。

其余的问题见[[open-questions]]与[评估与待解的问题](#/book/ap-assessment)。

## 出处

- 公告（alpoge-remark）第 2 页（“没有重数的 Stepanov”）、第 3 页时间线第 3 条与脚注 3（\(q^N=M^k+R\)）、第 4 页脚注 6（\(K\) 群）；预期大幅简化。
- 有限域玩具：Devin Watson，rh-weil-bound-toy，https://github.com/DevinWatson/rh-weil-bound-toy（2026-11-20 至 11-22；README 自述 Kummer 部分由 Claude、Artin–Schreier 部分由 Gemini 完成，未经数学家审读；初等部分 34 加 23 条定理在 Lean 中检查）；Lean Zulip #general 主帖 2026-11-20 18:25（zulip-main）。
- Kloosterman 和：Charlie Dorsey，weil-bounds-toolkit，https://github.com/charliedorsey/weil-bounds-toolkit（2026-10，照 Harcos 2015 的讲义，AI 大量参与）。
- \(K\) 理论：Aki Salmons，selmer-k-theory-note，https://github.com/akisalmons/selmer-k-theory-note（2026-11-21）；Lennart Qvarnström 对导入的核查（zulip-main，2026-11-21 19:51）；Ryland Gross，k4m-bound，https://github.com/rgrossharv/k4m-bound（2026-11-21）；Han Zhou 的帖子（zulip-main，2026-11-21 20:17）；Colin Zwanziger，grh-arithmetic-torsion，https://github.com/zwanzigerc/grh-arithmetic-torsion（zulip-cleanup，2026-11-23 05:17；由 GPT-6.2 Astra 写成）。
- Robin 型判据：Jonas Whidden，Robin1984（repo-robin1984；zulip-main，2026-11-21 18:26、18:54 与 2026-11-23 08:01）；David Loeffler 的回应（zulip-trust，2026-11-22 19:22）。
- 推广：Rohan Arun 的社区计划（zulip-main，2026-11-21 12:36）；Junyan Xu 对推广范围的对照（zulip-masullo，2026-11-20 22:35）；Masullo 的证明稿（paper-masullo-music）；Aaronson 的博客（blog-aaronson）。科普书：The Omega Institute（paper-omega-book）第 5 章，曲线自标为 MODEL。
- 经典结果：Deligne 1974（张量幂技巧）；Grothendieck–Ogg–Shafarevich 公式按标准文献；Borel 1974（\(K\) 群的秩）、Kurihara 1992 与 Weibel 2005（\(K_{4n}(\mathbb Z)\) 与 Vandiver 猜想）；Robin 1984。
- 数值：计算一栏的 toy-finite-field（第 2b 部分）。
