## Statement

Let \(E\) be a CM field with maximal totally real subfield \(E^+\), complex conjugation \(c\), and \(\eta\) the quadratic character of \(E/E^+\). Let \(\pi\) be a cuspidal automorphic representation of \(\mathrm{GL}_n(\mathbb A_E)\). \(\pi\) is **regular algebraic** if \(\pi_\infty\) has the infinitesimal character of the dual of an irreducible algebraic representation of \((\operatorname{Res}_{E/\mathbb Q}\mathrm{GL}_n)(\mathbb C)\) ([[regular-algebraic-representations]]), given by a weight \(a=(a_{\tau,1}\ge\dots\ge a_{\tau,n})_{\tau\colon E\to\mathbb C}\). \(\pi\) is **polarised** if there is a continuous character \(\chi\colon\mathbb A_{E^+}^\times/(E^+)^\times\to\mathbb C^\times\), with \(\chi_v(-1)=(-1)^n\) at every real place \(v\), such that
\[
\pi^c\cong\pi^\vee\otimes(\chi\circ N_{E/E^+}\circ\det)
\]
([[regular-algebraic-representations]]). Fix a prime \(\ell\) and an isomorphism \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\); \(\varepsilon_\ell\) is the \(\ell\)-adic cyclotomic character.

Theorem (Galois representations of polarised regular algebraic cuspidal representations). Under these hypotheses there is a continuous semisimple representation \(r=r_{\ell,\iota}(\pi)\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) such that:

(a) polarisation: \(r^c\cong r^\vee\otimes\varepsilon_\ell^{1-n}\,r_{\ell,\iota}(\chi)|_{G_E}\);

(b) at every finite place \(w\nmid\ell\): \(\iota\,\mathrm{WD}(r|_{G_{E_w}})^{F\text{-ss}}\cong\operatorname{rec}_{E_w}\bigl(\pi_w\otimes|\det|^{(1-n)/2}\bigr)\), monodromy included ([[weil-deligne-representations]], [[local-langlands-gln]]);

(c) at every place \(w\mid\ell\): \(r|_{G_{E_w}}\) is potentially semistable, with Hodge–Tate weights \(\{a_{\iota\tau,j}+n-j:1\le j\le n\}\) for each embedding \(\tau\colon E\to\bar{\mathbb Q}_\ell\) (the cyclotomic character having weight \(-1\)); it is crystalline when \(\pi_w\) is unramified; and the Frobenius semisimplification of the Weil–Deligne representation given by \(D_{\mathrm{pst}}\) is isomorphic to \(\operatorname{rec}_{E_w}(\pi_w\otimes|\det|^{(1-n)/2})\) ([[de-rham-crystalline-semistable]]);

(d) purity: \(\pi_w\) is tempered at every finite place \(w\).

The theorem was completed in several steps: existence first when some local component is square integrable, then in general (for a while with a mild regularity hypothesis in even rank, later removed); (b) first in the presence of a square-integrable place, then in general, monodromy included; (c) first put in this form when \(\pi_w\) has Iwahori-fixed vectors, then proved in general; and (d) has also been proved. The sources list the steps.

### The case of modular forms

For \(n=2\) over \(\mathbb Q\) this is the theorem of Eichler–Shimura and Deligne: a newform \(f=\sum a_nq^n\) of weight \(k\ge2\), level \(N\) and character \(\psi\) ([[hilbert-modular-forms]]) has a two-dimensional representation \(\rho_f\colon G_{\mathbb Q}\to\mathrm{GL}_2(\bar{\mathbb Q}_\ell)\), unramified outside \(N\ell\), whose characteristic polynomial at the arithmetic Frobenius \(\operatorname{Frob}_p\) is \(X^2-a_pX+\psi(p)p^{k-1}\) (the convention of [[l-adic-galois-representations]]: \(\chi_\ell(\operatorname{Frob}_p)=p\)). For \(k=2\), \(\rho_f\) occurs in the Tate module of the Jacobian of a modular curve; for \(k>2\), in the cohomology of a Kuga–Sato variety ([[kuga-sato-varieties]]), and the Weil conjectures give the Ramanujan bound \(|a_p|\le2p^{(k-1)/2}\).

### Global reciprocity

The conjectures of Fontaine–Mazur and Langlands predict a bijection between regular algebraic cuspidal representations of \(\mathrm{GL}_n(\mathbb A_K)\) over a number field \(K\) and irreducible \(\ell\)-adic representations of \(G_K\) that are unramified almost everywhere, de Rham above \(\ell\), with distinct Hodge–Tate weights. The theorem above is the complete form, in the polarised case, of the direction “automorphic to Galois”; the direction “Galois to automorphic” comes from automorphy lifting theorems ([[r-equals-t]]).

## Example

The elliptic curve \(E\colon y^2+y=x^3-x^2-10x-20\) (conductor \(11\)) corresponds to the weight-\(2\) newform \(f=q\prod_{m\ge1}(1-q^m)^2(1-q^{11m})^2=q-2q^2-q^3+2q^4+q^5+\cdots\). With the arithmetic Frobenius, \(\rho_f\cong V_\ell E\), and \(\operatorname{Frob}_p\) has characteristic polynomial \(X^2-a_pX+p\); its dual \(H^1(E_{\bar{\mathbb Q}},\mathbb Q_\ell)\) has the same characteristic polynomial at the geometric Frobenius, and this is the standard normalisation of \(r_{\ell,\iota}(\pi)\) in the theorem (Hodge–Tate weights \(0,1\)). The Eichler–Shimura relation says \(a_p=p+1-\#E(\mathbb F_p)\). Counting points,
\[
\#E(\mathbb F_2)=5,\ \#E(\mathbb F_3)=5,\ \#E(\mathbb F_5)=5,\ \#E(\mathbb F_7)=10,\ \#E(\mathbb F_{13})=10,
\]
gives \(a_2=-2\), \(a_3=-1\), \(a_5=1\), \(a_7=-2\), \(a_{13}=4\), in agreement with the coefficients of \(f\), and all satisfy \(|a_p|\le2\sqrt p\). At \(p=11\), \(E\) has split multiplicative reduction, \(\pi_{11}\) is an unramified twist of the Steinberg representation, and (b) asserts \(N\ne0\) there: this is the computation for the Tate curve in [[weil-deligne-representations]].

## Role in this problem

This theorem is the model of the weak local–global statement (LG). The route does not quote it: the two literature slots of the code named after a published local–global compatibility theorem and after “Galois representations of polarised pairs” are both filled by the route's own (LG), which keeps only part of (b) and (c) and asserts neither (a) nor (d) ([[weak-local-global-lg]], [[lg-vs-literature]]). The main case of the plus parts of \(\text{Ш}\) uses three-dimensional representations of this kind over imaginary quadratic fields, congruent to \(1\oplus\Psi\oplus\Psi^{-1}\) ([[residually-reducible-automorphy]]). Both directions of global reciprocity have a place in the route: the construction of (LG) goes only “automorphic to Galois”; the plus parts need “every deformation is automorphic”, the converse direction of \(R=\mathbb T\) type ([[r-equals-t]]).

## Sources

- Existence: Harris–Taylor 2001; Shin 2011; Chenevier–Harris 2013. Local–global compatibility: Taylor–Yoshida 2007; Caraiani 2012 (Duke Math. J., \(\ell\ne p\) and purity); Caraiani 2014 (Algebra Number Theory, \(\ell=p\)); Barnet-Lamb–Gee–Geraghty–Taylor 2014 (Ann. of Math., the formulation and normalisations of Thm 2.1.1).
- The definition of regular algebraic: Clozel 1990. Modular forms: Deligne 1969 (Bourbaki report); Shimura 1971. The reciprocity conjectures: Fontaine–Mazur 1995; Clozel 1990.
- Comparison with the route: paper-jaswal-zenodo §5.3, Table 2; paper-rubinstein-zeta §III.9.
