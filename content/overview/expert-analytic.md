写给解析数论方向的读者。这一块是证明的约化：从一个加权素数和的单侧上界推出 Dirichlet \(L\) 函数在 \(\operatorname{Re}s>\tfrac12\) 中不为零，再从主不等式推出这个上界。余项的素数定理是经典结果，书中只写出它由哪些事实推出；除此之外，这一块的各步书中都有完整的证明。它不证明的是三条定理 A、B、C。

## 这一块证明了什么

记号见[导言](#/expert-intro)。素数余项是
\[
R_q(x)=\sum_{\substack{n\le x\\ n\equiv1\,(q)}}\Lambda(n)\bigl(1-\chi_d(n)\bigr)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q ,
\]
\(c_q\) 是使 \(R_q(x)\to0\) 的常数。

**定理 1（单侧判据）。** 设 \(q_0\) 是 \(8\) 的正倍数，\(d_0\equiv7\pmod8\) 与 \(q_0\) 互素，\(\beta>\tfrac12\)。若对每个素数 \(d\equiv d_0\pmod{q_0}\)，\(R_{q_0}(x)\le x^{\beta-1}\) 对所有大的 \(x\) 成立，则对模 \(q_0\) 的每个 \(\psi\) 与每个 \(\operatorname{Re}\rho>\beta\)、\(\rho\ne1\)，\(L(\rho,\psi)\ne0\)（[[one-sided-criterion]]）{{status:proof}}。

**定理 2（\(d\) 的选取）。** 设 \(N\ge1\)，\(\beta>\tfrac12\)，\(H\ge0\)，\(a\) 是模 \(N\) 的可逆类，其中的素数都 \(\equiv7\pmod8\) 且不整除 \(N\)。则有素数 \(d\equiv a\pmod N\)，使对模 \(N\) 的每个 \(\xi\)，\(L(s,\xi\chi_d)\) 在 \(\operatorname{Re}s\ge\beta\)、\(|\operatorname{Im}s|\le H\) 中不为零。这由零点密度推出：取 \(\beta=\tfrac12+9\delta\)，在矩形中有扭零点的素数 \(d\le X\) 的个数是 \(O(X^{1-\delta/2})\)（[[choice-of-d]]）{{status:proof}}。

**定理 3（余项的素数定理）。** 设 \(d\nmid q\) 是奇素数。对每个 \(B\ge0\)，\(|R_q(y)|\le(\log y)^{-B}\) 对所有大的 \(y\) 成立；并且 \(1\le y\le z\) 时 \(|R_q(z)-R_q(y)|\le13(z-y)/y\)（[[one-sided-bound]]，定理 4；[[pnt-arithmetic-progressions]]）{{status:classical}}。

**定理 4（数据的存在）。** 设 \(0<\eta<\tfrac1{100}\)。对每个大整数 \(x\)，有可容许数据，满足 \(m\ge\sqrt x\)、\(\log b\le2x^\eta\)、\(\log x_1\ge x^{\eta/12}\)（[[existence-of-data]]）{{status:proof}}。

**定理 5（两个截断）。** 对可容许数据，\(\mathrm{rem}=a\bigl(\#\Phi_b(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_aR_1(x_1)\bigr)\)（[[total-remainder]]，[[one-sided-bound]]）{{status:proof}}。

**定理 6（单侧界）。** 若对每个大的 \(x\) 与上面的数据有主不等式 \(m\,\mathrm{rem}\le fa\log^5b\)，则 \(R_{q_0}(x)\le\bigl(64\varphi(q_0)+3\bigr)x^{-1/2+6\eta}\)，从而对充分大的实数 \(y\) 有 \(R_{q_0}(y)\le y^{-1/2+\varepsilon}\)（[[one-sided-bound]]）{{status:proof}}。

合起来：只要主不等式对每个大的 \(x\) 成立，定理 1 与 \(q_0=18480N\) 就给出模 \(N\) 的每个 \(L(s,\chi)\) 在 \(\operatorname{Re}s>\tfrac12\) 中除 \(s=1\) 外不为零，五条最终陈述再由函数方程推出（[[endgame-reduction]]）。

## 与其他块的接口

这一块从别的块只拿一样东西：对每组可容许数据成立的主不等式，它由定理 A、B、C 经 Hadamard 不等式与乘积公式推出（[[main-inequality]]，见[三条定理：相消与二分之一](#/ideas-cancellation)）。

它交给别的块三样东西。第一，素数和 \(s_{\mathrm{fin}}(y,\tau)=\sum_{\nu\le a}\Lambda_K(\nu)(y/\nu-\kappa(-\nu\tau))_+\) 与余项 \(\mathrm{rem}\) 的定义：复乘一块要把 \(s_{\mathrm{fin}}\) 实现为 theta 函数导数的可除性（[复乘与形式群](#/expert-cm)）。第二，数据：尺度 \(x,x_1,b\)，域 \(E\) 与它的位，由 Behrend 型的集合给出的稀疏 \(b\)-位，对数窗口中的素数 \(p_0,p_1,N\)，以及各量的大小（[[sizes-of-data]]）。第三，误差的预算：三条定理的误差都必须以 \(fa\log^3b\) 为单位、比主量小 \(x\) 的幂。

## 用到的标准结果

- Landau 关于符号固定的 Laplace 变换的引理，取 Laplace 变换的形式（[[landau-nonnegative-coefficients]]）{{status:classical}}。
- 二次扭的零点密度：代码只证一个弱的形式，即矩形中有零点的扭至多 \(O(X^{1-(\beta-1/2)/18})\) 个，由 Jacobi 符号和的光滑均方得到；用到 Pólya–Vinogradov 不等式与特征的 theta 级数（[[polya-vinogradov]]，[[dirichlet-theta-series]]，[[quadratic-twist-families]]）{{status:classical}}。
- 算术级数的素数定理，节省任意次对数：由粗形式的经典无零点区域（\(\operatorname{Re}s\ge1-(\log|s|)^{-25}\)，来自 3–4–1 不等式）与缓变函数的 Tauber 定理得到；形式是模固定、余项取光滑化的形式（[[zero-free-region-dirichlet]]，[[pnt-arithmetic-progressions]]）{{status:classical}}。
- 对数窗口中的素数：对 \(4\) 的倍数 \(M_0\) 与 \(A\ge1\)，当 \(W\) 充分大时，每个满足 \(M_0^k\le W^A\) 的 \(k>1\) 与每个 \(U\in[W,W^A]\)，都有素数 \(p\equiv1\pmod{M_0^k}\)、\(\log p\in[U,U+W]\)（[[existence-of-data]]，定理 3）{{status:proof}}。
- Behrend 型的构造，对几个方程同时成立的形式（[[behrend-construction]]）{{status:classical}}。
- Dirichlet 定理、函数方程与 Euler 因子（[[dirichlet-theorem-primes-ap]]，[[functional-equation-dirichlet]]）。

## 看起来新的地方

这一块的工具都是经典的，组合是新的。单侧判据的通常形式要假设没有实零点；这里只要求上界对一个类中的每个素数 \(d\) 成立，在取定零点之后再选 \(d\)，去掉了这个假设。素数余项的形状（只计入不分裂的素数，即惰性的素数与 \(d\)；限制在 \(n\equiv1\pmod{q_0}\)；权 \(1/n-1/x\)）不是为判据挑选的，而是构造迫使的：两个截断的恒等式来自 \(a\)-位与 \(b\)-位上权的选取。\(q_0\) 必须是 \(18480=2^4\cdot3\cdot5\cdot7\cdot11\) 的倍数，也是构造的要求。整除 \(q_0\) 的素数都在 \(K\) 中分裂，这来自 \(d\equiv q_0/2-1\pmod{q_0}\)：对整除 \(q_0\) 的奇素数 \(p\)，\(-d\equiv1\pmod p\)，并且 \(-d\equiv1\pmod8\)。因子 \(18480\) 只是让 \(13\) 以下的每个素数都整除 \(q_0\)，于是每个不分裂的素数都至少是 \(13\)。

## 从哪里读起

[素数余项与单侧判据](#/book/r-criterion)（第 16 章）与[二次扭与 d 的选取](#/book/r-twist)（第 17 章），再读[数据与各量的大小](#/book/l-data)（第 22 章）、[素数和、主量与余项](#/book/l-primesums)（第 23 章）、[三条定理与主不等式](#/book/l-main)（第 24 章）与[第二个截断与单侧界](#/book/l-onesided)（第 25 章）。背景在[特征和与二次扭族](#/book/r-bg)（第 14 章）。首读的提纲把这一块写得最紧凑，见出处。

## 还没有可读证明的步骤

这一块之内没有：判据、\(d\) 的选取、两个截断、数据的存在与最终的界，书中都有完整的证明，并与代码的声明对过。余项的素数定理是带经典误差项的算术级数素数定理的光滑化形式，书中只写出它由哪些事实推出（[[one-sided-bound]]，定理 4）。这一块的结论以定理 A、B、C 为前提，它们的证明见其余四个方向页与[待读清单](#/expert-questions)。

有两个问题留给专家。其一，\(m\asymp\sqrt x\) 只是这一证明的要求：三个随 \(m^2\) 增长的代价迫使 \(m^2\) 不超过 \(x\) 乘以 \(\log b\) 的幂（[[one-sided-bound]]，命题 5）；别的构造能否用更长的链？其二，若三条定理的误差能做得更小，同样的约化给出的界是多少？

## 出处

- Lean，提交 `72fead10`：`New.LFunction_ne_zero_of_primeRemainder_le`（定理 1），`New.exists_entireL_quadTwist_ne_zero`（定理 2），`New.eventually_abs_primeRemainder_le`（定理 3），`New.eventually_exists_data`（定理 4），`New.Data.totalRemainder_eq`（定理 5），`New.eventually_primeRemainder_natCast_le` 与 `New.eventually_primeRemainder_le_rpow`（定理 6），`New.grh`。各定理与声明的逐条对照见所链接的概念页。
- 文件头的文献说明：`Lib/Analytic/QuadraticTwist.lean`（Jutila 1975；Heath-Brown 1995；所用的弱形式），`New/Reduction/Zeros/Criterion.lean`（Suzuki 2024；Montgomery–Vaughan §15.1–15.2；Landau 1905），`New/Reduction/Data/Existence.lean`（Shapira 2006，Behrend 1946）。
- Liu，*The Rhythm of Primes*（[paper-liu-rhythm](#/paper/paper-liu-rhythm)），第一部分 §§4–9：命题 4.9（第 18 页），定理 5.6 与 5.7（第 20–21 页），定理 6.6（第 23 页），定理 8.14（第 33 页），命题 9.2（第 35 页），定理 9.4、9.6、9.7（第 37–38 页）；附录 B 中的解析结果（定理 B.14，第 463 页）。
- Rubinstein，*An outline of the shortened proof*（[paper-rubinstein-outline](#/paper/paper-rubinstein-outline)），第 1–3 步与第 9–10 步。
- Montgomery–Vaughan，*Multiplicative Number Theory I*（2007），推论 11.19。
