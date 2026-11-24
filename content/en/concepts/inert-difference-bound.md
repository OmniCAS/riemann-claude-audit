## Statement

[[inert-prime-identity|The inert-prime identity]] turns the divisibility over one quadratic field into the difference \(G-G_\chi\). What a one-sided upper bound for the difference yields is answered by the following proposition. Write \(m_\zeta(s)\) for the order of the zero of \(\zeta\) at \(s\) and \(m_\chi(s)\) for that of \(L(s,\chi)\) (zero when \(s\) is not a zero).

Proposition (an upper bound for a difference). Let \(\chi_1,\dots,\chi_N\) be non-principal Dirichlet characters, \(w_i>0\) with \(\sum_iw_i=1\), \(0\le\theta<1\), \(\lambda>1\) and \(C>0\). Suppose that

1. \(L(\beta,\chi_i)\ne0\) for every \(i\) and every real \(\beta\in(\theta,1)\);
2. for arbitrarily large \(Y\), \(G(x)-\sum_iw_iG_{\chi_i}(x)\le Cx^\theta\) for all \(x\in[Y,Y^\lambda]\).

Then for every \(s\) with \(\operatorname{Re}s>\theta\) and \(s\ne1\),
\[
m_\zeta(s)=\tfrac12\sum_iw_i\bigl(m_{\chi_i}(s)+m_{\bar\chi_i}(s)\bigr).
\]

For one real character \(\chi\) (\(N=1\)) the conclusion reads: in \(\operatorname{Re}s>\theta\) the zeros of \(\zeta\) are exactly the zeros of \(L(s,\chi)\), with the same orders. It does not exclude zeros.

## Proof

Put \(H=G-\sum_iw_iG_{\chi_i}\). By [[mellin-transform-chebyshev]], for \(\operatorname{Re}s>2\)
\[
\int_1^\infty H(x)x^{-s-1}\,dx=A(s):=F(s)-\tfrac12\sum_iw_i\bigl(F_{\chi_i}(s)+F_{\bar\chi_i}(s)\bigr),
\]
and \(A\) is meromorphic on \(\mathbb C\) and holomorphic at \(s=1\); in \(\operatorname{Re}s>0\) the poles of \(F\) and \(F_\chi\) are simple, with residue at \(\rho\) equal to the order of the zero divided by \(\rho(1-\rho)\). So the residue of \(A\) at \(\rho\) is
\[
\frac{d_\rho}{\rho(1-\rho)},\qquad d_\rho=m_\zeta(\rho)-\tfrac12\sum_iw_i\bigl(m_{\chi_i}(\rho)+m_{\bar\chi_i}(\rho)\bigr).
\]
Let \(Z=\{\rho:\operatorname{Re}\rho>0,\ d_\rho\ne0\}\). At the points with \(d_\rho=0\) the singular parts cancel and \(A\) is holomorphic, so \(A\) is holomorphic on \(\{\operatorname{Re}s>0\}\setminus Z\); \(Z\) lies in the zero set of finitely many entire functions and has no accumulation point; and \(|H(x)|\le Bx^2\) by Proposition 1(d) of [[smoothed-chebyshev-functions]].

The proof of [[windowed-landau-pole-data|the theorem on one-sided bounds on windows]] uses the sign of the residue at a real pole in one place only: the real pole \(\beta\) of its Step 6 satisfies \(\beta>\theta\). So only the real points of \(Z\) with \(\rho>\theta\) must be checked. Such a \(\rho\) lies in \((\theta,1)\) (L-functions have no zeros on \(\operatorname{Re}s\ge1\), [[l-nonvanishing-re-one]]) and would be a real zero of \(\zeta\), of some \(L(\cdot,\chi_i)\) or of some \(L(\cdot,\bar\chi_i)\). \(\zeta\) has no zero in \((0,1)\), since \((1-2^{1-\beta})\zeta(\beta)=\sum_n(-1)^{n-1}n^{-\beta}>0\); for real \(\beta\), \(L(\beta,\bar\chi_i)=\overline{L(\beta,\chi_i)}\), which is non-zero by hypothesis 1. So \(Z\) has no real point above \(\theta\), and the condition on real poles holds vacuously. Hypothesis 2 is a pointwise bound on windows, which implies the integrated form, and the theorem gives: every point of \(Z\) has \(\operatorname{Re}\rho\le\theta\), that is, \(d_\rho=0\) whenever \(\operatorname{Re}\rho>\theta\).

## Examples

A difference cancels common zeros. If \(\zeta\) and \(L(s,\chi)\) both have a simple zero at \(\rho_0\) with \(\operatorname{Re}\rho_0>\tfrac12\), then in the explicit formula \(G\) and \(G_\chi\) each contain a term \(x^{\rho_0}/(\rho_0(1-\rho_0))\), and the two cancel exactly in \(G-G_\chi\); \(d_{\rho_0}=1-1=0\) and \(A\) has no pole at \(\rho_0\). An upper bound for the difference does not see such a zero, and the proposition indeed does not exclude it.

The condition on real zeros cannot be dropped. If \(L(s,\chi)\) has a simple zero at a real \(\beta\in(\theta,1)\) and \(\zeta(\beta)\ne0\), then \(d_\beta=-1\), the residue \(-1/(\beta(1-\beta))\) of \(A\) at \(\beta\) is negative, and the corresponding term of \(H=G-G_\chi\) is \(-x^\beta/(\beta(1-\beta))\): negative, and fully compatible with the upper bound \(H(x)\le Cx^\theta\). This is the situation of the example \(H(x)=-x^{0.8}\) of [[windowed-landau-pole-data]].

Numerically, for \(d=7\), \((G-G_\chi)(x)/\sqrt x\) lies in \([-0.144,\,0.180]\) for \(10^3\le x\le2\times10^6\) ([[inert-prime-identity]]). If this held for all large \(x\), and \(L(\beta,(\tfrac\cdot7))\) had no real zero in \((\tfrac12,1)\), the proposition would still only say that \(\zeta\) and \(L(s,(\tfrac\cdot7))\) have the same zeros in \(\operatorname{Re}s>\tfrac12\).

## Role in this problem

The proposition shows why a single quadratic field is not enough: the chain bounds \(G-G_\chi\) from above, and a difference only matches the zeros of \(\zeta\) with those of \(L(s,\chi)\). So the final assembly does not use a difference. Over a host field, [[balance-identity|the balance identity]] writes the divisibility as a combination over all characters of the Galois group of the host; averaging over translates and summing over tops gives every kept character a positive weight, which yields the positive combination \(G_{\operatorname{cyc}\psi}\) ([[level]], [[core-inequality]]), to which the windowed criterion applies directly ([[windowed-landau-criterion]]). The remaining twisted characters \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) are bounded in absolute value and controlled by the choice of the auxiliary pair \((q,d)\) ([the auxiliary pair of primes](#/book/h-primes)).

## Sources

- paper-adriazola-route §5.1 Corollary 5.2 and its proof, and the remark after it that the final assembly uses a positive combination.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean` (`PoleData`, the pole data of the windowed criterion).
