## Statement

**Group and notation** ([[frame]]). Let \(H\) be a finite abelian group and \(\mathfrak G=(\mathbb Z/2)^2\times H\), with elements \(g=(e_1,e_2,h)\). Put
\[
\Phi=\{g:\ e_1=0\},\qquad f=|\Phi|=2|H|,\qquad p_t(g)=g+(1,1,0)+(0,0,t)\quad(t\in H).
\]
\(\Phi\) is a subgroup of index 2 (in the main-line paper's reading in §9.3, on a host field it corresponds to the development's CM type {{status:unverified}}), and \(p_t\) is a bijection from \(\mathfrak G\setminus\Phi\) onto \(\Phi\) (the [[partner-bijection|partner bijection]]). Write \(\chi_C(g)=(-1)^{e_1}\); it is the unique nontrivial character that is trivial on \(\Phi\).

**Arithmetic data** ([[arithmetic-datum]]). Primes \(q_1,d\); for each prime \(p\), a subgroup \(I_p\le\mathfrak G\) (“inertia”) and an element \(\sigma_p\in\mathfrak G\) (“Frobenius”). The **host facts** \((\mathrm{HF})_S\) ([[host-facts]]) are conditions relative to a finite set of primes \(S\): \(d\) is prime; \(2,q_1\in S\) and \(d\notin S\); \(I_p=0\) for \(p\notin S\cup\{d\}\); \(I_p\subset\Phi\) and \(\sigma_p\in\Phi\) for \(p\in S\); \(I_d=\{0,(1,0,0)\}\).

**Coset means and \(G^\Psi\)** ([[coset-means-g-psi]]). For a character \(\psi\) of \(\mathfrak G\) and a prime power \(p^i\), put \(\psi(p^i)=|I_p|^{-1}\sum_{x\in I_p}\psi(i\sigma_p+x)\) (for general \(n\), multiply over the prime factors; only prime powers are picked out by \(\Lambda(n)\)). Given arbitrary complex numbers \(\ell(\psi)\), put \(G^\Psi(1,y)=G(y)\) (the [[smoothed-chebyshev-functions|smoothed Chebyshev function]]) and, for \(\psi\neq1\),
\[
G^\Psi(\psi,y)=\sum_{n\le y}\Lambda(n)\,\psi(n)\Bigl(\frac yn-1\Bigr)+y\,\ell(\psi).
\]

**The three quantities.** For \(a>0\), \(t\in H\) and \(w:\Phi\to(0,\infty)\), call \(p\) **inert** if \(p\notin S\cup\{d\}\) and \(\sigma_p\notin\Phi\):
\[
\begin{aligned}
\mathrm{ASK}(a,t,w)&=2\sum_{p\ \text{inert}}\log p\sum_{i\ge1,\ i\sigma_p\notin\Phi}\max\Bigl(\frac a{p^i}-w\bigl(p_t(i\sigma_p)\bigr),0\Bigr)+\log d\sum_{i\ge1}\max\Bigl(\frac a{d^i}-w\bigl(p_tg_i\bigr),0\Bigr),\\
\mathrm{MAIN}(a,w)&=a\Bigl(\log a-1-\gamma+\ell(\chi_C)-\frac1f\sum_{\rho\in\Phi}\log w(\rho)\Bigr),\\
\mathrm{De}(a,t,w)&=\frac1f\sum_{g\notin\Phi}\ \sum_{\psi}\overline{\psi(g)}\;w(p_tg)\;G^\Psi\!\Bigl(\psi,\frac a{w(p_tg)}\Bigr),
\end{aligned}
\]
where \(g_i\) is the unique element of the coset \(i\sigma_d+I_d\) not in \(\Phi\), and the inner sum runs over all \(2f\) characters of \(\mathfrak G\). They are the [[local-excess-ask|local excess]] and the [[main-term-fourier-side|main term and the Fourier side]].

**Theorem (the balance identity).** Under \((\mathrm{HF})_S\), for every \(\ell\), \(a>0\), \(t\in H\) and \(w\),
\[
\mathrm{ASK}(a,t,w)-\mathrm{MAIN}(a,w)=\mathrm{De}(a,t,w).
\]

In the archive this is `Deduction.ch_balance`, whose conclusion reads verbatim `(ASK D N a t w : ℂ) - MAIN ell a w = De D ell a t w`, with hypotheses `HostFactsS D S`, \(a>0\), \(w\) positive on \(\Phi\), and a truncation parameter \(N\) with \(a/w(\rho)\le N\) (`ASK` counts only \(p\le N\), \(i\le N\); this condition ensures that every non-zero term is counted); the same proposition is also written as a `Prop` named `AskMainBalance`, with host facts in the form \(S=\{2,q_1\}\) {{status:code-review}}. The proof in the archive is covered by the kernel replay of all modules, which is a third-party report {{status:third-party}}. The main-line paper gives a proof in its text (Proposition 7.3; the case of a single quadratic field is Proposition 5.1) {{status:paper}}.

**Proof.** The argument below follows §7.3 of the main-line paper and the archive's `askExp` {{status:paper}}.

1. *Orthogonality* ([[coset-orthogonality]], [[character-orthogonality]]). Since \(|\mathfrak G|=2f\), for \(g\in\mathfrak G\) and a prime power \(p^i\),
\[
\frac1f\sum_\psi\overline{\psi(g)}\,\psi(p^i)=\frac1{f|I_p|}\sum_{x\in I_p}\sum_\psi\psi(i\sigma_p+x-g)=\frac{2}{|I_p|}\,\mathbf 1\bigl[g\in i\sigma_p+I_p\bigr].
\]
2. *Which prime powers remain.* Only \(g\notin\Phi\) matter. For \(p\notin S\cup\{d\}\): \(I_p=0\), the weight 2 sits at \(g=i\sigma_p\), and since \(\Phi\) has index 2, \(i\sigma_p\notin\Phi\) if and only if \(\sigma_p\notin\Phi\) and \(i\) is odd. For \(p\in S\): the coset \(i\sigma_p+I_p\subset\Phi\), no contribution. For \(p=d\): the coset has two elements, exactly one of which, \(g_i\), is not in \(\Phi\), with weight \(2/2=1\). Hence
\[
\mathrm{ASK}=\frac1f\sum_{g\notin\Phi}\sum_\psi\overline{\psi(g)}\sum_{n\ge1}\Lambda(n)\,\psi(n)\max\Bigl(\frac an-w_g,0\Bigr),\qquad w_g=w(p_tg).
\]
3. *Passing to \(G^\Psi\).* Write \(y_g=a/w_g\). For \(\psi\neq1\) the inner sum equals \(w_gG^\Psi(\psi,y_g)-a\,\ell(\psi)\); for \(\psi=1\), by the definition of \(G\), it equals \(w_gG(y_g)+a\log a-a\log w_g-(1+\gamma)a\).
4. *Summing over \(g\).* The first parts add up to \(\mathrm{De}\). The rest of the trivial character: \(\mathfrak G\setminus\Phi\) has \(f\) elements and \(p_t\) maps it bijectively onto \(\Phi\), giving \(a\log a-(1+\gamma)a-\tfrac af\sum_{\rho\in\Phi}\log w(\rho)\). The rest of the nontrivial characters is \(-\tfrac af\sum_{\psi\neq1}\ell(\psi)\sum_{g\notin\Phi}\overline{\psi(g)}\); \(\mathfrak G\setminus\Phi\) is a coset of \(\Phi\), and the **colour sum** \(\sum_{g\notin\Phi}\overline{\psi(g)}\) is \(f\) for \(\psi=1\), \(-f\) for \(\psi=\chi_C\) and 0 otherwise, so this part equals \(a\,\ell(\chi_C)\). Adding the three parts, \(\mathrm{ASK}=\mathrm{De}+\mathrm{MAIN}\). ∎

## Intuition

This is a Fourier expansion on the finite abelian group \(\mathfrak G\) and has nothing to do with analysis. \(\mathrm{ASK}\) counts, with the “ramp” weight \(\max(a/n-w,0)\), the prime powers whose Frobenius lies outside \(\Phi\); expanding the indicator \(\mathbf 1[g\notin\Phi]\) in characters, each character \(\psi\) takes a share of “twisted prime sum”, which is exactly the prime part of \(G^\Psi(\psi,\cdot)\). The trivial character gives the main term \(a\log a\), and the colour sum filters the linear terms \(y\,\ell(\psi)\) of the nontrivial characters down to \(\chi_C\) alone. What remains, \(\mathrm{De}\), is a signed combination of these twisted \(G\)'s evaluated at the nodes \(a/w(\rho)\) of the ramp.

The identity holds for arbitrary \(\ell(\psi)\); values of L-functions at \(s=1\) do not appear at all. Only when \(\ell\) is chosen [[compatibility-of-ell|compatibly]] with the host, \(\ell(\psi)=\tfrac{L'}{L}(1,\chi)\), is \(G^\Psi(\psi,\cdot)\) the \(G_\chi\) of the induced primitive character \(\chi\) (the [[fourier-dictionary|Fourier dictionary]]), and only then does the identity touch the zeros of Dirichlet L-functions; that connection is made by the [[windowed-landau-criterion|windowed Landau criterion]], not by the identity.

## Examples

**The smallest group.** Take \(H\) trivial, \(\mathfrak G=(\mathbb Z/2)^2\), \(\Phi=\{(0,0),(0,1)\}\), \(f=2\), and the partner map \(p(e_1,e_2)=(e_1+1,e_2+1)\): \((1,0)\mapsto(0,1)\), \((1,1)\mapsto(0,0)\). The four characters are \(\psi_{\alpha\beta}(e_1,e_2)=(-1)^{\alpha e_1+\beta e_2}\), with \(\chi_C=\psi_{10}\). The colour sum \(\sum_{g\notin\Phi}\psi(g)=\psi(1,0)+\psi(1,1)\):

| \(\psi\) | \(\psi_{00}=1\) | \(\psi_{01}\) | \(\psi_{10}=\chi_C\) | \(\psi_{11}\) |
|---|---|---|---|---|
| \(\psi(1,0)+\psi(1,1)\) | \(2=f\) | \(1-1=0\) | \(-2=-f\) | \(-1+1=0\) |

Weights from orthogonality: if \(\sigma_p=(1,0)\), then \(p^1,p^3,p^5,\dots\) land at \(g=(1,0)\notin\Phi\) with weight 2, while \(2\sigma_p=0\in\Phi\), so even powers do not count; if \(\sigma_p\in\Phi\), no power counts.

**A realisation by a quadratic character.** Let \(d=7\); for \(p\neq7\) take \(\sigma_p=(e_1,0)\) with \((-1)^{e_1}=(p/7)\); take \(S=\{2,11\}\), \(q_1=11\) (\((2/7)=(11/7)=1\), so \(\sigma_2,\sigma_{11}\in\Phi\)), \(I_p=0\) (\(p\neq7\)) and \(I_7=\{0,(1,0)\}\). The host facts hold. Then \(\chi_C(n)=(n/7)\) for every \(n\): for \(p\nmid7\) it is \((p^i/7)\), and for \(p=7\) it is the mean 0 of \(\pm1\) over the coset. So with \(\ell(\chi_C)=\tfrac{L'}{L}(1,(\tfrac\cdot7))\), \(G^\Psi(\chi_C,\cdot)\) is exactly the \(G_\chi\) of the quadratic character modulo 7: the Fourier dictionary in its smallest case.

Take the constant \(w\equiv1\) and \(a=10\). Since \(w\) is constant, \(\mathrm{De}=\tfrac12\bigl(2G(10)-2G^\Psi(\chi_C,10)\bigr)=G(10)-G_\chi(10)\); \(\psi_{01},\psi_{11}\) drop out because their colour sums vanish, and the identity takes the shape of Proposition 5.1 of the main-line paper:
\[
\mathrm{ASK}=\sum_{n\le10}\Lambda(n)\bigl(1-\chi(n)\bigr)\Bigl(\frac{10}n-1\Bigr),\qquad \chi=(\tfrac\cdot7),
\]
with \(\ell\) cancelling on both sides. Term by term: \(n=2,4,8\) (\((2/7)=1\), in \(S\)) and \(n=9\) (\(3^2\), an even power) have weight 0; \(n=3,5\) are inert, weight 2; \(n=7\) is ramified, weight 1. Hence
\[
\mathrm{ASK}=2\log3\cdot\tfrac73+2\log5\cdot1+\log7\cdot\tfrac37\approx5.127+3.219+0.834=9.180 .
\]
The “identity” is here just this table of weights: which prime powers carry weight 2, 1 or 0 is decided entirely by whether the Frobenius lies in \(\Phi\). If \(w\) is not constant (in the development thick and thin nodes take different values), the terms of \(\psi_{01},\psi_{11}\) no longer drop out, and they have to be removed later by averaging over translations ([[thick-part-averaging]]).

## Role in this problem

**Place.** This is the entry of the third step (the arithmetic engine); it connects the upper bound produced by the chain to the character averaging:

1. The chain and its bookkeeping in the fourth step (Proposition 4.1 of the main-line paper and the first statement `ch_top` of its §7.4) give, after summing over \(t\in T\) and the lift index \(j\), an upper bound \(\sum_t\sum_j\operatorname{Re}\mathrm{De}(a_t,t,w_{u_0,j})\le x^{C\varepsilon}\mathcal B\); the balance identity is exactly what rewrites “\(\mathrm{ASK}\) is at most \(\mathrm{MAIN}\) plus an error” as such an upper bound for \(\mathrm{De}\) {{status:unverified}}.
2. The core inequality ([[core-inequality]], the archive's `ch_core`; Theorem 7.2 of the main-line paper gives a proof with explicit constants) averages over \(u_0\in A_0\), which removes all characters outside \(\Psi_0\), and sums over \(t\in T\), which gives every character of the kept set \(K\) a positive weight, to obtain \(\sum_{\psi\in K}c_\psi\operatorname{Re}G_\psi(x)\le x^{1/2+(C+3)\varepsilon}+\sum_{\psi\in\Psi_0\setminus K}|G_\psi(x)|\) {{status:paper}}.
3. The left side is the level function \(G_\Xi(x)\), and the extra bounded characters on the right are controlled by the auxiliary pairs of primes; this is the [[window-inequality|window inequality]], which the windowed Landau criterion turns into zero-freeness.

**Where the strength lies.** The identity is exact and elementary; it neither loses nor adds anything, and all the weight is in the upper bound for \(\mathrm{ASK}\). To gauge it in the quadratic case: with nodes \(w\approx b\) and weights \(a\approx xb\), \(\mathrm{ASK}\approx w\sum_{n\le x}\Lambda(n)(1-\chi(n))(x/n-1)\approx a\log x\), of the same order as \(\mathrm{MAIN}\); but the windowed criterion needs \(G(x)-G_\chi(x)\le x^{1/2+\varepsilon}\), that is \(\mathrm{ASK}-\mathrm{MAIN}\le w\,x^{1/2+\varepsilon}=a\,x^{-1/2+\varepsilon}\). So the chain must save a factor \(x^{-1/2}\) on the excess of the inert primes relative to its own size, a square-root saving ([[engine-square-root-saving]]) {{status:paper}}. What supplies this saving is the divisibility inequality and the loss bounds (load-bearing point (B), [[load-bearing-b-divisibility]]), not the balance identity. The code-map guide lists `ch_balance` and `core_gm` among the statements of the chain “for which we know of no reference”; this records the literature, not a doubt about correctness.

## Common pitfalls

- **The name suggests analysis it does not contain.** “Balance”, and the “explicit-formula-type” label of earlier accounts, suggest analytic content: zeros, contour integrals, special values of L-functions. The identity contains none of these, and it holds for every \(\ell\) ([[explicit-formula-naming]]) {{status:code-review}}. The genuine explicit formula is in the Mellin transform of the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]], and it is used by the windowed criterion.
- **Treating \(\mathrm{ASK}\) as an error term.** \(\mathrm{ASK}\) is a positive sum over inert prime powers, of size about \(a\log x\); \(\mathrm{ASK}-\mathrm{MAIN}\) can have either sign. The identity by itself gives no inequality.
- **Dropping the conjugation.** \(\mathrm{De}\) contains \(\overline{\psi(g)}\) (written `starRingEnd ℂ (ψ g)` in the archive) {{status:code-review}}. Since \(\ell\) is arbitrary, \(G^\Psi(\bar\psi,\cdot)\) and \(G^\Psi(\psi,\cdot)\) differ in general, so the bar cannot be dropped; some transcriptions lose it.
- **“Inert” is a group-theoretic condition.** The archive's `IsInert` only asks \(\sigma_p\notin\Phi\); the restriction to odd powers is a consequence of \(\Phi\) having index 2, not part of the definition {{status:code-review}}. On actual host fields it corresponds to \(p\) being inert in \(\mathbb Q(\sqrt{-d})\); this is the main-line paper's reading of the host data in §5.1 and §9.3 {{status:unverified}}.
- **Thinking that the identity explains what the chain counts.** Whether the sum over primes \(S\) bounded by the chain in the archive is the \(\mathrm{ASK}\) here is a conclusion of the reconstruction in §5.1 and §4.1 of the main-line paper {{status:unverified}}; the identity only relates \(\mathrm{ASK}\) to \(G\).

## Sources

- Main-line paper (paper-adriazola-route) §5.1 Proposition 5.1 (the case of a single quadratic field, with the numerical check at \(a=54321\), \(w=3.7\) and the figure for \(d=7\)), §7.2 Theorem 7.2 (from the excess to a bound at a point, i.e. `ch_core`), §7.3 Proposition 7.3 (the excess identity, i.e. `AskMainBalance`, and its proof), §7.4 (the assembly: `ch_top`, `ch_core`, `sigA_le`), §4.1 Proposition 4.1 (bookkeeping), §9.3 (the coding of the host data).
- Code-map guide (paper-jaswal-zenodo) §3.6 Proposition 3.3 with a sketch of proof (`Deduction.ch_balance`, `HostFactsS`, `primVal`, `GPsi`), Table 1 (`ch_balance`, `core_gm` listed as statements with no known reference).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean` (`Deduction.ch_balance`, and lemmas such as `CharacterBalance.askExp`); `src/Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`ArithData`, `HostFacts`, `cosetMean`, `primVal`, `GPsi`, `IsInert`, `askP`, `askD`, `ASK`, `MAIN`, `De`, `AskMainBalance`, `ColourSum`, `PartnerBij`); `src/Formalism/ThickAverageLoss/PartnersToFactorsAt.lean` (`E0`, `InPhi`, `cconj`, `topPl`, `PhiSet`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`HostFactsS`); `src/Formalism/StatementOC.lean` (`Formalism.Gz`).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/Algebra/Group/AddChar.lean` (`AddChar.sum_eq_ite`), `Mathlib/Analysis/Fourier/FiniteAbelian/PontryaginDuality.lean` (`AddChar.sum_apply_eq_ite`).
- Numerics: this site's check script `projects/11-22-riemann-claude-audit/playground/sample-pages/numerics.py` (the termwise sum for \(d=7\), \(a=10\) and the colour sums).
