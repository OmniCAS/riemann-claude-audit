What does the mechanism give beyond the final theorems? This page compares its form over finite fields, asks what an extension to other \(L\)-functions would need, records a by-product in \(K\)-theory, states the design as a general principle, and lists open questions. Apart from the places marked, the page is analysis and explanation, not statements of the code.

## Over a finite field

Footnote 3 of the announcement sketches a sign-only proof of the theorems of Weil and Deligne. Count the zeros of \(x_1x_2+\dots+x_{k-1}x_k\) with weights given by additive characters, \(qN=M^k+R\), where \(M^k\) is the term of the trivial character; bound \(R\) by Parseval applied along the path; and let a sign from middle-dimensional cohomology prevent the inverse roots from cancelling. Two written versions exist; both are AI-generated and neither has been reviewed by a human.

- A version for \(y^2=f(x)\) has its elementary half checked in Lean: the identity, \(|R|<q^{(k+3)/2}\) and the no-cancellation step, which together give \(|\alpha|\le q^{1/2+3/(2k)}\), for instance \(q^{7/8}\) at \(k=4\). The remaining input is a sign statement \((S_k)\): a compactly supported cohomology is concentrated in one degree. It is false for some coefficients (\(k=4\) with \(c_1+c_2+c_3=0\)), and its known proofs use purity.
- The Hexagon preprint avoids \((S_k)\). It uses a generic hypersurface of the right shape in \(U^k\), weak Lefschetz for generic hyperplanes, and the observation that the remainder is the trace of Frobenius on an actual space. This book's check ([a check of the Hexagon preprint](#/expert-hexagon)) finds that it holds, conditional on the cited weak Lefschetz theorem, with no use of weights.

The comparison with the integers is instructive. In the finite-field proof the \(k\)-fold product plays the chain. The one-time cost is \(c_k=d/2+1\), independent of \(k\), and there is no cost per step, so the exponent becomes exact as \(k\to\infty\). On the integers each lift costs \(x^{O(\varepsilon)}\), and the balance at \(m\approx\sqrt x\) is what remains of the limit \(k\to\infty\). This comparison is an explanation, not a theorem; the fact \(c_k=d/2+1\) comes from a preprint written by AI and checked only by AI, and no person has checked it.

## Other L-functions

The final statements concern \(\zeta\) and Dirichlet \(L\)-functions only. As of 24 November 2026 nobody has published an attempt for Dedekind zeta functions of non-abelian fields, Hecke \(L\)-functions or \(L\)-functions of elliptic curves. The design shows what such an extension would need.

1. The characters must be Fourier modes of an abelian host. The averaging of [the inputs that control the losses](#/expert-inputs) extracts \(L(s,\xi)\) for characters \(\xi\) of \(\operatorname{Gal}(E/\mathbb Q)\). Dedekind zeta functions of abelian fields are products of these and are covered. For a non-abelian Galois field the factors are Artin \(L\)-functions of higher dimension, and the averaging over a group of translations has no analogue.
2. The divisibility must be indexed by the coefficients. The inert-prime mechanism produces \(\Lambda(n)(1-\chi(n))\) for a quadratic \(\chi\): whether a prime divides is decided by its splitting in a CM field. For an elliptic curve one would need an object whose \(p\)-adic divisibility is weighted by \(a_p\). Neither the code nor any of the texts suggests one. We expect this to be the first step to fail.
3. The auxiliary primes must be free. The square-root bounds for the twists come from averaging over a family of moduli. For Hecke characters of a fixed field this family must be replaced by one adapted to that field.
4. The Galois-cohomological control is cyclotomic. The window bound is a statement about Tate twists over abelian fields; a different \(L\)-function would need its own version.

## A by-product in K-theory

The plus-part bound specialises, for the imaginary quadratic field \(\mathbb Q(\sqrt{-3})\), the modulus \(2\) and the trivial twist, to a polynomial bound for weighted Selmer lengths over \(\mathbb Q\): for even \(e>0\), summing over \(\ell\ge5\) with \(\ell-1\nmid2e\),
\[
\sum_\ell\log\ell\cdot\operatorname{len}S_\ell(e)\le C(e+1)^A ,
\]
where \(S_\ell(e)\) is the code's Selmer group with coefficients \(\mathbb Q_\ell/\mathbb Z_\ell(-e)\) (the source of this reading is at the end of the page). Two consequences have been drawn from it.

- If the Selmer groups of the code agree with the classical ones, the sum bounds \(\log|K_{4m}(\mathbb Z)|\) polynomially in \(m\); the note that observes this says that the bounds in the literature are exponential. A Lean development proves the bound for \(K_{4m}(\mathbb Z)\) under explicit comparison hypotheses, with the archive's statement entered as an unproved input.
- The \(\omega^{-e}\)-eigenspace of the class group of \(\mathbb Q(\zeta_\ell)\) vanishes modulo \(\ell\) once \(\log\ell>C(e+1)^A\). Since \(C\) is not explicit, this says nothing at any given prime.

The convention behind the second item is the following. Let \(\Delta=\operatorname{Gal}(\mathbb Q(\zeta_\ell)/\mathbb Q)\), let \(\omega\colon\Delta\to\mathbb Z_\ell^\times\) be the Teichmüller character, and for a \(\mathbb Z_\ell[\Delta]\)-module \(A\) let \(A(\omega^i)\) be the part on which \(\delta\) acts by \(\omega(\delta)^i\). Take a non-zero class of \(\text{Ш}^1_\ell(\mathbb Q,e)\) killed by \(\ell\) and restrict it to \(\mathbb Q(\zeta_\ell)\); the restriction is injective because \(\ell\nmid|\Delta|\). The result is a \(\Delta\)-equivariant homomorphism to \(\mu_\ell^{\otimes(-e)}\), on which \(\Delta\) acts by \(\omega^{-e}\). Its source is the Galois group of the maximal unramified abelian \(\ell\)-extension in which the prime above \(\ell\) splits; that prime, generated by \(1-\zeta_\ell\), is principal, so this group is the \(\ell\)-class group \(A\). An equivariant map to \(\mu_\ell^{\otimes(-e)}\) factors through \(A(\omega^{-e})\). For even \(e\) the character \(\omega^{-e}\) is even, so \(A(\omega^{-e})\) lies in the plus part, the part that Vandiver's conjecture concerns {{status:classical}}.

Footnote 6 of the announcement expresses the belief that some \(K\)-groups of \(\mathbb Z\) vanish. A check of imports on the forum found that the declaration is used only by files outside the dependency closure of the five final theorems, so no check of the final theorems covers it; whether it is proved in the code needs a separate check.

## A general principle

The design can be stated abstractly, in four points.

1. Realise the analytic error as the defect of a product-formula inequality. Find objects whose divisibility, summed over primes, is the prime sum, and whose archimedean size is its main term. Here these are the Taylor coefficients of theta functions at CM points, the inert primes and the Chowla–Selberg period.
2. Make the comparison exact to the linear term. Use smooth exponents and an exact period, so that \(a\log a\) and the linear terms cancel and only the defect remains.
3. Supply multiplicity by iterating a correspondence. Exponents add along the iteration, and so do sizes.
4. Use positivity rather than cancellation. A one-sided bound for a positive combination suffices, on sparse windows.

The exponent is then decided by a balance. If the problem has size \(x\), the one-time cost is \(C_0\approx x\) and each iteration costs \(c_1\), the error is about \(C_0/m+mc_1\), minimal at \(m=\sqrt{C_0/c_1}\), where it is \(2\sqrt{C_0c_1}\). Stepanov's proof has \(C_0\approx gq\) and \(c_1\approx1\), which gives \(\sqrt q\). The route has \(C_0\approx x\) and \(c_1=x^{O(\varepsilon)}\), which gives \(x^{1/2+O(\varepsilon)}\). The finite-field proof of [the Hexagon page](#/expert-hexagon) has no cost per step and an exact exponent. A cost \(x^\delta\) per step would give \(\tfrac{1+\delta}2\), the arithmetic behind one explanation of the exponent \(\tfrac23\) ([the accounting and the exponent one half](#/expert-accounting)).

## Open questions

1. The kernels. Are the corrected kernels of the code theta kernels of the Weil representation, so that the chain is a chain of theta lifts in the classical sense? The code ties the two sides through a theta-integral identity and does not prove the identification ([multiplicity from a chain of lifts](#/expert-chain)).
2. The integrality of the corrected kernels, hypothesis (B) of the zeta-case guide. This is the deep local input of the divisibility. It is tested numerically and reconstructed from the code, and has no published proof ([the new integer](#/expert-integer)).
3. The exponent \(\tfrac23\). What was the first accounting? None of the reconstructions that read the code finds it, and the three explanations in circulation disagree.
4. Simplification. Which inputs are necessary? The window bound for Tate–Shafarevich groups, the covolume bound and the near-orthogonality each control one loss. Is there a version of the chain for which some of these losses vanish, as the cost per step vanishes over a finite field?
5. Other \(L\)-functions. Is there a source of divisibility weighted by Hecke eigenvalues?
6. Over finite fields. Does the Hexagon proof survive a human reading, in particular its use of the cited weak Lefschetz theorem? Its estimate is elementary, but it is not a Stepanov-type proof of the point count for hypersurfaces, which, once the Riemann Hypothesis for smooth projective varieties had been reduced to hypersurfaces, was described as being of great interest.

## Where this is in the book

- The prototype over finite fields and the path quadric of the announcement: [Stepanov's method over finite fields](#/book/o-stepanov), [[stepanov-method]], [[function-field-analogy]], [[path-quadric-idea]].
- The balance: [the seven inequalities and the exponent one half](#/book/c-accounting), [[three-error-shapes]]; [[iterated-lifts-multiplicity-idea]] in [the idea of the proof](#/book/g-idea).
- The plus part and its specialisation: [the plus parts and automorphic congruences](#/book/gal-plus), [[plus-part-bound-p]]; the reading in \(K\)-theory: [the window bound for Tate–Shafarevich groups](#/book/gal-sha), [[k-theory-reading]], [[sha-window-bound-v]].
- The identification of the kernels: [seesaw identities along the chain](#/book/w-seesaw), [[seesaw-along-chain]], [[seesaw-statement-question]].
- Open questions: [assessment and open questions](#/book/ap-assessment), [[open-questions]].
- For a general reader: [further: toy models, by-products and generalisations](#/ideas-explorations), [what is new, and how experts see it](#/ideas-novelty).

## Sources

- Weil 1948; Deligne 1974; Deligne 1980; Washington 1997 (the Teichmüller character, eigenspaces of class groups and Vandiver's conjecture); Scholl 2009 (the reduction of the Riemann Hypothesis for smooth projective varieties to hypersurfaces; the words “of great interest” are taken from the Hexagon preprint's account, and Scholl's article was not read here).
- Announcement (alpoge-remark) footnote 3 (the sign-only proof), footnote 6 (the \(K\)-groups of \(\mathbb Z\)).
- Hexagon preprint (paper-hexagon-deligne), checked on [the next page](#/expert-hexagon).
- The finite-field version for \(y^2=f(x)\), the note on \(K_{4m}(\mathbb Z)\) and its Lean development, and the import check on the forum: authors, addresses and dates are in the sources of [further: toy models, by-products and generalisations](#/ideas-explorations).
- Zeta-case guide (paper-rubinstein-zeta) §III.9 (the reading of \(S_\ell(e)\)).
- Code-map guide (paper-jaswal-zenodo) §5.4 (the consequence for eigenspaces of class groups; \(C\) not explicit).
- Archive (alpoge-lean-archive): `UpperTheory.V.SmallClassNumbers.bound`.
