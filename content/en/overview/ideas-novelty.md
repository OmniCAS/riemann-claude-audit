This proof combines many known tools. This page sorts them three ways: the classical, known techniques used in a new setting, and what looks new. This three-way split is the book's own reading of the file heads of the code. The code sorts only two ways: results that it regards as known in the literature sit in a background library, each reproved in a form that suffices, with a source in its file head; the steps of the argument sit elsewhere, and their file heads list only “related work”, without a source. The code's index of results calls this a working classification, and the main-line text and the first-read outline largely follow it. Where a file head says that a simpler case of a step is known, the table below says so; the other steps are counted as looking new. None of this is a judgement of correctness: the argument still has no peer-reviewed written proof ([[no-human-proof]]).

## What is classical

On the side of the reduction: the explicit formula and Landau's lemma on Dirichlet integrals of one sign ([[landau-nonnegative-coefficients]]); zero density for quadratic twists, here in a weak form obtained from Pólya–Vinogradov and mean squares of real character sums ([[quadratic-twist-families]]); the prime number theorem in arithmetic progressions with the classical error term ([[pnt-arithmetic-progressions]]); Hadamard's inequality ([[hadamard-inequality]]); Behrend-type sets ([[behrend-construction]]) {{status:classical}}.

The structures of the background library: the main theorem of complex multiplication (without the reciprocity law), Kronecker's limit formula and the Chowla–Selberg formula (expressed through \(\tfrac{L'}L(1,\chi)\) only, without Gamma values), the integrality of formal groups of CM curves; algebraic modular forms and Hecke operators on definite unitary groups; the Weil representation, the theta correspondence and seesaws; the Siegel–Weil formula and the Rallis inner product formula; a simple trace formula for unitary groups; class field theory and Galois cohomology; Galois representations attached to automorphic forms; \(p\)-adic Hodge theory {{status:classical}}.

The library has about 495 files and 177,000 lines, and many results are proved only in a weaker form that suffices. For example: Galois representations attached to eigenforms on definite unitary groups are only asked to have Hecke polynomials \(\ell\)-adically close to the characteristic polynomials at most Frobenius elements, and no Weil–Deligne representation is built; the comparison of trace formulas uses integrable idempotent kernels instead of pseudo-coefficients, with no truncation and no endoscopy; the bound for odd classes over cyclotomic fields is only a bound for the length by one explicit integer, and no main conjecture is proved. The direction pages of the expert column state these forms one by one.

## Known techniques in a new setting

The one-sided criterion belongs to Landau's tradition, whose usual form assumes that there are no real zeros; here \(d\) is chosen after the zero, and the zero density of quadratic twists removes that assumption ([[one-sided-criterion]], [[choice-of-d]]). Bounding a determinant by size against divisibility is known from the slope method and interpolation determinants ([[bost-slope-inequality]]); it gives the two sides of a Gram determinant ([[gram-determinant-squeeze]]). Divisibility of derivatives at inert primes over an imaginary quadratic field has precedents in one and two variables. Spanning spaces of automorphic forms by Poincaré series, seesaw duality, the Rallis inner product formula, Ribet's method and twisting Selmer groups down are known techniques; the file heads of the code list related work for them {{status:statement}}.

## What looks new

The steps of the main line have no source in the literature; the code lists only related work. The most visible ones:

1. A Stepanov-type argument over the integers: multiplicity is supplied by a chain of \(m\asymp\sqrt x\) theta lifts, the remainder enters the upper bound once for each lift, and the exponent \(\tfrac12\) comes from \(1/m\) ([[main-inequality]], [[one-sided-bound]]).
2. The count: for products of theta functions of CM curves differentiated along products of minors, the exponent of divisibility at each non-split prime (that is, the inert primes and \(d\)), summed over the primes with weight \(\log p\), is exactly the weighted prime sum of the prime remainder; and this divisibility can be attained at all primes at once, up to a common factor ([[derivative-count]], [[bound-attained]]). The file head says that the cases of one and two variables are known; what is new is many variables.
3. A seesaw identity along the whole chain: the Poincaré map sends a source form to a target form, and the chain of lifts of this target form equals a composite lift of the source form times a non-zero constant independent of the twist ([[seesaw-identity]]). The file head says that the transfer of Bessel and Fourier–Jacobi periods under one theta lift is known; what is new is the whole chain.
4. A twist for each prime: in the product formula for heights, archimedean sizes are read through the untwisted chain and the valuations at each prime through a chain twisted for that prime ([[twist-for-each-prime]], [[product-formula]]). The code files this product formula as a step of the argument, and its file head lists only related work. The cost of one lift is bounded through the Rallis formula and congruences between theta lifts; the file head says that such a bound is known for one eigenform ([[cost-of-one-lift]]).
5. For each prime \(\ell\) there is an anticyclotomic twist whose first \(m\) powers have few congruences, and the Selmer bounds needed, summed over \(\ell\), stay within the budget ([[fit-twists-exist]], [[twisting-theorem]]).

Apart from the derivation in item 1, the frame of proof for item 3 and the product-formula part of item 4, the book has so far read only the statements of these {{status:statement}}; for the steps that no text yet proves readably, see [Reading list and questions for experts](#/expert-questions).

## At a glance

| ingredient | classification | where in the book |
|---|---|---|
| the endgame (functional equation) | classical | [chapter 15](#/book/s-endgame) |
| the one-sided criterion and the choice of \(d\) | known techniques in a new setting | [chapters 16–17](#/book/r-criterion) |
| a Gram determinant from both sides | known techniques in a new setting | [chapter 12](#/book/g-size) |
| a twist for each prime (the product formula for heights) | new (filed by the code as a step) | [chapter 21](#/book/l-twisted) |
| the main inequality and the exponent \(\tfrac12\) | new | [chapters 24–25](#/book/l-main) |
| the count of derivatives of theta functions, and attainment | new (one and two variables known) | [chapters 28–32](#/book/part-derivatives) |
| chains of lifts, the seesaw identity and Theorem A | new (the transfer of periods under one lift known) | [chapters 33–41](#/book/part-upper) |
| the second moment and Theorem B | known techniques in a new setting | [chapters 42–50](#/book/part-spanning) |
| the cost of one lift and Theorem C | new (known for one eigenform) | [chapters 51–58](#/book/part-determinant) |
| congruences, Selmer groups and twists | known techniques in a new setting | [chapters 59–68](#/book/part-congruences) |
| the background library | classical, often in a weaker form | [chapters 69–80](#/book/part-library) |

## How it has been received

The formalisation has passed machine checks by others; see the chapter [This formalisation and the community's checks](#/book/g-claim). A joint statement of the Lean and Mathlib communities expressed confidence in the formalisation; a member of the community explained that the statement is about the formalisation, not about the mathematics as a whole. A mathematician called it, on his blog, a huge proof that exists only in Lean, which will take time to digest. No paper accompanies it.

On 24 November 2026 several specialists in analytic number theory and automorphic forms launched the collaborative GRH Polymath project in a guest blog post, together with a public Zulip forum browsable without login, aiming to audit, simplify and extract a human-readable proof. In those discussions, participants have most actively worked from the short first-read outline and the exercise workbook alongside the code, organising reading and literature checks around Theorems A, B and C; such practical adoption is a guide to reading and collaboration, not a peer-reviewed endorsement of any written exposition.

The existing texts are compared in Appendix C ([[comparison-texts]]). One detailed exposition changes the parameters and claims a stronger error bound, a remainder of at most \(y^{-1/2}\exp\bigl(C\sqrt{\log y\log\log y}\bigr)\); several deep inputs it rests on are stronger than what the code proves, and the code does not support the stronger bound.

## Sources

- The classification of the code: `INDEX.md` of repo-grh-lean (the tables “Steps of the argument” and “Known results”; it opens by saying “This sorting is a working classification”) and `GUIDE.md` §1 and §4, and the sections “Relation to the literature” of the file heads (commit `72fead10`). The three-way split of this page is the book's reading. The simpler cases noted in the table: `New/Derivatives/Divisibility/Count.lean` (one and two variables), `New/UpperBound/Seesaw/SeesawIdentity.lean` (the transfer of periods under one lift), `New/OneLift/LiftVolumeHeight.lean` (one eigenform); the product formula for heights: `New/Reduction/Lattices/Heights.lean`, in the table “Steps of the argument”; the three examples of weaker forms are in the heads of `Lib/GaloisRep/Main/OddRank.lean`, `Lib/Adelic/TraceFormula/TraceComparison.lean` and `Lib/Cyclotomic/OddSha.lean`.
- Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §1.3–1.4 (a descendant of Stepanov, the positivity used, the size of the library) and Appendix B (the forms in which background results are used).
- Related work: M. Suzuki, *On variants of Chebyshev's conjecture*, arXiv 2411.07436 (2024); J.-B. Bost 2001; M. Laurent 1994; N. Katz 1981; S. Kudla 1984; S. Rallis 1984, 1987; K. Ribet 1976; B. Mazur and K. Rubin 2010, 2018; the full list by step is in `INDEX.md`.
- The joint statement: [blog-lean-joint-statement](#/paper/blog-lean-joint-statement); a personal view: D. Loeffler, [zm-loeffler-statement-scope](#/paper/zm-loeffler-statement-scope); the blog: T. Tao, [blog-tao](#/paper/blog-tao).
- GRH Polymath: A. Sahay, W. Sawin and L. Silberman, [blog-tao-polymath](#/paper/blog-tao-polymath) (2026-11-24); public forum [zulip-rh-polymath](#/paper/zulip-rh-polymath); community guides and directory: [paper-nelson-overview](#/paper/paper-nelson-overview), [paper-gargava-summary](#/paper/paper-gargava-summary) and [web-mathandcobb-rh](#/paper/web-mathandcobb-rh).
- The detailed exposition: Y. Li, [paper-li-exposition](#/paper/paper-li-exposition), Prop. 7.5 and Theorem 7.4; for its divergences from the code see [[comparison-texts]] in Appendix C.
