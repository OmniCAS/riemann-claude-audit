## Statement

The classical Landau theorem ([[landau-nonnegative-coefficients]]) starts from a one-sided bound valid for all large \(x\). The theorem below is its windowed form: the one-sided bound is needed only on a sequence of [[windows-of-exponent|windows]]. First the hypotheses, as two definitions.

Definition 1 (pole datum). A triple \((H,A,Z)\) is a **pole datum** if

1. \(H\colon[1,\infty)\to\mathbb R\) is measurable and \(|H(x)|\le Bx^2\) for a constant \(B\);
2. \(Z\subset\{\operatorname{Re}s>0\}\) has no accumulation point in \(\{\operatorname{Re}s>0\}\);
3. \(A\) is holomorphic on \(\{\operatorname{Re}s>0\}\setminus Z\), and \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\) for \(\operatorname{Re}s>2\);
4. every \(\rho\in Z\) is a simple pole of \(A\): near \(\rho\), \(A(s)=\frac{c_\rho}{s-\rho}+h(s)\) with \(h\) holomorphic at \(\rho\) and \(c_\rho\neq0\); when \(\rho\) is real, \(c_\rho>0\).

Definition 2 (integrated window hypothesis). Let \(0<\theta<1\) and \(\lambda>1\). \(H\) satisfies \((\mathrm{IW})_{\theta,\lambda}\) if for every \(\eta>0\) and every \(Y_0\) there are \(Y\ge Y_0\) and a measurable \(R\colon[Y,Y^\lambda]\to[0,\infty)\) with \(H\le R\) on \([Y,Y^\lambda]\) and
\[
\int_Y^{Y^\lambda}R(x)\,x^{-\theta-1}\,dx\le Y^\eta .
\]

Theorem (one-sided bound on windows). Let \((H,A,Z)\) be a pole datum, \(0<\theta<1\), \(\lambda>1\), and suppose \(H\) satisfies \((\mathrm{IW})_{\theta,\lambda}\). Then every \(\rho\in Z\) satisfies \(\operatorname{Re}\rho\le\theta\).

Corollary (pointwise form). If there is a constant \(C\) such that for arbitrarily large \(Y\), \(H(x)\le Cx^\theta\) for all \(x\in[Y,Y^\lambda]\), then \(H\) satisfies \((\mathrm{IW})_{\theta,\lambda}\), and therefore every point of \(Z\) satisfies \(\operatorname{Re}\rho\le\theta\).

Proof of the corollary: take \(R(x)=|C|x^\theta\); then \(\int_Y^{Y^\lambda}R(x)x^{-\theta-1}\,dx=|C|(\lambda-1)\log Y\), which for a given \(\eta>0\) is at most \(Y^\eta\) once \(Y\) is large.

The integrated form allows the bound on windows to carry logarithmic factors, even factors \(Y^{o(1)}\); it is also exactly the quantity the proof uses.

## Proof

Put \(u=\log x\) and \(g(u)=H(e^u)\). Then \(|g(u)|\le Be^{2u}\) for \(u\ge0\), and \(A(s)=\int_0^\infty g(u)e^{-su}\,du\) for \(\operatorname{Re}s>2\) ([[laplace-transform]]). The window \([Y,Y^\lambda]\) becomes \([U,\lambda U]\) with \(U=\log Y\); write \(\lambda=1+\delta\) and \(r(u)=R(e^u)\), so that the hypothesis reads \(\int_U^{\lambda U}r(u)e^{-\theta u}\,du\le e^{\eta U}\).

### Step 1: Taylor coefficients are kernel integrals

For \(\operatorname{Re}s>2\) and integers \(k\ge0\), differentiating under the integral sign (\(|g(u)u^ke^{-su}|\le Bu^ke^{-(\operatorname{Re}s-2)u}\) is integrable, uniformly in a neighbourhood of \(s\)) gives
\[
T_k(s):=\frac{(-1)^k}{k!}A^{(k)}(s)=\int_0^\infty g(u)\,\frac{u^k}{k!}\,e^{-su}\,du .
\]
Two facts about the kernel \(u^ke^{-au}/k!\) (\(a>0\)) are used: \(\int_0^\infty\frac{u^k}{k!}e^{-au}\,du=a^{-k-1}\), and, since \((au)^k/k!\le e^{au}\), \(\frac{u^k}{k!}e^{-au}\le a^{-k}\) for all \(u\ge0\).

### Step 2: a one-sided bound controls the coefficients

Let \(\sigma>2\) and \(t\) be real. Since \(|e^{-(\sigma+it)u}|=e^{-\sigma u}\) and \(T_k(\sigma)\) is real,
\[
|T_k(\sigma+it)|+T_k(\sigma)\le\int_0^\infty\bigl(|g(u)|+g(u)\bigr)\frac{u^k}{k!}e^{-\sigma u}\,du=2\int_0^\infty g_+(u)\frac{u^k}{k!}e^{-\sigma u}\,du,
\]
where \(g_+=\max(g,0)\). Only an upper bound for \(g\) is used here: \(|g|+g\) sees only the positive part of \(g\). On the window \([U,\lambda U]\), \(0\le g_+\le r\); writing \(e^{-\sigma u}=e^{-\theta u}e^{-(\sigma-\theta)u}\) and using the maximum of the kernel,
\[
\int_U^{\lambda U}g_+\frac{u^k}{k!}e^{-\sigma u}\,du\le(\sigma-\theta)^{-k}\int_U^{\lambda U}r(u)e^{-\theta u}\,du\le(\sigma-\theta)^{-k}e^{\eta U}.
\]
Outside the window only \(g_+\le Be^{2u}\) is used, which leaves \(B\int_{(0,\infty)\setminus[U,\lambda U]}\frac{u^k}{k!}e^{-(\sigma-2)u}\,du\).

### Step 3: the choice of parameters and the tails outside the window

Lemma 1. Put \(l=2+6/\delta\), \(M=l(1+\delta)\), \(\sigma=M(l+2)\). For every \(U\ge1\), the integer \(k=\lceil(1+\tfrac\delta2)\sigma U\rceil\) satisfies \(k\ge U\) and
\[
\int_{(0,\infty)\setminus[U,\lambda U]}\frac{u^k}{k!}e^{-(\sigma-2)u}\,du\le C_1\sigma^{-k},\qquad C_1=\frac e{\sigma-2-l}+\frac1{\sigma-2+l}.
\]

Proof. Write \(a_\mp=\sigma-2\mp l>0\). On \(u>\lambda U\), \(e^{-(\sigma-2)u}\le e^{-l\lambda U}e^{-a_-u}\); on \(0<u<U\), \(e^{-(\sigma-2)u}\le e^{lU}e^{-a_+u}\); so the integral is at most \(e^{-l\lambda U}a_-^{-k-1}+e^{lU}a_+^{-k-1}\). For \(a>0\), \(\sigma/a\le e^{(\sigma-a)/a}\) gives
\[
e^{x}a^{-k-1}\le\frac{e^{\,x+k(\sigma-a)/a}}{a\,\sigma^k}.
\]
From \(l\delta=6+2\delta\) one checks the identities \((1+\tfrac\delta2)(l+2)=M-1\) and \((1+\tfrac\delta2)(l-2)=l+1\), so \((1+\tfrac\delta2)\sigma=M(M-1)\). For the first term, \(x=-l\lambda U=-MU\), \((\sigma-a_-)/a_-=\frac{l+2}{(M-1)(l+2)}=\frac1{M-1}\), and \(k\le M(M-1)U+1\), so the exponent is at most \(\frac1{M-1}\le1\). For the second term, \(x=lU\), \((\sigma-a_+)/a_+=-\frac{l-2}{a_+}\), and \(k(l-2)\ge(l+1)\sigma U\ge l\,a_+U\) (the last inequality is equivalent to \(\sigma\ge l^2-2l\), which holds because \(\sigma=M(l+2)>l(l+2)\)), so the exponent is at most \(0\). Finally \(k\ge U\) because \(\sigma>1\).

The kernel \(\frac{u^k}{k!}e^{-\sigma u}\) is \(\sigma^{-k-1}\) times a Gamma density with mean \((k+1)/\sigma\approx(1+\tfrac\delta2)U\), exactly the middle of the window \([U,(1+\delta)U]\), and relative width about \(k^{-1/2}\). Lemma 1 says that with this choice of \(k\), the \(k\)-th Taylor coefficient essentially sees a single window.

Combining Steps 2 and 3: put \(C_2=2+2BC_1\). For every \(\eta>0\), the hypothesis \((\mathrm{IW})\) provides arbitrarily large \(U\), and for these \(U\), for \(k=k(U)\ge U\) and for every real \(t\),
\[
|T_k(\sigma+it)|+T_k(\sigma)\le C_2\,e^{\eta U}(\sigma-\theta)^{-k}.\qquad(\star)
\]
Here \(\sigma^{-k}\le(\sigma-\theta)^{-k}\) and \(e^{\eta U}\ge1\) were used. \(\sigma\) and \(C_2\) depend neither on \(\eta\) and \(U\) nor on the poles.

### Step 4: coefficients near a pole

(a) Every point of \(Z\) satisfies \(\operatorname{Re}\rho\le2\): on \(\operatorname{Re}s>2\), \(A\) is given by the integral and is holomorphic, so it has no poles there. (b) The intersection of \(Z\) with any closed disc in \(\{\operatorname{Re}s>0\}\) is finite (a set without accumulation points in a compact set is finite). (c) If \(f\) is holomorphic on the open disc \(B(z,r)\) and \(0<r'<r\), there is \(M\) with \(|f^{(k)}(z)/k!|\le Mr'^{-k}\) for all \(k\) ([[cauchy-estimates]]). (d) If \(f\) is holomorphic on \(B(z,r)\setminus\{\rho\}\) and \(f(s)=\frac c{s-\rho}+h(s)\) near \(\rho\neq z\), then \(f-\frac c{s-\rho}\) is holomorphic on \(B(z,r)\); since \(\frac{(-1)^k}{k!}\frac{d^k}{ds^k}(s-\rho)^{-1}=(s-\rho)^{-k-1}\), (c) gives for \(0<r'<r\)
\[
\Bigl|\frac{(-1)^k}{k!}f^{(k)}(z)-\frac c{(z-\rho)^{k+1}}\Bigr|\le Mr'^{-k}.
\]
(e) Comparison of growth: let \(0<d<d'\le\sigma-\theta\), \(c>0\), and \(M,C\) constants. Take \(\eta=\tfrac12\log(d'/d)\). For \(k\ge U\), \(e^{\eta U}\le(d'/d)^{k/2}\), so
\[
Md'^{-k}+Ce^{\eta U}(\sigma-\theta)^{-k}\le(|M|+|C|)\Bigl(\frac d{d'}\Bigr)^{k/2}d^{-k},
\]
which is less than \(c\,d^{-k}\) for all large \(U\). Note that \(\eta\) depends on the position of the pole; here it matters that the integrated window hypothesis holds for every \(\eta>0\).

### Step 5: the nearest pole

Suppose there is \(\rho_0\in Z\) with \(\operatorname{Re}\rho_0>\theta\). The closed disc \(\bar B(\sigma,\sigma-\theta)\) lies in \(\operatorname{Re}s\ge\theta>0\), so by (b) its intersection \(F\) with \(Z\) is finite. Let \(D\) be the distance from \(\sigma\) to \(F\) (\(D=\sigma-\theta\) if \(F\) is empty). Then \(D\le\sigma-\theta\), and the open disc \(B(\sigma,D)\) contains no point of \(Z\). There are two cases.

Case 1: some \(\rho_1\in Z\) has \(\sigma-\operatorname{Re}\rho_1<D\).

Case 2: every \(\rho\in Z\) has \(\operatorname{Re}\rho\le\sigma-D\). Then \(D\le\sigma-\operatorname{Re}\rho_0<\sigma-\theta\), so \(F\) is not empty; a point \(w\) of \(F\) nearest to \(\sigma\) satisfies \(|\sigma-w|=D\) and \(\operatorname{Re}w\le\sigma-D\), so it must be the real number \(\beta=\sigma-D\), and it is the only point at distance \(D\); moreover \(\beta\ge\operatorname{Re}\rho_0>\theta\). Since \(F\) is finite, there is \(r\in(D,\sigma-\theta]\) with \(B(\sigma,r)\cap Z=\{\beta\}\).

### Step 6: a real pole

In Case 2, take \(d'=(D+r)/2\). By (d), \(T_k(\sigma)\ge c_\beta D^{-k-1}-Md'^{-k}\); by \((\star)\) with \(t=0\) (and \(|T_k(\sigma)|\ge0\)), \(T_k(\sigma)\le C_2e^{\eta U}(\sigma-\theta)^{-k}\). Since \(c_\beta>0\),
\[
\frac{c_\beta}D\,D^{-k}\le Md'^{-k}+C_2e^{\eta U}(\sigma-\theta)^{-k},
\]
which contradicts (e) with \(d=D\): first fix \(\eta\) and \(U_0\) by (e), then take \(U\ge U_0\) from \((\mathrm{IW})\). This is the only place where the sign of the residue at a real pole is used: if \(c_\beta<0\), \(T_k(\sigma)\) would be a large negative number, which is no contradiction with an upper bound.

### Step 7: a complex pole, and a vertical shift

In Case 1, let \(\varepsilon=\tfrac12\min\bigl(D-(\sigma-\operatorname{Re}\rho_1),\ \sigma-D\bigr)>0\). The closed disc \(\bar B(\sigma+i\operatorname{Im}\rho_1,D+\varepsilon)\) lies in \(\operatorname{Re}s\ge(\sigma-D)/2>0\), so its intersection \(F'\) with \(Z\) is finite. For two distinct points \(p,p'\) of \(F'\), there is at most one real \(\gamma\) with \(|\sigma+i\gamma-p|=|\sigma+i\gamma-p'|\): this equation reads \((\sigma-\operatorname{Re}p)^2+(\gamma-\operatorname{Im}p)^2=(\sigma-\operatorname{Re}p')^2+(\gamma-\operatorname{Im}p')^2\), which is linear in \(\gamma\) when \(\operatorname{Im}p\neq\operatorname{Im}p'\); when \(\operatorname{Im}p=\operatorname{Im}p'\) it says \((\sigma-\operatorname{Re}p)^2=(\sigma-\operatorname{Re}p')^2\), and \(\operatorname{Re}p,\operatorname{Re}p'\le2<\sigma\) gives \(p=p'\). So we can choose \(\gamma\) with \(|\gamma-\operatorname{Im}\rho_1|<\varepsilon\) avoiding these finitely many values. Put \(z=\sigma+i\gamma\). Then \(|z-\rho_1|<(\sigma-\operatorname{Re}\rho_1)+\varepsilon\le D-\varepsilon\); the points of \(Z\) in \(\bar B(z,D)\) all lie in \(F'\), and among them the point \(\rho\) nearest to \(z\) is unique, at distance \(d=|z-\rho|<D\). Take \(r\in(d,D]\) with \(B(z,r)\cap Z=\{\rho\}\), and \(d'=(d+r)/2\).

\(A\) is holomorphic on \(B(\sigma,D)\), so by (c), \(|T_k(\sigma)|\le M'd'^{-k}\); by (d), \(|T_k(z)|\ge|c_\rho|d^{-k-1}-Md'^{-k}\); by \((\star)\) with \(t=\gamma\), \(|T_k(z)|\le C_2e^{\eta U}(\sigma-\theta)^{-k}-T_k(\sigma)\le C_2e^{\eta U}(\sigma-\theta)^{-k}+M'd'^{-k}\). Hence
\[
\frac{|c_\rho|}d\,d^{-k}\le(M+M')d'^{-k}+C_2e^{\eta U}(\sigma-\theta)^{-k},
\]
again contradicting (e). No sign of the residue is needed here: the term \(T_k(\sigma)\) in \((\star)\) lets the one-sided bound control \(|T_k(z)|\), and \(T_k(\sigma)\) is small because \(\sigma\) is farther than \(d'\) from every pole. Both cases lead to a contradiction, which proves the theorem.

### Another proof

One can also expand only at real points. Take a large real \(\sigma_1\) whose nearest poles are a single real pole or a single pair of conjugate poles (true for all but countably many \(\sigma_1\); this needs \(Z\) to be symmetric under conjugation). For a conjugate pair, \(\sigma_1-p_1=re^{-i\varphi}\) with \(0<\varphi<\pi/2\), and the main term of the \(k\)-th coefficient is \(2|c|r^{-k-1}\cos(\alpha+(k+1)\varphi)\); the angle advances by \(\varphi<2\pi/3\) per step and cannot jump over the arc \(\{\cos\ge\tfrac12\}\) of length \(2\pi/3\), so among any \(\lceil2\pi/\varphi\rceil\) consecutive \(k\) one has the cosine at least \(\tfrac12\). This proof assumes \(|H(x)|\le Bx\) and uses tail estimates for the Gamma integral in place of Lemma 1.

## Examples

Concentration of the kernel. Take the route's \(\lambda=\tfrac32\), i.e. \(\delta=\tfrac12\): \(l=14\), \(M=21\), \(\sigma=336\), \(C_1\approx0.01137\). For \(Y=10^6\), \(U=\log Y\approx13.816\) and \(k=\lceil420U\rceil=5803\); the window is \([13.816,\,20.723]\), the mean of the kernel is \(5804/336\approx17.274\), its standard deviation \(\sqrt{5804}/336\approx0.227\), a relative width of \(1.3\%\). The mass of the kernel \(u^ke^{-334u}/k!\) outside the window is a fraction \(9\times10^{-44}\) of the total; the bound \(C_1\sigma^{-k}\) of Lemma 1 is \(3\times10^{-15}\) of the total, far more generous but sufficient.

The windows must lengthen. Take \(H(x)=x^{0.8}\cos(\log x)\). Then \(A(s)=\int_0^\infty e^{(0.8-s)u}\cos u\,du=\frac{s-0.8}{(s-0.8)^2+1}\), with poles \(0.8\pm i\), both of residue \(\tfrac12\), and no real pole: \((H,A,\{0.8\pm i\})\) is a pole datum. The bound \(H(x)\le x^{0.6}\) holds on every interval \([e^{\pi/2+2\pi j},e^{3\pi/2+2\pi j}]\) where \(\cos(\log x)\le0\), yet the poles have real part \(0.8>0.6\): these intervals have a fixed ratio of endpoints and are not windows ([[windows-of-exponent]]). A window of exponent \(\tfrac32\) is \([U,\tfrac32U]\) on the logarithmic scale; once \(U>4\pi\) (i.e. \(Y>e^{4\pi}\approx2.87\times10^5\)) its length exceeds \(2\pi\), so it contains a point with \(\cos(\log x)=1\), where \(H(x)=x^{0.8}>x^{0.6}\).

The residue at a real pole must be positive. Take \(H(x)=-x^{0.8}\); then \(A(s)=-\frac1{s-0.8}\), whose only pole \(0.8\) is real with residue \(-1\). For every \(\theta\), \(H(x)\le0\le x^\theta\) everywhere, yet the conclusion fails. The condition \(c_\rho>0\) in Definition 1 excludes this; it is used in Step 6, and only there.

## Role in this problem

This is the core of the analytic part of [the proof route](#/book/part-statement). It is the only place where the zeros of the L-functions of the [[level]] enter the argument; later parts use zeros only of auxiliary characters, through zero-density estimates ([host fields and auxiliary primes](#/book/part-host)). [[windowed-landau-criterion|The windowed Landau criterion]] applies it to positive combinations of \(G\) and the \(G_\chi\): by [[mellin-transform-chebyshev]], the poles there are the zeros of the L-functions, and the residues at real zeros are automatically positive. The proof uses only four things: the a-priori bound \(|H(x)|\le Bx^2\), which controls the integral outside the windows; the one-sided bound on windows; the local shape of the transform near its poles; and the sign of the residues at real poles. It needs neither non-negative Dirichlet coefficients for \(H\) nor the explicit formula. The integrated form of the hypothesis is weaker than the pointwise one and allows losses of \(Y^{o(1)}\) on the windows.

## Sources

- Landau 1905: the singularity theorem for integrals of non-negative functions; Widder 1941: differentiation of the Laplace transform under the integral sign.
- paper-adriazola-route §2.2 (Lemmas 2.1–2.3), §2.3 (Theorem 2.4 and its proof, the "other proof" above).
- paper-zhang-ihes Proposition 2.1, Lemma 2.2 (the tail lemma, with the same choice \(k\approx(1+\delta/2)\sigma U\)).
- paper-rubinstein-zeta Part II §1 (the positive-part inequality and the crude bound \(|g(u)|\ll e^{2u}\)).
- paper-kramer-unpacking §§2.3–2.7.
- paper-jaswal-zenodo §3.3, Theorem 3.2 (the steps of the formal proof).
- alpoge-lean-archive, directory `Development/AutomorphicArithmetic/DedekindLFunctions/`: `LandauZeroFreeCriterion.lean` (`PoleData`, `WindowHypU`); `CharFamily.lean` (`WindowHyp`); `LandauTheorems/landauWindow.lean` (`landau_window`, `landau_window_key`, `landau_window_contra`), `landauWindowIneq.lean` (`landau_window_ineq`), `landauTails.lean` (`landau_tails`, `landau_tails_chernoff`, `landau_tails_pow`), `LandauKernelMax.lean`, `kernelIntegral.lean`, `IteratedDerivLaplace.lean`, `LandauCoeff.lean`, `LandauPoleReLe.lean`, `LandauFinite.lean`, `LandauDichotomy.lean` (`landau_dichotomy`), `LandauNearest.lean` (`landau_nearest`), `LandauCauchy.lean`, `LandauPoleAsym.lean`, `LandauGrowthContra.lean`, `WindowHypOfRpow.lean`, `WindowHypUOfWindowHyp.lean`.
- Numerical values: the tails of the Gamma distribution from the incomplete Gamma function in mpmath.
