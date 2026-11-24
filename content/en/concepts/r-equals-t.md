## Statement

### Deformations

Let \(\mathcal O\) be the ring of integers of a finite extension of \(\mathbb Q_\ell\), with residue field \(k\), and \(\mathrm{CNL}_{\mathcal O}\) the category of complete local noetherian \(\mathcal O\)-algebras with residue field \(k\). Let \(\Gamma\) be a profinite group satisfying the \(\ell\)-finiteness condition, for instance \(G_{F,S}\) (the Galois group of the maximal extension of a number field \(F\) unramified outside a finite set of places \(S\)), and \(\bar r\colon\Gamma\to\mathrm{GL}_n(k)\) continuous ([[l-adic-galois-representations]]). A **lift** of \(\bar r\) to \(A\in\mathrm{CNL}_{\mathcal O}\) is a continuous representation \(r\colon\Gamma\to\mathrm{GL}_n(A)\) reducing to \(\bar r\); a **deformation** is an equivalence class of lifts under conjugation by \(\ker(\mathrm{GL}_n(A)\to\mathrm{GL}_n(k))\).

Theorem (Mazur). If \(\operatorname{End}_{k[\Gamma]}(\bar r)=k\) (for instance if \(\bar r\) is absolutely irreducible), the deformation functor is represented by a **universal deformation ring** \(R^{\mathrm{univ}}\in\mathrm{CNL}_{\mathcal O}\). Its reduced tangent space is \(H^1(\Gamma,\operatorname{ad}\bar r)\), and obstructions lie in \(H^2(\Gamma,\operatorname{ad}\bar r)\).

Local conditions at the places of \(S\) (unramified, minimal, crystalline with given Hodge–Tate weights, ordinary, and so on) give quotient rings \(R^{\mathrm{cond}}\); the tangent space is the Selmer group \(H^1_{\mathrm{cond}}(F,\operatorname{ad}\bar r)\) with the corresponding local conditions ([[selmer-groups]]).

### \(R=\mathbb T\)

Suppose \(\bar r\) comes from an automorphic form, and let \(\mathbb T\) be the Hecke algebra acting on a space of automorphic forms of suitable level and weight, localised at the maximal ideal \(\mathfrak m\) of \(\bar r\) ([[hecke-operators]]). The Galois representations of eigenforms and local–global compatibility give a surjection \(R^{\mathrm{cond}}\twoheadrightarrow\mathbb T_{\mathfrak m}\). An **\(R=\mathbb T\) theorem** asserts that it is an isomorphism. Its consequence: every lift with values in \(\bar{\mathbb Q}_\ell\) satisfying the local conditions factors through \(\mathbb T_{\mathfrak m}\), that is, is automorphic. Wiles and Taylor–Wiles proved it for \(\mathrm{GL}_2/\mathbb Q\); the heart of the proof is **Taylor–Wiles patching**: one takes families of auxiliary primes \(q\equiv1\pmod{\ell^N}\), relaxes the level at them, obtains a family of modules over power series rings, and compares dimension and depth to “patch” \(R\) and \(\mathbb T\) into free modules at the same time. Kisin extended the method with framed local deformation rings.

### Automorphy lifting

The typical shape of the theorem. Let \(E\) be a CM field, \(\ell\) an odd prime, and \(r\colon G_E\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) continuous, irreducible, polarised, unramified almost everywhere, crystalline (or potentially diagonalisable) above \(\ell\) with regular Hodge–Tate weights; suppose the image of the residual representation on \(G_{E(\zeta_\ell)}\) is “adequate” (a big image condition), and \(\bar r\cong\bar r_{\ell,\iota}(\pi)\) for a regular algebraic conjugate self-dual cuspidal \(\pi\) with compatible local conditions. Then \(r\) is automorphic ([[galois-reps-automorphic]]). The big image condition excludes residually reducible \(\bar r\); that case is on [[residually-reducible-automorphy]].

## Example

The one-dimensional case. Take \(\ell\) odd, \(\Gamma=G_{\mathbb Q,\{\ell\}}\) and \(\bar r\) the trivial character. A deformation to \(A\) is a continuous character \(\Gamma\to1+\mathfrak m_A\), so it factors through the maximal pro-\(\ell\) quotient of \(\Gamma^{\mathrm{ab}}\). By the Kronecker–Weber theorem \(\Gamma^{\mathrm{ab}}=\operatorname{Gal}(\mathbb Q(\mu_{\ell^\infty})/\mathbb Q)\cong\mathbb Z_\ell^\times=\mu_{\ell-1}\times(1+\ell\mathbb Z_\ell)\), whose pro-\(\ell\) part is \(1+\ell\mathbb Z_\ell\cong\mathbb Z_\ell\). Hence
\[
R^{\mathrm{univ}}=\mathcal O\llbracket 1+\ell\mathbb Z_\ell\rrbracket \cong\mathcal O\llbracket T\rrbracket ,\qquad T=[1+\ell]-1,
\]
and the tangent space \(H^1(\Gamma,k)=\operatorname{Hom}(\Gamma,k)\) is one-dimensional, corresponding to the unique cyclotomic \(\mathbb Z_\ell\)-extension. On the other side, the “automorphic forms” of \(\mathrm{GL}_1\) are the Hecke characters unramified outside \(\ell\), whose Hecke algebra is the same Iwasawa algebra: \(R=\mathbb T\) in dimension one is class field theory.

## Role in this problem

The route uses the methods of this page for the plus parts of \(\text{Ш}\), in the direction opposite to the classical one: not to prove that a representation is automorphic, but to bound the length of a Selmer group using that every point of a deformation ring is automorphic. The statement (RT3) of \(R=\mathbb T\) type for three-dimensional representations of residual Eisenstein type over imaginary quadratic fields enters the count (CV); the same theorem also gives a companion statement, that for the deformation data of the main case (Case I) the ends of the deformation ring are finite and automorphic, which enters the one-character congruence (OC) ([[r-equals-t-rt3]], [[one-character-congruence-oc]]); two other cases need that the irreducible points of a \(\mathrm{GSp}_4\)-valued deformation ring are automorphic ([[gsp4-automorphy-sp4]]); all of these belong to the load-bearing point (D) ([[load-bearing-d-sha-plus]]). The construction of the weak local–global statement (LG) goes only in the direction “automorphic to Galois” and uses no automorphy lifting ([[lg-construction-architecture]]).

## Sources

- Deformation theory: Mazur 1989. \(R=\mathbb T\) and patching: Wiles 1995; Taylor–Wiles 1995; Kisin 2009 (Ann. of Math.); survey: Darmon–Diamond–Taylor 1995.
- Automorphy lifting: Clozel–Harris–Taylor 2008; Taylor 2008; Thorne 2012 (adequate images).
- paper-adriazola-route §4.6 (the tools of the proof in the three-dimensional residually reducible case); paper-rubinstein-zeta §III.9 (the main case needs a comparison of \(R=\mathbb T\) type).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/AdjointLiftingOfCohomology.lean` (`adjoint_lifting_of_cohomology`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ThresholdArguments/DenseThresholdCases/PublishedHypothesesFromPatching.lean` (`published_hypotheses_from_patching_alt`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/WeilGroupCharacters/UniversalOrdinaryDeterminantRing.lean` (`P3core`).
