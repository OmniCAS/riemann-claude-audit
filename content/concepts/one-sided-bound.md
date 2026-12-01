## 陈述

**定理（单侧界）。** 设\(q_0\)是\(18480\)的正倍数，\(d\equiv q_0/2-1\pmod{q_0}\)是素数，\(\varepsilon>0\)。则用\(\chi_d\)构成的素数余项\(R_{q_0}\)满足
\[
R_{q_0}(y)\le y^{-1/2+\varepsilon}\qquad\text{对所有充分大的实数 }y .
\]

这正是[[one-sided-criterion]]的假设。它由[[main-inequality]]\(m\,\mathrm{rem}\le fa\log^5b\)分三步推出：一个恒等式，把余项\(\mathrm{rem}\)用\(R_{q_0}\)在两个截断\(x\)与\(x_1\)处的值表示出来；在远截断\(x_1\)处的素数定理；以及数据的大小，其中\(m\ge\sqrt x\)。

记号与主不等式相同：\(a=xb\)；位的集合\(\Phi=(\mathbb Z/q_1)^\times\)，\(f=\#\Phi\)；\(a\)-位\(\Phi_a\)，属于模\(q_0\)余\(1\)的类；\(b\)-位\(\Phi_b\)，属于\(-1\)的类；权\(\kappa=a/x\)（在\(\Phi_b\)上），其余取\(a/x_1\)；\(\Lambda_K(n)=\Lambda(n)(1-\chi_d(n))\)。

## 两个截断

回忆：对整数\(A\)以及\(0<z\le A\)，
\[
\sum_{n\le A}\lambda_q(n)\Bigl(\frac An-\frac Az\Bigr)_+=A\Bigl(R_q(z)+\frac{\log z}{\varphi(q)}+c_q\Bigr), \tag{1}
\]
这就是\(R_q\)的定义乘以\(A\)：\(n>z\)的项为零。

**引理 1。** 对每个\(n\ge1\)，
\[
\sum_{\tau\in\Phi_a}\Lambda_K(n)\Bigl(\frac an-\kappa(-n\tau)\Bigr)_+
=\#\Phi_a\,\Lambda_K(n)\Bigl(\frac an-\frac a{x_1}\Bigr)_+
+\#\Phi_b\,\lambda_{q_0}(n)\Bigl[\Bigl(\frac an-\frac ax\Bigr)_+-\Bigl(\frac an-\frac a{x_1}\Bigr)_+\Bigr].
\]

*证明。* 若\(n\)与\(q_1\)不互素且\(\Lambda(n)\ne0\)，则\(n\)是某个整除\(q_1\)的素数的幂。这样的素数整除\(q_0\)（\(T\)只含素因子 2 与 3），所以在\(K\)中分裂，从而\(\Lambda_K(n)=0\)，两边都为零。设\(n\)与\(q_1\)互素。位\(-n\tau\)的权为\(a/x_1\)，除非它是\(b\)-位，这时权为\(a/x\)。对\(\tau\in\Phi_a\)，位\(-n\tau\)模\(q_0\)属于\(-n\)的类，所以只有当\(n\equiv1\pmod{q_0}\)时它才可能是\(b\)-位；而此时\(\tau\mapsto-n\tau\)把\(\Phi_a\)双射地映到\(-1\)类的位上，所以\(\tau\in\Phi_a\)中恰有\(\#\Phi_b\)个满足\(-n\tau\in\Phi_b\)。当\(n\equiv1\pmod{q_0}\)时，\(\Lambda_K(n)=\lambda_{q_0}(n)\)。\(\blacksquare\)

所以每个素数幂都在远截断\(x_1\)处被所有\(a\)-位计入；而素数幂\(n\equiv1\pmod{q_0}\)还在截断\(x\)与\(x_1\)之间被稀疏的\(b\)-位集合额外计入。素数余项中的同余条件与光滑化权正是由此而来。

**命题 2。** \(\mathrm{rem}=a\bigl(\#\Phi_b\,(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_a\,R_1(x_1)\bigr)\)。

*证明。* 将引理 1 对\(n\le a\)求和，并以\(A=a\)应用 (1)：一次取\(q=1\)，\(z=x_1\)；再取\(q=q_0\)，分别在\(z=x\)与\(z=x_1\)处。常数\(c_{q_0}\)相消，得
\[
\sum_{\tau\in\Phi_a}s_{\mathrm{fin}}(a,\tau)=a\bigl(\#\Phi_b(R_{q_0}(x)-R_{q_0}(x_1))+\#\Phi_aR_1(x_1)\bigr)+a\Bigl(\#\Phi_a(\log x_1+c_1)+\#\Phi_b\frac{\log x-\log x_1}{\varphi(q_0)}\Bigr).
\]
另一方面，\(\sum_{\tau\in\Phi}\log\kappa(\tau)=f(\log a-\log x_1)-\#\Phi_b(\log x-\log x_1)\)，所以\(\log(a/\bar\kappa)=\log x_1+\#\Phi_b(\log x-\log x_1)/f\)。由于\(f=\#\Phi_a\varphi(q_0)\)，期望值\(\#\Phi_a\,s_{\mathrm{main}}=\#\Phi_a\,a(\log(a/\bar\kappa)+c_1)\)恰好就是第二个括号。相减即得结论。\(\blacksquare\)

于是素数和的主项\(\log x\)、\(\log x_1\)与\(c_1\)被\(s_{\mathrm{main}}\)的选取消去，剩下的就是余项本身。

**命题 3。** \(R_{q_0}(x)\le\dfrac{\varphi(q_0)\log^6b}{m}+|R_{q_0}(x_1)|+\log b\cdot|R_1(x_1)|\)。

*证明。* 由命题 2，
\[
R_{q_0}(x)=\frac{\mathrm{rem}}{a\,\#\Phi_b}+R_{q_0}(x_1)-\frac{\#\Phi_a}{\#\Phi_b}R_1(x_1).
\]
由主不等式，\(\mathrm{rem}/(a\#\Phi_b)\le f\log^5b/(m\,\#\Phi_b)=\varphi(q_0)\log^5b\cdot\#\Phi_a/(m\,\#\Phi_b)\)，而\(\#\Phi_a\le\#\Phi_b\log b\)。\(\blacksquare\)

## 远截断

**定理 4（余项的素数定理）。** 设\(d\)是不整除\(q\)的奇素数。对每个整数\(B\ge0\)，对所有充分大的\(y\)有\(|R_q(y)|\le(\log y)^{-B}\)。特别地\(R_q(y)\to0\)。

这是模\(q\)与模\(qd\)的特征的素数定理，带经典误差项，取余项的光滑化形式。它由以下几点推出：\(R_q\)的变换（[[one-sided-criterion]]，引理 5）；函数\(E_\chi\)的无零点区域\(\operatorname{Re}s\ge1-(\log|s|)^{-25}\)，以及在该区域上的界\(|E'_\chi/E_\chi|\le2(\log|s|)^{25}\)；以及关于缓变函数的一个 Tauber 型定理。余项是缓变的，因为当\(1\le y\le z\)时\(|R_q(z)-R_q(y)|\le13(z-y)/y\)。无零点区域是经典的（[[zero-free-region-dirichlet]]，[[pnt-arithmetic-progressions]]）；指数\(25\)只是为了方便，并非最优。

缓变性也使结论从整数过渡到实变量：当\(y\ge2\)时\(R_q(y)\le R_q(\lfloor y\rfloor)+26/y\)。

## 定理的证明

只需对\(0<\eta<1/100\)证明以\(7\eta\)代替\(\varepsilon\)的界。设\(x\)是大整数。存在可容许数据，满足
\[
m\ge\sqrt x,\qquad\log b\le2x^{\eta},\qquad\log x_1\ge x^{\eta/12}
\]
（[[existence-of-data]]）。由定理 4（取\(B\ge24/\eta\)），当\(x\)充分大时，\(|R_{q_0}(x_1)|\)与\(|R_1(x_1)|\)都至多为\((\log x_1)^{-B}\le x^{-2}\)。命题 3 给出
\[
R_{q_0}(x)\le\varphi(q_0)\frac{(2x^{\eta})^6}{\sqrt x}+x^{-2}+2x^{\eta}x^{-2}\le\bigl(64\varphi(q_0)+3\bigr)\,x^{-1/2+6\eta}.
\]
对实数\(y\ge2\)，有\(R_{q_0}(y)\le R_{q_0}(\lfloor y\rfloor)+26/y\)以及\(\lfloor y\rfloor^{-1/2+6\eta}\le2y^{-1/2+6\eta}\)。因此当\(y\)充分大时，\(R_{q_0}(y)\le(128\varphi(q_0)+32)\,y^{-1/2+6\eta}\le y^{-1/2+7\eta}\)。\(\blacksquare\)

## 指数从哪里来

在命题 3 中，除去素数定理使之可忽略的项，右边是\(\log^6b/m\)。因子\(\log^6b\le64x^{6\eta}\)是主量相消之后构造的全部代价：\(\log^5b\)来自主不等式，另一个\(\log b\)来自两组位之比\(\#\Phi_a/\#\Phi_b\)。因子\(1/m\)是收益：对\(m\)个提升中的每一个，余项都进入定理 A 的上界一次。由\(m\ge\sqrt x\)，界为\(x^{-1/2+6\eta}\)。

\(m\)为什么约为\(\sqrt x\)而不更大，是对可容许数据的一个约束，数据从一开始就固定了\(m\in[\sqrt x,2\sqrt x]\)。证明中有三个不等式涉及\(m^2\)：

1. 定理 C 中一次提升的代价：\(3m^2\le x\log^2b\)；
2. 定理 C 中扭的分母：\(m^2\le x\log^2b/C\)，其中\(C=4\cdot10^6e^{180}\)；
3. 定理 A 中层\(N\)处的损失（其中\(\log N\ge m\log b\)）：\(m^2\le2x\log b\log x_1\)。

对[[existence-of-data]]给出的数据，\(\log x_1\le(\log b)^{1/6}\)。

**命题 5（\(m\)的大小）。** 设\(m=x^{1/2+\theta}\)，\(\theta\ge0\)，并设不等式 1–3 成立且\(\log x_1\le(\log b)^{1/6}\)。则\(\log b\ge\sqrt3\,x^{\theta}\)，\(\log b\ge(x^{2\theta}/2)^{6/7}\)，并且命题 3 的主项满足
\[
\frac{\varphi(q_0)\log^6b}{m}\ge27\,\varphi(q_0)\,x^{-1/2+5\theta}.
\]
特别地，把\(m\)取得比\(\sqrt x\)大一个幂\(x^{\theta}\)，命题 3 的界至少变差\(x^{5\theta}\)倍。

*证明。* 由不等式 1，\(\log^2b\ge3m^2/x=3x^{2\theta}\)，所以\(\log b\ge\sqrt3\,x^{\theta}\)。由不等式 3 与\(\log x_1\le(\log b)^{1/6}\)，\((\log b)^{7/6}\ge m^2/(2x)=x^{2\theta}/2\)。由第一个界，\(\log^6b/m\ge27x^{6\theta}/x^{1/2+\theta}=27x^{-1/2+5\theta}\)。∎

用数据的参数\(\eta\)（\(\log b\approx x^{\eta}\)）来说，不等式 1、2、3 分别要求\(\eta\ge\theta\)、\(\eta\ge\theta\)、\(\eta\ge12\theta/7\)，而界的指数\(-\tfrac12-\theta+6\eta\)至少是\(-\tfrac12+5\theta\)。这三个不等式只是这一证明所必需的，并不说明别的构造不能用更大的\(m\)。

条件\(2m^2t\,x_1\le b\)（其中\(t=5r\)）使定理 C 中补全成基所用的标量的代价保持为\(b\)。它也是\(m\)的二次式，但不是起限制作用的那个：\(b\)远大于\(t\,x_1\)乘以\(x\)的任何幂。细节与所依据的声明见[[sizes-of-data]]中“为什么\(m\)约为\(\sqrt x\)”一节。

## 出处

- Lean：`New.Data.totalRemainder_eq`（命题 2），`New.Data.primeRemainder_le`（命题 3），`New.eventually_abs_primeRemainder_le`（定理 4），`New.eventually_exists_data`（数据），`New.eventually_primeRemainder_natCast_le`（整数处的界，常数为\(64\varphi(q_0)+3\)），`New.eventually_primeRemainder_le_rpow`（本定理）。条件\(2m^2t\,x_1\le b\)是 `New.Data.integral_forms_long` 中的 `h_cost`。陈述与常数已在 commit `72fead10` 处与这些声明对照。
- Liu，*The Rhythm of Primes*，§6（定理 6.4–6.6）以及 §9.1–9.4（引理 9.1，命题 9.2 与 9.5，定理 9.6）；上文的证明依循此书。关于两个截断，见 Rubinstein，*An outline of the shortened proof*，第 9–10 步。
- Montgomery–Vaughan 2007，推论 11.19（带经典误差项的算术级数素数定理）。
