## Statement

Theorem (criterion without windows). Let \(\Lambda\) be a [[level]] and \(0<\theta<1\). If there is \(x_0\) with \(G_\Lambda(x)\le x^\theta\) for all \(x\ge x_0\), then every character \(\xi\) of \(\Lambda\) satisfies \(L(s,\xi)\neq0\) for all \(\operatorname{Re}s>\theta\) (with \(s\neq1\) for the trivial character).

This is a special case of [[windowed-landau-criterion|the windowed Landau criterion]]: the set \(\{x:G_\Lambda(x)\le x^\theta\}\) contains \([x_0,\infty)\) and therefore has [[windows-of-exponent|windows]] of every exponent. It plays no role in the route, because the route's upper bound holds only on windows. The classical proof below shows why the windowed case needs a different argument.

## Proof

Lemma 1 (Landau's lemma for entire functions). Let \(P\) be entire and non-zero on \(\operatorname{Re}s\ge1\); let \(a,b\in\mathbb C\) with \(P'(1)=(a+b)P(1)\); let \(H\colon[1,\infty)\to[0,\infty)\) be measurable with \(\int_1^\infty H(x)x^{-\sigma-1}\,dx<\infty\) for \(\sigma>1\); let \(0<\theta<1\) and \(C\) a constant; and suppose that for \(\operatorname{Re}s>1\)
\[
\int_1^\infty H(x)x^{-s-1}\,dx=\Phi(s):=\frac{\frac{P'}P(s)-(a+bs)}{s(s-1)}+\frac C{s-\theta}.
\]
Then \(P\) is non-zero on \(\operatorname{Re}s>\theta\).

Proof. \(\Phi\) is holomorphic at \(s=1\) because the numerator vanishes there; in \(\operatorname{Re}s>\theta\) the poles of \(\Phi\) are only at the zeros of \(P\), and at a zero \(\rho\) of order \(m\) the residue is \(m/(\rho(\rho-1))\neq0\). By [[landau-nonnegative-coefficients]], since \(H\ge0\): if \(\Phi\) is holomorphic on a neighbourhood of a real half-line \((\alpha,\infty)\), the integral converges on \(\operatorname{Re}s>\alpha\) and equals \(\Phi\). First, \(P\) has no real zeros in \((\theta,1)\). Otherwise let \(\beta\) be the largest of them (zeros are isolated, and \([\beta,1]\) contains finitely many). \(\Phi\) is holomorphic on a neighbourhood of \((\beta,\infty)\), so for real \(\sigma>\beta\), \(\Phi(\sigma)=\int_1^\infty H(x)x^{-\sigma-1}\,dx\ge0\). But \(\beta(\beta-1)<0\), the residue of \(\Phi\) at \(\beta\) is negative, and \(\Phi(\sigma)\to-\infty\) as \(\sigma\downarrow\beta\), a contradiction. Hence \(\Phi\) is holomorphic on a neighbourhood of \((\theta,\infty)\), the integral converges on \(\operatorname{Re}s>\theta\), \(\Phi\) is holomorphic there, and \(P\) has no zeros there.

Lemma 2 (multisets closed under inversion). Let \(S\) be a finite multiset of non-trivial primitive characters in which \(\xi\) and \(\bar\xi\) occur equally often; let \(R\ge1\) be an integer; and suppose \(RG(x)+\sum_{\xi\in S}G_\xi(x)\le C_0x^\theta\) for \(x\ge x_0\). Then \(\zeta\) and every \(L(s,\xi)\) (\(\xi\in S\)) are non-zero on \(\operatorname{Re}s>\theta\) (with \(s\neq1\) for \(\zeta\)).

Proof. Put \(P(s)=\bigl((s-1)\zeta(s)\bigr)^R\prod_{\xi\in S}L(s,\xi)\), an entire function that is non-zero on \(\operatorname{Re}s\ge1\). Since \(S\) is closed under inversion, \(\sum_{\xi\in S}G_\xi=\sum_{\xi\in S}\widehat G_\xi\) (the imaginary parts cancel in pairs). A direct computation with [[mellin-transform-chebyshev]] shows that the Mellin transform of \(RG+\sum_{\xi\in S}\widehat G_\xi\) is \(-\bigl(\frac{P'}P(s)-(a+bs)\bigr)/(s(s-1))\) with \(a=-R\) and \(b=R(1+\gamma)+\sum_{\xi\in S}\frac{L'}L(1,\xi)\), and \(\frac{P'}P(1)=R\gamma+\sum_\xi\frac{L'}L(1,\xi)=a+b\). Each \(G_\xi\) is bounded on \([1,x_0]\), so \(C_0\) can be increased until \(H(x)=C_0x^\theta-RG(x)-\sum_\xi G_\xi(x)\) is non-negative on all of \([1,\infty)\); its transform is \(\Phi\) with \(C=C_0\). Lemma 1 gives the conclusion.

Proof of the theorem. Multiply \(G_\Lambda\le x^\theta\) by \(3o+1\): \((3o+1)G_\Lambda=(3o+1)G+\sum_{\xi\in K\setminus\{1\}}k(\xi)G_\xi\), with \(k(\xi)=1\) for ordinary characters and \(k(\xi)=3o+1\) for the special one. Let each \(\xi\) occur \(k(\xi)\) times in a multiset; \(K\) is closed under inversion and the special character is real, so this multiset is closed under inversion. Lemma 2 with \(R=3o+1\) and \(C_0=3o+1\) finishes the proof.

The argument breaks down on windows because Landau's theorem needs \(H\ge0\) on the whole tail \([x_0,\infty)\): the proof uses monotone convergence for the integral over the whole half-line. With a bound only on windows, \(H\) can be negative between windows, and the abscissa of convergence of the integral is no longer under control.

## Examples

Take the cyclotomic level of the character \(\psi\) of order four modulo \(5\): \(K=\{1,\psi,\psi^2,\psi^3\}\), \(o=4\), no special character. Multiplying by \(13\) gives \(13G_\Lambda=13G+G_\psi+G_{\psi^2}+G_{\psi^3}\), that is, \(R=13\) and \(S=\{\psi,\psi^2,\psi^3\}\); \(\psi^3=\bar\psi\) and \(\psi^2\) is real, so \(S\) is closed under inversion. The entire function of the lemma is \(P(s)=((s-1)\zeta(s))^{13}L(s,\psi)L(s,\psi^2)L(s,\bar\psi)\). If the level has a special odd real character, for instance \(K=\{1,\chi_{-4}\}\) with \(\chi_{-4}\) special and \(o=2\), then \(7G_\Lambda=7G+7G_{\chi_{-4}}\), and the multiset is \(\chi_{-4}\) repeated \(7\) times.

## Role in this problem

The criterion without windows is not on the main path. The classical one-sided criterion was well known long before [the proof route](#/book/part-statement); what the route needs is [[windowed-landau-criterion|the windowed Landau criterion]], because its upper bound holds only on windows. The criterion without windows follows directly from the windowed one, so its separate proof contributes nothing to the route; its interest is the contrast: its proof uses the monotonicity of the integral, whereas the windowed case uses a single high Taylor coefficient instead ([[windowed-landau-pole-data]]).

## Sources

- Landau 1905; Montgomery–Vaughan 2007: the Mellin integral of a non-negative function has a singularity at the real point of its abscissa of convergence.
- paper-rubinstein-zeta §I.1 (the one-sided criterion for all large \(x\), proved by Landau's theorem).
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Landau.lean` (`landau_entire`, `landau_family`, `zero_free_of_Chebyshev_growth`); `ExplicitFormulaErrorOfHostConditions.lean` (`Level.ChebyshevGrowthImpliesZeroFree`); the archive proves it separately by this classical argument; its only citation is in `TopWin.lean` (`level_of_tiedAll`, `zeroFreeOn_of_tiedAll`, a variant that requires the data families to exist at all large scales), and that variant is not used; the final assembly uses `zeroFreeOn_of_tiedWin_cyc` from the same file.
