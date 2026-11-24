## 陈述

[[host|宿主]]的记账用到的是一个群模型 \(\mathcal G=(\mathbb Z/2)^2\times H\) 及其惯性群与 Frobenius 元。这一页在分圆域中构造实现这个模型的域，说明它需要哪些同余条件，以及满足这些条件的素数为什么存在。

设 \(\psi\) 是导子为 \(M\)、阶为 \(o\) 的本原 Dirichlet 特征，\(e\ge0\) 是整数，\(q\ne d\) 是不整除 \(M\) 的素数，\(q\equiv d\equiv3\pmod4\)。令
\[
N_1=\operatorname{lcm}(2^{e+2},M),\qquad N=N_1qd,\qquad U_1=\{a\in(\mathbb Z/N_1)^\times:\ a\equiv\pm1\ (\mathrm{mod}\ 2^{e+2}),\ \psi(a)=1\},
\]
\(U\subset(\mathbb Z/N)^\times\) 为模 \(N_1\) 落在 \(U_1\) 中、并且模 \(q\) 与模 \(d\) 都是平方的类，\(E\subset\mathbb Q(\zeta_N)\) 为自同构 \(\zeta_N\mapsto\zeta_N^a\)（\(a\in U\)）的固定域，\(H=(\mathbb Z/N_1)^\times/U_1\)，\(V=\{a\in(\mathbb Z/N_1)^\times: a\equiv\pm1\ (\mathrm{mod}\ 2^{e+2})\}\)。\(\psi\) 在 \(U_1\) 上平凡，所以它也是 \(H\) 的特征；记 \(A_0\) 为它在 \(H\) 中的核，即 \(\ker\psi\) 在 \(H\) 中的像。

命题 1（宿主域）。

(i) \(E/\mathbb Q\) 是 Galois 扩张，\(a\mapsto\bigl((a/d),(a/q),[(a/q)\,a\bmod N_1]\bigr)\) 给出同构 \(\operatorname{Gal}(E/\mathbb Q)\cong\{\pm1\}^2\times H\)，把符号写成加法即得 \(\mathcal G\)。第三个分量中乘以 \((a/q)\) 是为了让复共轭对每个 \(\psi\) 都落在 \(c=(1,1,0)\)。

(ii) \(E\) 是 CM 域，含 \(\sqrt{-q}\) 与 \(\sqrt{-d}\)；复共轭对应 \(a=-1\)，在 \(\mathcal G\) 中是 \(c=(1,1,0)\)。

(iii) 模 \(2^{e+2}\) 的约化给出满同态 \(H\to(\mathbb Z/2^{e+2})^\times/\{\pm1\}\)，后者是 \(2^e\) 阶循环群；核是 \(V/U_1\)，其阶 \(c\) 整除 \(o\)。于是 \(|H|=n=c\,2^e\)，\([E:\mathbb Q]=4n\)。当 \(2^{e+2}\) 被 \(M\) 的 \(2\) 部分整除时，\(c\) 与 \(e\) 无关。

(iv) \(A_0\) 是指数为 \(o\)、阶为 \(n/o\) 的循环群，(iii) 的满同态在 \(A_0\) 上是单射；\(H\) 中在 \(A_0\) 上平凡的特征恰是 \(\psi\) 的各次幂。

(v) \(\mathcal G\) 在 \(\{0\}\times\{0\}\times A_0\) 上平凡的特征恰有 \(4o\) 个。记 \(\varepsilon_j\in\{0,1\}\) 为 \(\psi^j\) 的奇偶性，\(\psi^j(-1)=(-1)^{\varepsilon_j}\)。经 (i) 的同构，特征 \(\psi_{\alpha,\beta,j}=(\alpha,\ \beta+\varepsilon_j,\ \psi^j)\)（第二个分量模 \(2\)）对应于 Dirichlet 特征 \(a\mapsto(\tfrac ad)^{\alpha}(\tfrac aq)^{\beta}\psi(a)^j\)（\(\alpha,\beta\in\{0,1\}\)，\(0\le j<o\)），这是这 \(4o\) 个特征与这 \(4o\) 个 Dirichlet 特征之间的一一对应。

命题 2（同余条件）。设 \(z\ge3\)，\(q\equiv3\pmod8\) 与 \(d\equiv7\pmod{16}\) 是素数，\(q\mid d+1\)，并且每个不超过 \(z\) 的奇素数整除 \(d+1\)。则

(a) \((-d/q)=1\)，对每个奇素数 \(p\le z\) 有 \((-d/p)=1\)，并且 \(-d\equiv1\pmod8\)；所以 \(2\)、\(q\) 与不超过 \(z\) 的奇素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂，每个在其中惰性的奇素数都大于 \(z\)；

(b) 若又有 \(4M\le z\) 且 \(q,d>M\)，则 \(\gcd(M,qd)=1\)，并且对 \(qM\) 的每个奇素因子 \(p\)，\(-d\) 是模 \(p\) 的平方；

(c) 对 \(d\) 的条件等价于一个同余式 \(d\equiv r\pmod Q\)，\(Q=16\,q\prod_{3\le p\le z,\ p\ne q}p\)，\(\gcd(r,Q)=1\)，并且 \(\log Q\le z\log4+\log16+\log q\)。所以对每个 \(q\equiv3\pmod8\)，这样的素数 \(d\) 有无穷多个。

命题 3（宿主的存在）。对每个本原特征 \(\psi\)，存在 \(c\ge1\) 与 \(e_0\)，使得对每个 \(e\ge e_0\) 与每一对满足命题 2 的假设（\(z\ge4M\)，\(q,d>M\)，\(q\ne3\)）的素数 \((q,d)\)，命题 1 的域 \(E\) 有 \(|H|=c\,2^e\)、\(A_0\) 的指数为 \(o\)，并且满足下面的条件 (HH)、(HR1)–(HR4) 与 (F1)–(F4)；它的惯性群与 Frobenius 元满足[[host]]中的宿主事实 \((\mathrm{HF})_S\)。

### 宿主要满足的条件

一个宿主由框架（[[host]] 的定义 1）、素数 \(q,d\)、整数 \(Q_S\) 和数域 \(E\) 组成。条件分三组。

(HH) \(q,d\) 是素数，\(q\equiv3\pmod8\)，\(d\equiv7\pmod{16}\)，\((-d/q)=1\)。

原始宿主数据：(HR1) \(e\ge2\)；(HR2) \(2^{e+2}\mid Q_S\)，\(\gcd(Q_S,qd)=1\)，并且对 \(Q_S\) 的每个奇素因子 \(l\)，\((-d/l)=1\)；(HR3) \(E/\mathbb Q\) 是 Galois 扩张，有同构 \(\operatorname{Gal}(E/\mathbb Q)\cong\mathcal G\)，且 \(E\) 含 \(\sqrt{-d}\)，\(\sigma(\sqrt{-d})=(-1)^{e_1(\sigma)}\sqrt{-d}\)；(HR4) \(E\subset\mathbb Q(\zeta_{Q_Sqd})\)，并有与 Galois 作用相容的同态 \(\mathrm{art}\colon(\mathbb Z/Q_Sqd)^\times\to\mathcal G\)，满足 \(\mathrm{art}(-1)=\) 复共轭，\(\mathrm{art}(u)\) 的 \(H\) 分量在框架的满同态 \(h\) 下的像是 \(u\bmod2^{e+2}\) 的类，\(u\equiv1\ (\mathrm{mod}\ Q_Sq)\) 时 \(\mathrm{art}(u)\in\{0,(1,0,0)\}\)，\(u\equiv1\ (\mathrm{mod}\ Q_Sd)\) 时 \(2\,\mathrm{art}(u)=0\)。

域上的附加条件：(F1) \(E\) 含 \(\sqrt{-q}\)，\(\mathcal G\) 的第二个符号是 \((\cdot/q)\)；(F2) \(Q_S\) 是 \(H\) 分量的精确导子，\(Q_S\le n^2\)；(F3) \(o^{64}\le2^e\)，\(q\ne3\)；(F4) 对某个界 \(b\)，每个奇素数 \(p\le b\) 有 \((-d/p)=1\)，\(Q_S\) 的每个奇素因子 \(l\) 有 \(4l\le b\)。

宿主还带有三项数据：\(q,d>4tr+1\)（\(t,r\) 是秩，在大尺度上由窗口对的大小 \(\log q>\tfrac12Y^{\varepsilon/5}\) 自动成立，因为 \(t,r\) 是 \(x\) 的幂）；CM 型中的一个嵌入 \(\varphi_0\colon E\to\mathbb C\)（把 \(\sqrt{-d}\) 送到 \(i\sqrt d\)）；以及 \(\mathcal O_E\) 的理想 \(\mathfrak b\)，使 \(E/K_0\)（\(K_0=\mathbb Q(\sqrt{-d})\)）的相对差积等于 \(\mathfrak b\bar{\mathfrak b}\)，\(\mathfrak b+\bar{\mathfrak b}=\mathcal O_E\)，并且 \(\mathfrak b\) 在 \(\Phi\) 下稳定。其余的数据（顶、厚集、水平的素数、辅助理想）属于尺度，在[[good-host-conditions]]中。

由 (HH) 与 (HR1)–(HR4) 可以推出 [[host]] 中用到的一切：\(\mathrm{art}\) 是满射，\(E\) 是次数 \(4n\) 的 CM 域，\(\Phi=\operatorname{Gal}(E/\mathbb Q(\sqrt{-d}))\) 是 CM 型，惯性群与 Frobenius 元由 \(\mathrm{art}\) 读出，并且 \((\mathrm{HF})_S\) 成立。各步用到的条件如下：命题 1 只用 \(q\equiv d\equiv3\pmod4\) 与 \(q,d\nmid M\)；宿主事实用到 \(d\equiv7\pmod8\)、(HH) 中的 \((-d/q)=1\) 与 (HR2) 中的分裂条件；(F2) 中的 \(Q_S\le n^2\) 用到 \(4M\le2^e\)；(HH)、(HR2) 与 (F4) 中的分裂条件都由[[window-pair|窗口对]]经命题 2 得到。这一部只用到 \(q\equiv d\equiv3\pmod4\) 与 \(d\equiv7\pmod8\)。在形式化中，更强的 \(d\equiv7\pmod{16}\) 是 \(\mathbb Q(\sqrt{-d})\) 上 CM theta 级数的那些陈述的假设（[有限位上的可除性](#/book/part-inert)）；\(q\equiv3\pmod8\) 超出模 \(4\) 的用处尚未追踪。

## 证明

命题 1。(i) \(N_1,q,d\) 两两互素，由中国剩余定理，\((\mathbb Z/N)^\times=(\mathbb Z/N_1)^\times\times(\mathbb Z/q)^\times\times(\mathbb Z/d)^\times\)，\(U\) 是 \(U_1\) 与两个平方子群之积。\(\operatorname{Gal}(\mathbb Q(\zeta_N)/\mathbb Q)\cong(\mathbb Z/N)^\times\) 是交换群（[[cyclotomic-fields]]），所以 \(E\) 是 Galois 扩张，群为 \((\mathbb Z/N)^\times/U\cong H\times(\mathbb Z/q)^\times/\square\times(\mathbb Z/d)^\times/\square\)；后两个因子由 Legendre 符号同构于 \(\{\pm1\}\)。具体地，\(a\mapsto(a/q)\,a\) 是 \((\mathbb Z/N)^\times\to(\mathbb Z/N_1)^\times\) 的同态（\((a/q)=\pm1\) 是同态），所以 \(a\mapsto\bigl((a/d),(a/q),[(a/q)a]\bigr)\) 是同态；它的核由 \((a/d)=(a/q)=1\)、\(a\bmod N_1\in U_1\) 给出，即 \(U\)；它是满射：对 \((s_1,s_2,[h])\)，由中国剩余定理取 \(a\equiv s_2h\ (\mathrm{mod}\ N_1)\)、\((a/q)=s_2\)、\((a/d)=s_1\)。

(ii) \(q\equiv3\pmod4\) 时，\(\mathbb Q(\zeta_q)\) 中被平方类固定的子域是 \(\mathbb Q(\sqrt{-q})\)：二次 Gauss 和满足 \(g^2=(\tfrac{-1}q)q=-q\)，而 \(\zeta_q\mapsto\zeta_q^a\) 把 \(g\) 送到 \((\tfrac aq)g\)（[[gauss-sum]]）。\(U\) 中的元素模 \(q\) 都是平方，所以 \(\sqrt{-q}\in E\)；对 \(d\) 同样。复共轭是 \(a=-1\)，\((\tfrac{-1}q)=(\tfrac{-1}d)=-1\)，像是 \(\bigl(1,1,[(-1)(-1)]\bigr)=(1,1,0)\)。\(E\) 在 \(\mathbb Q\) 上交换，复共轭与 \(E\) 的每个嵌入交换，所以它在 \(E\) 上是同一个自同构 \(\iota\)，\(\iota\) 的固定域在每个嵌入下都落在 \(\mathbb R\) 中，是全实域；\(E\) 含 \(\sqrt{-q}\)，是全虚的二次扩张，所以是 CM 域。[[host]] 的命题 2 用的是同一个映射。不带 \((a/q)\) 的映射 \(a\mapsto((a/d),(a/q),[a])\) 只在 \(\psi\) 为偶特征时（\(-1\in U_1\)、\([-1]=0\)）与它相同，本页的两个例子都是这种情形；\(\psi\) 为奇特征时它把复共轭送到 \((1,1,[-1])\ne c\)。加扭之后复共轭总是 \(c\)，伙伴映射恰是复共轭接一个平移。两种写法的惯性群相同，宿主事实的证明不变。

(iii) \((\mathbb Z/2^{e+2})^\times=\{\pm1\}\times\langle5\rangle\)，商 \((\mathbb Z/2^{e+2})^\times/\{\pm1\}\) 是由 \(5\) 生成的 \(2^e\) 阶循环群。约化 \((\mathbb Z/N_1)^\times\to(\mathbb Z/2^{e+2})^\times\) 是满射，把 \(U_1\) 送入 \(\{\pm1\}\)，所以诱导满同态，核为 \(V/U_1\)。按定义 \(U_1=V\cap\ker\psi\)，所以 \(\psi\) 把 \(V/U_1\) 单射地送入 \(o\) 次单位根群，\(c=|V/U_1|\) 整除 \(o\)，\(|H|=c\,2^e\)，由 (i) 得次数。设 \(2^v\Vert M\)。\(e+2\ge v\) 时 \(N_1=2^{e+2}M'\)（\(M'\) 是 \(M\) 的奇数部分），\(V\cong\{\pm1\}\times(\mathbb Z/M')^\times\)，\(\psi(V)\) 不依赖于 \(e\)，所以 \(c\) 也不依赖于 \(e\)。

(iv) \(\psi\) 的阶为 \(o\)，它从 \(H\) 到 \(o\) 次单位根群是满射，核 \(A_0\) 的指数为 \(o\)。若 \([a]\in A_0\) 在 (iii) 下的像平凡，则 \(a\equiv\pm1\ (\mathrm{mod}\ 2^{e+2})\) 且 \(\psi(a)=1\)，即 \(a\in U_1\)、\([a]=0\)；所以 (iii) 在 \(A_0\) 上是单射，\(A_0\) 同构于循环群的子群，是循环群。在 \(A_0\) 上平凡的特征是 \(H/A_0\) 的特征，而 \(\psi\) 给出 \(H/A_0\) 到 \(o\) 次单位根群的同构，这 \(o\) 个特征就是 \(\psi^j\)。

(v) \(\mathcal G\) 的特征是 \((-1)^{\alpha e_1+\beta' e_2}\eta(h)\)，在 \(\{0\}\times\{0\}\times A_0\) 上平凡当且仅当 \(\eta\) 在 \(A_0\) 上平凡，由 (iv) 有 \(2\cdot2\cdot o\) 个，\(\eta=\psi^j\)。代入 (i) 的同构：\(\eta([(a/q)a])=\psi^j(a)\,\psi^j\bigl((a/q)\bigr)=\psi^j(a)(\tfrac aq)^{\varepsilon_j}\)，所以特征 \((\alpha,\beta',\psi^j)\) 对应于 \((\tfrac ad)^\alpha(\tfrac aq)^{\beta'+\varepsilon_j}\psi(a)^j\)；令 \(\beta=\beta'+\varepsilon_j\) 即得。

命题 2。(a) 由 \(q\mid d+1\) 得 \(-d\equiv1\pmod q\)；同样 \(-d\equiv1\pmod p\) 对每个奇素数 \(p\le z\) 成立；\(d\equiv7\pmod{16}\) 给出 \(-d\equiv9\pmod{16}\)，特别地 \(-d\equiv1\pmod8\)。\(-d\equiv1\pmod8\) 时 \(2\) 在 \(\mathbb Q(\sqrt{-d})\) 中分裂；奇素数 \(p\nmid d\) 分裂当且仅当 \((-d/p)=1\)（[[prime-splitting-ramification]]）。(b) \(q,d>M\) 是素数，所以不整除 \(M\)；\(M\) 的奇素因子不超过 \(M\le z\)，由 (a) 得结论。(c) 条件是 \(d\equiv7\pmod{16}\)、\(d\equiv-1\pmod q\)、\(d\equiv-1\pmod p\)（\(3\le p\le z\)，\(p\ne q\)）；模数两两互素，由中国剩余定理（[[primorial-crt]]），它们等价于模 \(Q\) 的一个同余式，解 \(r\) 在每个分量上都是单位，所以 \(\gcd(r,Q)=1\)。\(\prod_{p\le z}p\le4^z\) 给出 \(\log Q\) 的界。由 Dirichlet 定理（[[dirichlet-theorem-primes-ap]]），模 \(Q\) 的每个可逆类中都有无穷多个素数。

命题 3。由命题 1 (iii) 取 \(c\) 与 \(e_0\)，使 \(e\ge e_0\) 时 \(c\) 不变、\(4M\le2^e\)、\(o^{64}\le2^e\)、\(e\ge2\)。取 \(Q_S\) 为 \(2^{e+2}\) 的倍数中、使 \(H\) 分量经模 \(Q_S\) 分解的最小的 \(N_1\) 的因子，则 \(Q_S\mid N_1\)，\(Q_S\le N_1\le2^{e+2}M\le4Mn\le n^2\)，\(\gcd(Q_S,qd)=1\)；\(Q_S\) 的奇素因子整除 \(M\)，由命题 2 (b) 得 (HR2)。(HR3) 是命题 1 (i)(ii)。\(E\subset\mathbb Q(\zeta_{Q_Sqd})\)，因为 \(U\) 包含模 \(Q_Sqd\) 为 \(1\) 的类；\(\mathrm{art}\) 取 \(u\mapsto\bigl((u/d),(u/q),[(u/q)u]\bigr)\)，(HR4) 的四条逐一验证：\(\mathrm{art}(-1)=c\) 是复共轭（命题 1 (ii)）；\(H\) 分量 \([(u/q)u]\) 在 \(h\) 下的像是 \(\pm u\bmod2^{e+2}\) 的类，即 \(u\) 的类；\(u\equiv1\ (\mathrm{mod}\ Q_Sq)\) 时 \((u/q)=1\)，\(H\) 分量 \([u]=0\)（它经模 \(Q_S\) 分解），只剩 \((u/d)=\pm1\)；\(u\equiv1\ (\mathrm{mod}\ Q_Sd)\) 时 \((u/d)=1\)，\(H\) 分量是 \([\pm1]\)，而 \([-1]\) 的阶至多为 \(2\)，所以 \(2\,\mathrm{art}(u)=0\)。(F1)：\(\sqrt{-q}\in E\)（命题 1 (ii)），第二个符号按构造是 \((u/q)\)。(F2) 中 \(Q_S\) 的精确性：设素数 \(l\mid Q_S\)。若 \(2^{e+2}\mid Q_S/l\)，由 \(Q_S\) 的极小性，\(H\) 分量不经模 \(Q_S/l\) 分解，即有 \(u\equiv1\ (\mathrm{mod}\ Q_S/l)\) 使 \(H\) 分量非零；否则 \(l=2\) 且 \(2^{e+2}\Vert Q_S\)，取 \(u=1+Q_S/2\)，则 \(u\equiv1+2^{e+1}\pmod{2^{e+2}}\)，因为 \(e\ge1\)，它模 \(2^{e+2}\) 不是 \(\pm1\)，\(H\) 分量在 \(h\) 下的像非平凡。(F3) 是 \(e_0\) 的取法与假设 \(q\ne3\)，(F4) 与 (HH) 来自命题 2。宿主事实是[[host]]的命题 2。差积的分解：\(E/K_0\) 只在 \(Q_Sq\) 的素因子之上分歧（在 \(d\) 处惯性群 \(\{0,(1,0,0)\}\) 与 \(\Phi\) 只交于 \(0\)），这些素数在 \(K_0\) 中分裂为 \(\mathfrak l\bar{\mathfrak l}\)；对每个这样的素数取定 \(\mathfrak l\)，令 \(\mathfrak b\) 为差积中位于各个 \(\mathfrak l\) 之上的部分之积。\(\Phi=\operatorname{Gal}(E/K_0)\) 固定 \(\mathfrak l\)，所以 \(\mathfrak b\) 在 \(\Phi\) 下稳定；复共轭交换 \(\mathfrak l\) 与 \(\bar{\mathfrak l}\)，给出 \(\bar{\mathfrak b}\) 与 \(\mathfrak b+\bar{\mathfrak b}=\mathcal O_E\)。

## 例子

\(\zeta\) 的宿主。\(\psi=1\)，\(q=3\)，\(d=23\)，\(e=2\)：\(N_1=16\)，\(U_1=\{\pm1\}\)，\(H=(\mathbb Z/16)^\times/\{\pm1\}\) 是 \(4\) 阶循环群，\(c=1\)，\(A_0=H\)，\(E=\mathbb Q(\zeta_{16}+\zeta_{16}^{-1},\sqrt{-3},\sqrt{-23})\)，次数 \(16\)。这里 \(23+1=24\)，\(3\mid24\)，\(-23\equiv1\pmod8\)。

模 \(7\) 的三阶特征。设 \(\psi(3)=e^{2\pi i/3}\)，则 \(M=7\)，\(o=3\)，\(\ker\psi=\{1,6\}\)。要使 \(-d\) 模 \(3\) 与模 \(7\) 都是平方，按命题 2 的形式要求 \(3\) 与 \(7\) 整除 \(d+1\)；连同 \(d\equiv7\pmod{16}\)，这是 \(d\equiv167\pmod{336}\)；这个类中最小的素数是 \(167\)，下一个是 \(503\)。在满足 \(d\equiv7\pmod{16}\)、\(d\ne7\) 且 \(-d\) 模 \(3\) 与模 \(7\) 都是平方的素数中，\(167\) 也是最小的：更小的候选 \(23,71\) 模 \(7\) 不满足，\(103,151\) 模 \(3\) 不满足。取 \(q=3\)、\(e=3\)：\(N_1=224\)，\(|(\mathbb Z/224)^\times|=96\)，\(|U_1|=4\)，\(|H|=24=3\cdot2^3\)，所以 \(c=3=o\)；\(A_0\) 是 \(8\) 阶循环群，指数 \(3\)，单射地映到 \((\mathbb Z/32)^\times/\{\pm1\}\)；\(H\) 的 \(24\) 个特征中在 \(A_0\) 上平凡的恰是 \(1,\psi,\psi^2\)，\(\mathcal G\) 的 \(96\) 个特征中在 \(A_0\) 上平凡的有 \(12=4o\) 个（[计算一栏](#/computations?at=host-averaging)）。

## 在本问题中的作用

宿主域把 \(\zeta\) 情形中按模 \(4n\) 的剩余类排成的“列”换成 Galois 群 \(H\)：\(H\) 中在 \(A_0\) 上平凡的特征恰是 \(\psi\) 的各次幂，对平移与顶平均之后，它们以正权重 \(\tfrac1{3o+1}\) 留下，组合成 \(G_{\operatorname{cyc}\psi}\)（[[level]]、[[kept-and-bounded-characters]]、[[core-inequality]]）。\(4o\) 个在 \(A_0\) 上平凡的特征中另外 \(3o\) 个是二次扭 \(\xi(\tfrac\cdot q)^\beta(\tfrac\cdot d)^\alpha\)，它们的大小由辅助素数的选取控制（[[good-pair-of-primes]]）。命题 2 中的同余条件使 \(2\)、\(q\) 与小素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂，从而惰性素数都很大，并且宿主事实成立，平衡恒等式中只有惰性素数与 \(d\) 出现（[[balance-identity]]）。

在每个尺度上，宿主还要带上顶、厚集与用于水平的素数，成为[[good-host-conditions|好宿主]]；窗口中每个尺度上的好宿主由[[supply-theorem|宿主的供给]]给出，次数 \(4n\) 随尺度增长，\(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\)。这一页的三个命题是完整的初等证明；宿主事实在[[host]]中证明。

## 出处

- paper-adriazola-route §9.4 Proposition 9.5 及其证明（命题 1），其后关于 \(Q_S\mid N_1\)、\(Q_S\le4Mn\) 与 \(-d\) 为平方的说明；§9.3 第 2、3 项（域与 \(q,d\) 的条件）。
- paper-jaswal-zenodo §3.4（窗口对的同余推出 \(2\)、\(q\) 与小素数在 \(\mathbb Q(\sqrt{-d})\) 中分裂；宿主域是 \(\mathbb Q(\zeta_{2^{e+2}})^+\)、\(\psi\) 截出的域、\(\mathbb Q(\sqrt{-q})\) 与 \(\mathbb Q(\sqrt{-d})\) 的合成）。
- paper-kramer-unpacking Part III（辅助数域）。
- Washington 1997：分圆域的 Galois 群与二次子域；Davenport 2000：Dirichlet 定理。
- alpoge-lean-archive：(HH) 是 `Formalism/FrobeniusOrbits/Statement.lean` 中的 `HostHyp`；(HR1)–(HR4) 是 `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ConjEMemHostFIff.lean` 中的 `HostRaw`，由它推出的性质是同一文件中的 `HostDer`，推导是 `InertiaGaloisSymmetry/OfRawToHostRaw.lean` 中的 `HostRaw.der`；(F1)–(F4) 是 `Development/AutomorphicArithmetic/CoprimeRanks/SecondSetNoRelation.lean` 中的 `FieldRows`；命题 3 是 `Development/AutomorphicArithmetic/CharacterBoxes/FieldChi.lean` 中的 `UpperTheory.Top.fieldChi`（构造在 `InertiaGaloisSymmetry/AnyLevel.lean` 与 `OfCharLevel.lean`，`QS` 的定义为最小的 `Good` 模数）；域的刻画是 `CharacterBoxes/ExistsPageN.lean` 中的 `IsChiField`；加扭的 Artin 映射是 `InertiaGaloisSymmetry/AnyFrame.lean` 中的 `ModData.art`（\(H\) 分量乘以 `w ((u/q))`，`w (-1)` 是 \([-1]\)），`HostRaw.art_neg_one` 要求 \(\mathrm{art}(-1)\) 等于 `cc`；\(Q_S\) 的精确性是 `OfCharLevel.lean` 与 `AnyLevel.lean` 中的 `exact_data`；\(q,d>4tr+1\)、\(\varphi_0\) 与 \(\mathfrak b\) 是 `Formalism/LocalRingCardinality/DataHost.lean` 中 `Host` 的 `qd_big`、`φ₀`、`𝔟_spec`、`𝔟_stable`，\(\mathfrak b\) 的存在是 `HostDer.principal`（差积的支撑是 `HostDer.diffSupport`）；命题 2 (a) 是 `CharacterBoxes/PairHyp.lean` 中的 `UpperTheory.Top.pairHyp`，窗口对是同一目录 `ExistsPageN.lean` 中的 `WinPair`。
