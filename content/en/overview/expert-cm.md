For readers in complex multiplication, elliptic curves and formal groups. This block computes the divisibility of derivatives of theta functions of CM elliptic curves at the non-split primes (that is, the inert primes and \(d\)): on one curve it is given by the height of the formal group, in many variables and at many places by a count, and the result, summed with weight \(\log p\), is exactly the prime sum; moreover this divisibility can be attained at all primes at once. Apart from the classical parts, the book has so far read only the statements of this block.

## What this block proves

For notation see [the introduction](#/expert-intro). For a prime \(p\) let \(q_p=p^2\) if \(p\) is inert and \(q_p=p\) otherwise; \(\pi_p=\sqrt{-d}\) if \(p=d\) and \(\pi_p=p\) otherwise; \(v\) is the valuation of \(\mathbb C_p\) with \(v(p)=1\). Put
\[
\rho_p=\frac{v(\pi_p)}{q_p-1},\qquad\gamma_p=\frac1{p-1}-\rho_p=v(\pi_p)\sum_{e\in I_p}p^{-e},
\]
where \(I_p\) is the set of positive odd integers if \(p\) is inert, all positive integers if \(p=d\), and empty if \(p\) splits. So \(\gamma_p\) is \(0\), \(p/(p^2-1)\), \(1/(2p-2)\) for \(p\) split, inert, ramified: it is the net exponent of divisibility at \(p\) per order of derivative.

*One curve.* A **CM lattice** is a lattice \(\Lambda\subset\mathbb C\) stable under multiplication by \(\mathcal O_K\), with a suitable point \(t\) of order two; its theta function \(\theta\) is the twisted translate of the sigma function by \(t\), normalised by \(\theta(0)=1\), and \(g=-\log\theta\). Write \(\mathcal R\) for the ring of integral power series in the parameter \(y\) of the curve.

**Theorem 1 (the Frobenius congruence).** Let \(p\) be non-split, \(\pi=\pi_p\), \(q=q_p\). There are \(H,H'\in\mathcal R\) with \(\theta(\pi z)=\theta(z)^q(1+\pi H)\) and \(q\,g(z)-g(\pi z)=\pi H'\) ([[frobenius-congruence-theta]]) {{status:statement}}.

**Theorem 2 (the exponent on one curve).** Let \(p\) be non-split. There are \(\varpi\in\mathbb C_p\) with \(|\varpi|=p^{-\rho_p}\), integral series \(W\) and \(\Xi\) with \(\Xi(0)=0\), and \(\lambda_{ej}\in\mathcal O\), such that
\[
\theta(\varpi z)=W\exp\Bigl(\frac{\varpi^{p+1}}p\,\Xi\Bigr),\qquad \Xi\equiv\sum_{e\in I_p^\circ}\sum_{j\ge0}\lambda_{ej}\,z^{(p^e+1)p^j}\pmod{\pi_p};
\]
if \(p\) is inert, the \(\lambda_{e0}\) with \(e\) odd are units ([[exponent-on-one-curve]]) {{status:statement}}. Here \(I_p^\circ\) also contains \(e=0\) when \(p=d\).

*Many variables.* The series of the proof are defined at all infinite places \(\tau\in\Phi\) of \(E\), with a matrix variable \(z_\tau\) at each place. The **coupling** pairs the place \(\tau\) with the place \(-p^e\tau\): \(\Gamma_e=\sum_{\tau,i}z_{\tau,i}^{\,p^e}z_{-p^e\tau,i}\); a series \(F\) has the **normal form** if \(F(\varpi z)=W\exp\bigl(\tfrac{\varpi^{p+1}}p\sum_{e,j}\lambda_{ej}\Gamma_e^{\,p^j}\bigr)\) with \(W\) integral ([[couplings-normal-form]]). Taking, along a diagram, a product \(P\) of minors at every place, \(P(\partial)F(0)\) is called a **jet** of \(F\) ([[jets]]).

**Theorem 3 (the count).** Let \(p\) be non-split and \(F\) have the normal form. Then for every product of minors \(P\),
\[
v\bigl(P(\partial)F(0)\bigr)\ge D_p(\kappa)-fN^3\bigl(1+\log_p\max(B,1)\bigr),
\]
where \(B\) is the degree of \(P\), \(N\) the number of rows, and the **predicted divisibility** \(D_p(\kappa)\) is \(v(\pi_p)\) times the sum over the places \(\tau\) and \(e\in I_p\) of the ramps \(\bigl(a_\tau/p^e-a_{\tau'}-a'_{\tau'}\bigr)_++\bigl(l_\tau/p^e-l_{\tau'}\bigr)_+-a'_\tau/p^e\) (\(\tau'=-p^e\tau\); \(a,a',l\) count the columns and boxes of the diagram at each place), with one more correction term when \(p=d\) ([[derivative-count]]) {{status:statement}}.

For the data, the orders at the places are given by the weight \(\kappa\), and the predicted divisibility is the **local prime sum** \(s_p(y,\tau)=v(\pi_p)\sum_{e\in I_p}\bigl(y/p^e-\kappa(-p^e\tau)\bigr)_+\), while \(2\sum_p\log p\;s_p(y,\tau)\) is exactly the prime sum \(s_{\mathrm{fin}}(y,\tau)\) (cut at \(p^e\le a\)). This step is elementary: \(\Lambda(p^e)(1-\chi_d(p^e))=2\log p\cdot v(\pi_p)\,[e\in I_p]\).

**Theorem 4 (divisibility of standard data).** The jets of standard data (a class of theta data built from the integral vacuum) satisfy the same lower bound; with marked places and charges \(w\), the valuation of a jet plus \(|w|\) is at least \(D_p(\kappa^\circ)+\gamma_p(B-B^\circ)\) less the same error, \(\kappa^\circ\) being the diagram without its columns of height one at the marked places ([[standard-data]], [[integral-vacuum]]) {{status:statement}}.

**Theorem 5 (the divisibility is attained).** Let \(\kappa(\tau)\le l_\tau\le\kappa(\tau)+x^{42}\). There is \(t\in\mathbb C^\times\) with \(|\sigma(t)|\le\exp(fmb/k)\) for every automorphism \(\sigma\) of \(\mathbb C\) such that for every prime \(p\) and every \(p\)-adic place, for some class modulo \(\pi_M\), some coefficient of the vacuum of total order \(l\), multiplied by \(\prod_\tau l_\tau!\) and the twelfth power of the vacuum constant and divided by \(t\), has valuation at most \(S_p=\sum_\sigma s_p(\kappa(\sigma),\sigma)\) ([[bound-attained]]) {{status:statement}}.

So the local prime sum is a lower bound for the divisibility (Theorems 3 and 4) and, at all primes at once, also an upper bound (Theorem 5), up to a common factor of height at most \(fmb/k\).

## Interface with the other blocks

From the block on [analytic number theory](#/expert-analytic) it takes the definition of the prime sum \(s_{\mathrm{fin}}\), the field \(E=K(\zeta_{q_1})\) and its places, the weight \(\kappa\) and the pairing rule \(\tau\mapsto-p^e\tau\). From the background library it takes classical facts on CM curves (see the next section).

It gives Theorem A, in the block on [unitary groups and the theta correspondence](#/expert-unitary-theta): the values of the composite lift are combinations of jets of standard data, so Theorems 3 and 4 give the divisibility of the composite lift at each prime (the gains \(g_p\), computed from the local prime sums). It gives Theorem C: Theorem 5 says that the divisibility is no larger, which is used for the “test forms” that bound the cost of one lift ([[twisted-value-heights]]). It also gives the period on the side of the size: \(\Omega=\exp\bigl(\gamma-\operatorname{Re}\tfrac{L'}L(1,\chi_d)\bigr)\,2\pi/\mathrm{rd}_E\), whose constant cancels between the size and the expected prime sum ([[cm-mean-period]]).

## Standard results used

- Supersingular reduction of CM curves at inert primes and formal groups of height \(2\); the induction from a functional equation of Lubin–Tate type ([[complex-multiplication]], [[formal-groups-height]]) {{status:classical}}.
- Classical facts on CM curves, for a lattice adapted to \(d\): the Weierstrass equation \(y^2+a_1xy=x^3+x\), integrality of the group law and of isogenies in the parameter \(y\), the formal parameter ([[cm-formal-group-integral]]) {{status:classical}}.
- The main theorem of complex multiplication, without the reciprocity law: only that the conjugate lattice is \(\Omega\mathfrak c^2/N(\mathfrak c)\) and that one finite adele describes the Galois action on torsion translates of theta; the adele is not identified with the Artin map, and is not shown to be a unit ([[lit-main-theorem-cm-j]]) {{status:classical}}.
- The formula of Lerch and of Chowla and Selberg, in the form: prime discriminant with \(2\) split, the geometric mean over ideal classes expressed through \(\tfrac{L'}L(1,\chi)\) only, without Gamma values ([[chowla-selberg-formula]], [[kronecker-limit-formula]]) {{status:classical}}.
- The class number of an imaginary quadratic field of prime discriminant is odd; Weber invariants are integral for \(d\equiv7\pmod8\); integrality of Siegel functions at torsion points; addition and duplication formulas of sigma and theta functions ([[sigma-theta-functions]]) {{status:classical}}.
- The limit of divisibility on one curve: for every \(n\) there is \(G\in\mathcal R\) with \(v\bigl(G^{(n)}(0)\bigr)\le\gamma_pn\) {{status:classical}}.

## Where it looks new

Divisibility on a single curve has precedents: the file heads list work on divisibilities and Cartier duality, on Bernoulli–Hurwitz numbers in the supersingular case, and on the radius of convergence of the \(p\)-adic sigma function (see the sources). What is new is the part in many variables: the couplings \(\Gamma_e\) pair different places, jets are taken along products of minors rather than single variables, the predicted divisibility summed over the places becomes exactly ramps cut at the weights \(\kappa\), and the lower bound is attained at all primes at once with a common factor of controlled height.

## Where to start reading

The background is in [Elliptic curves, complex multiplication and theta functions](#/book/i-bg-cm) (chapter 27); then, in order, [The field E at a prime](#/book/d-field) (chapter 28), [The theta function of a CM curve at a non-split prime](#/book/d-curve) (chapter 29), [Couplings, the normal form and the count](#/book/d-count) (chapter 30), [The integral vacuum and standard data](#/book/d-vacuum) (chapter 31) and [The divisibility is attained](#/book/d-sharp) (chapter 32). The model in one variable is the lemniscate sine ([[gram-determinant-squeeze]], Proposition 6 and Theorem 7); [the computations](#/computations?at=formal-group-valuation) check the bound for height \(2\) on two CM curves.

## Steps with no readable proof yet

The workbook records the steps of this block without proof: the Frobenius congruence and the exponent on one curve (Theorems 1 and 2), the theta-product factorisation of standard data and the integrality of jets, the count with charges (Theorems 3 and 4) with three facts of its general step, and the attainment of the divisibility (Theorem 5) with the bounds on “six” and “twelve” copies in it. Part II of the main-line text proves each of them, and the background results it uses are classical facts about CM curves. In the proof of the count, the step modulo \(p\) takes only two lines; it follows from two propositions proved before it (the rules for normal forms and the new directions). So this block has no item on the [reading list](#/expert-questions). The book has read the proof of the count in the main-line text closely against the code ([[mainline-text]]), but not the other proofs; the corresponding pages of the book have so far read only the statements.

The exponent \(\lfloor ap/(p^2-1)\rfloor\) for the derivatives of the lemniscate sine ([[gram-determinant-squeeze]], Theorem 7) serves only as an example and is not in the chain of the proof; the book has not checked a proof of it.

## Sources

- Lean, commit `72fead10`: `New.CMLattice.exists_rescale_theta_eq_pow_mul_one_add_smul` (Theorem 1), `New.CMLattice.exists_exponent_tsum` (Theorem 2), `New.HasNormalForm`, `New.coupling`, `New.Parameters.norm_jet_minorProd_le_of_hasNormalForm` (Theorem 3), `New.Parameters.norm_jet_minorProd_jetSeries_le` (Theorem 4), `New.Data.exists_rpow_neg_localPrimeSumTotal_le_norm_coeff` (Theorem 5), `New.Data.localPrimeSum`, `New.gammaPrime`, `New.CMLattice.katz_divisibility_limit`.
- Notes on the literature in the file heads: `New/Derivatives/Divisibility/Count.lean` (Katz 1981; Chellali 1990; Fujiwara 1988; Bannai–Kobayashi–Yasuda 2017), `New/Derivatives/Sharpness/BoundAttained.lean` (Bannai–Kobayashi 2006, 2016; Schneider–Teitelbaum 2001), `Lib/CM/ChowlaSelberg.lean` (Chowla–Selberg 1967; Gross; Shimura 1971; Milne 2020).
- Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), Part II, §§10–14: §11.1 (the definitions of \(q_p,\pi_p,\rho_p,\gamma_p\)), Theorem 11.4 (p. 47), Theorem 11.8 (p. 50), Theorem 12.12 (p. 57), Theorem 13.21 (p. 68), Theorem 14.11 (p. 77); the CM part of Appendix B (Theorems B.21, B.22, p. 466).
- The limit of divisibility on one curve is due to Katz (main-line text §14.1).
- The list of statements recorded without proof: Nelson, *GRH via exercises* ([paper-nelson-workbook](#/paper/paper-nelson-workbook)), overview, section “What is taken on trust”, Part VIII.
