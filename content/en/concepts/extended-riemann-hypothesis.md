## Statement

**Dedekind zeta functions.** Let \(K\) be a number field, \(n=[K:\mathbb Q]=r_1+2r_2\) (\(r_1\) real embeddings, \(r_2\) pairs of complex ones), \(\mathcal O_K\) its ring of integers and \(d_K\) its discriminant. For \(\operatorname{Re}s>1\),
\[
\zeta_K(s)=\sum_{\mathfrak a\neq0}N\mathfrak a^{-s}=\prod_{\mathfrak p}\bigl(1-N\mathfrak p^{-s}\bigr)^{-1},
\]
the sum over the non-zero ideals of \(\mathcal O_K\), the product over the non-zero prime ideals. Classically, \(\zeta_K\) continues to a meromorphic function on \(\mathbb C\) with a single simple pole at \(s=1\), and the completed function \(\Lambda_K(s)=|d_K|^{s/2}\Gamma_{\mathbb R}(s)^{r_1}\Gamma_{\mathbb C}(s)^{r_2}\zeta_K(s)\) (\(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\), \(\Gamma_{\mathbb C}(s)=2(2\pi)^{-s}\Gamma(s)\)) satisfies \(\Lambda_K(1-s)=\Lambda_K(s)\). The zeros of \(\Lambda_K\) are the non-trivial zeros of \(\zeta_K\); they all lie in the open strip \(0<\operatorname{Re}s<1\). For \(K=\mathbb Q\), \(\zeta_K=\zeta\).

**The Extended Riemann Hypothesis (ERH).** For every number field \(K\), the non-trivial zeros of \(\zeta_K\) lie on \(\operatorname{Re}s=\tfrac12\). In the more general form: for every primitive Hecke character \(\xi\) of \(K\), the non-trivial zeros of the Hecke L-function \(L(s,\xi)\) ([[hecke-l-functions]]) lie on \(\operatorname{Re}s=\tfrac12\); for trivial \(\xi\) this is \(\zeta_K\).

**GRH for automorphic L-functions.** For every unitary cuspidal automorphic representation \(\pi\) of \(\mathrm{GL}_n(\mathbb A_K)\), the non-trivial zeros of the standard L-function \(L(s,\pi)\) ([[automorphic-l-functions]]) lie on \(\operatorname{Re}s=\tfrac12\). The three statements are nested: Dirichlet L-functions over \(\mathbb Q\) are the case of \(\mathrm{GL}_1\), Hecke L-functions over \(K\) the case of \(\mathrm{GL}_1(\mathbb A_K)\).

All of these are open problems {{status:unverified}}. The final statements of the development involve only Mathlib's `riemannZeta` and `DirichletCharacter.LFunction`, that is \(\zeta\) and Dirichlet L-functions ([[grh-dirichlet]], [[final-statement-critical-line-all]]), and no number fields or Hecke characters {{status:code-review}}. The announcement says the method extends “easily” to GRH and expects ERH “with more time”; that is an expectation, with no statement and no proof {{status:unverified}}.

## Intuition

Dirichlet L-functions describe how the primes of \(\mathbb Q\) are distributed among residue classes; \(\zeta_K\) and Hecke L-functions describe how the prime ideals of \(K\) are distributed by norm and by “direction”. The zeros of each control the corresponding error terms: ERH gives the Chebotarev density theorem ([[chebotarev-density]]) with a square-root error and effective bounds of the type “least split prime”.

**What GRH for Dirichlet L-functions covers.** If \(K/\mathbb Q\) is abelian, Kronecker–Weber and the conductor–discriminant formula attach to \(K\) a group \(X(K)\) of Dirichlet characters, and
\[
\zeta_K(s)=\prod_{\chi\in X(K)}L(s,\chi^*),
\]
with \(\chi^*\) the primitive character inducing \(\chi\) ([[primitive-character-conductor]]). So GRH for Dirichlet L-functions implies ERH for every abelian number field. For non-abelian \(K\), \(\zeta_K/\zeta\) is a product of Artin L-functions, and the factors of irreducible higher-dimensional representations are not products of Dirichlet L-functions; GRH for Dirichlet L-functions says nothing about them.

**Terminology is not uniform.** Some texts call the Dirichlet case ERH, others call the Dedekind case GRH. This site's convention: GRH means Dirichlet L-functions (as in the development's statements), ERH means Dedekind zeta functions and Hecke L-functions of number fields.

## Examples

**\(K=\mathbb Q(i)\).** Here \(X(K)=\{1,\chi_{-4}\}\), with \(\chi_{-4}\) the non-trivial character modulo 4, and \(\zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4})\). Checking the Euler factors one by one:
- \(p=2\) ramifies, \((2)=(1+i)^2\): the left factor is \((1-2^{-s})^{-1}\), and on the right \(\chi_{-4}(2)=0\); equal;
- \(p\equiv1\pmod 4\) splits into two prime ideals of norm \(p\): the left factor is \((1-p^{-s})^{-2}\), the right \((1-p^{-s})^{-1}(1-\chi_{-4}(p)p^{-s})^{-1}\) with \(\chi_{-4}(p)=1\);
- \(p\equiv3\pmod 4\) is inert, one prime ideal of norm \(p^2\): the left factor is \((1-p^{-2s})^{-1}=(1-p^{-s})^{-1}(1+p^{-s})^{-1}\), and \(\chi_{-4}(p)=-1\).

On coefficients: the number of ideals of norm \(n\) is \(\sum_{d\mid n}\chi_{-4}(d)\). For \(n=25\) this is \(1+1+1=3\), namely \((2+i)^2,(2-i)^2,(5)\). So ERH for \(\mathbb Q(i)\) is exactly RH together with GRH for \(\chi_{-4}\), inside the development's statements.

**\(K=\mathbb Q(\sqrt[3]2)\).** The group of its Galois closure is \(S_3\), and \(\zeta_K(s)=\zeta(s)L(s,\rho)\) with \(\rho\) the two-dimensional irreducible representation of \(S_3\). Three primes: for \(5\equiv2\pmod 3\), \(x^3-2\equiv(x-3)(x^2+3x+4)\pmod 5\), so \(5\) splits into prime ideals of norms \(5\) and \(25\), the factor of \(L(s,\rho)\) is \((1-5^{-2s})^{-1}\), and Frobenius has eigenvalues \(\pm1\) (a transposition); \(2\) is not a cube modulo \(7\), so \(7\) is inert and the factor is \((1+7^{-s}+7^{-2s})^{-1}\), with the two primitive cube roots of unity as eigenvalues (an element of order three); \(4^3=64\equiv2\pmod{31}\) and \(31\equiv1\pmod3\), so \(31\) splits completely and the factor is \((1-31^{-s})^{-2}\). \(L(s,\rho)\) is the L-function of a cubic Hecke character of \(\mathbb Q(\sqrt{-3})\), but not a product of Dirichlet L-functions, so ERH for \(\mathbb Q(\sqrt[3]2)\) lies outside the development's statements.

## Role in this problem

This page draws the boundary. The final statements (S1)–(S5) are RH and GRH for all Dirichlet characters ([[deep-statement-every-character]]) {{status:code-review}}; that they hold in the Lean kernel is only reported by third parties {{status:third-party}}. If they hold, the factorization above gives ERH for every abelian number field; this deduction is classical and is not written out in the development {{status:code-review}}. ERH for non-abelian fields and GRH for \(\mathrm{GL}_n\) are outside the statements.

Inside the route, objects over number fields do appear: Hecke characters of imaginary quadratic fields and their L-functions, host fields, and so on (Parts III, IV and VIII). They enter through classical properties, for instance the statement taken from the literature that “Hecke L-functions are entire and non-zero at \(s=1\)” ([[lit-hecke-l-entire-nonzero]]), and not through hypotheses on the location of their zeros; the comparison of such literature statements with their sources is the subject of Part X {{status:unverified}}. The announcement's expectation of an extension is discussed in [[announcement-claim]].

## Common pitfalls

- **“GRH implies ERH.”** Only for abelian number fields. A general number field needs information on the zeros of Artin L-functions, or of automorphic L-functions.
- **Names.** When reading the literature, check first which L-functions “ERH” or “GRH” refers to; the development's statements contain only Dirichlet characters.
- **ERH cannot yet be written in Mathlib.** In this site's pinned version, `NumberField.dedekindZeta` is the L-series itself (equal to 0 where the series does not converge) and has no analytic continuation, so there is no Mathlib object whose zeros in the critical strip could be named; RH and GRH for Dirichlet L-functions, by contrast, can be stated directly.

## Sources

- Neukirch 1999 (*Algebraic Number Theory*): continuation and functional equation of Dedekind zeta and Hecke L-functions; factorization of \(\zeta_K\) for abelian fields.
- Iwaniec–Kowalski 2004 (*Analytic Number Theory*): GRH for automorphic L-functions and its terminology.
- Lagarias–Odlyzko 1977 (Effective versions of the Chebotarev density theorem): effective Chebotarev under ERH.
- Announcement (alpoge-remark) p. 1: the claim that the method extends to GRH and the expectation of ERH.
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/NumberField/DedekindZeta.lean` (`NumberField.dedekindZeta`).
- Archive: `src/Statements.lean`, `src/Main.lean` (the five final statements).
