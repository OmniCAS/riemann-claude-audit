Chebyshev's comparison needs an object that is divisible by many primes and whose size can be computed. This proof uses derivatives of theta functions of elliptic curves with complex multiplication: at the non-split primes (that is, the inert primes and \(d\)) they are forced to be highly divisible, and the exponents, summed with weight \(\log p\), are exactly the weighted prime sum of the prime remainder. The formal-group part is classical; its extension to a count in many variables and at many places is the second part of the proof, of which the book has so far read only the statements.

## The formal group at a non-split prime

Let an elliptic curve have complex multiplication by \(\mathcal O_K\), \(K=\mathbb Q(\sqrt{-d})\) ([[complex-multiplication]]). At a prime \(p\) of good reduction that is inert in \(K\), the reduction is supersingular and the formal group has height \(2\) ([[formal-groups-height]]). The logarithm can be taken to be
\[
l(X)=X+\frac{X^{p^2}}p+\frac{X^{p^4}}{p^2}+\cdots ,
\]
and the coefficient of \(X^a\) in the inverse series has \(p\)-adic valuation at least \(-(a-1)/(p^2-1)\). The derivative of order \(a\) is this coefficient times \(a!\), and \(v_p(a!)=a/(p-1)-O(\log a)\), so the net exponent of divisibility is
\[
\frac a{p-1}-\frac a{p^2-1}=\frac{ap}{p^2-1}=a\Bigl(\frac1p+\frac1{p^3}+\frac1{p^5}+\cdots\Bigr)
\]
less \(O(\log a)\). At a split prime the formal group has height \(1\), the denominators of the inverse series eat almost all the divisibility of \(a!\), and there is no net gain {{status:classical}}. On \(y^2=x^3-x\) (complex multiplication by \(\mathbb Z[i]\)) the derivative of order \(101\) of the formal-group parameter has exponents \(37,14,9\) at \(3,7,11\), against \(101\,p/(p^2-1)=37.9,14.7,9.3\); the split primes \(5,13,17\) divide none of the non-zero derivatives ([the computations](#/computations?at=formal-group-valuation)).

## The exponent is the prime sum

The expansion above contains only odd powers of \(p\), and the odd powers of an inert prime are exactly the powers with \(1-\chi_d(p^h)=2\); at even powers \(1-\chi_d=0\), and also at split primes. So, with weight \(\log p\), the exponent of divisibility has the shape \(\sum_\nu\Lambda(\nu)(1-\chi_d(\nu))\,a/\nu\): the weight of the prime remainder appears here by itself.

The theta functions of the proof are defined at all \(f\) infinite places \(\tau\) of \(E=K(\zeta_{q_1})\). The Frobenius couples the variables at the place \(\tau\) with those at the place \(-p^e\tau\), where the order of differentiation is given by the weight \(\kappa(-p^e\tau)\), and each term is cut into a ramp. For a derivative of order \(y\) at the place \(\tau\), the exponent guaranteed at \(p\) is the **local prime sum**
\[
s_p(y,\tau)=v(\pi_p)\sum_{e\in I_p}\Bigl(\frac y{p^e}-\kappa(-p^e\tau)\Bigr)_+ ,\qquad
s_{\mathrm{fin}}(y,\tau)=2\sum_p\log p\;s_p(y,\tau),
\]
where \(I_p\) is the set of exponents \(e\ge1\) with \(1-\chi_d(p^e)\ne0\), \(\pi_p\) is a prime element above \(p\), \(v(p)=1\), and the sum is cut at \(p^e\le a\) ([[derivative-count]]) {{status:statement}}; \(s_{\mathrm{fin}}\) is exactly the prime sum of [[total-remainder]]. In many variables, differentiating along products of minors, this lower bound (up to an error of size \(fN^3\log\)) is [[derivative-count]], and there is also a statement that the divisibility is attained ([[bound-attained]]); for both the book has so far read only the statements.

## Why a single number is not enough

A single derivative has three defects. First, the divisibility is only at the non-split primes, while the size is of order \(a\log a\), of which the inert primes account for only about half ([Chebyshev: divisibility against size](#/ideas-chebyshev)). Second, a floor is taken at each prime, and these add up to the same order as the quantity to be estimated. Third, the comparison must be exact to the linear term: the main term is of order \(a\log a\) and the error to be proved is much smaller, so the constants on the side of the size must be right too.

The proof deals with the third point as follows. A derivative of order \(j\) is charged the size \(s_\infty(j)=\log j!+j\log(M/\Omega)\), where \(\Omega\), given by \(\log\Omega=\gamma-\operatorname{Re}\tfrac{L'}L(1,\chi_d)+\log(2\pi/\mathrm{rd}_E)\), is the mean over the classes of the periods of CM elliptic curves (Kronecker's limit formula and the Chowla–Selberg formula, [[cm-mean-period]]); the same constant \(\tfrac{L'}L(1,\chi_d)\) occurs in the constant \(c_1\) of the prime remainder, so it cancels when the expected prime sum is subtracted from the size ([[sizes-of-data]], [[archimedean-size]]). The first two points are dealt with by passing to maps between lattices.

## Maps between lattices instead

The objects become theta lifts between automorphic forms on definite unitary groups: the values of the composite lift are combinations of derivatives at the origin (jets) of theta functions of CM elliptic curves, every lift differentiates at every place, \(m\) lifts form a chain, and the exponents of divisibility add up along the chain ([[iterated-theta-lifts]], [[composite-lift]]). For an integral family of vectors in a space of dimension \(D\), the divisibility is averaged over the rank and each prime is rounded only once; the comparison is made by a Gram determinant. This is developed in the part [Derivatives of theta functions](#/book/part-derivatives) (chapters 28–32); the entry for experts is [Complex multiplication and formal groups](#/expert-cm).

## Sources

- Classical results: supersingular reduction of CM curves at inert primes (Deuring 1941; Silverman, *The Arithmetic of Elliptic Curves*); height and logarithm of formal groups (Lubin–Tate 1965, Honda 1970); Chowla–Selberg 1967; Kronecker's limit formula.
- The local prime sums and the prime sum, the count, attainment: Liu, *The Rhythm of Primes* ([paper-liu-rhythm](#/paper/paper-liu-rhythm)), §§11–14 (Theorem 11.4, p. 47; Theorem 12.12, p. 57; Theorem 14.11, p. 77); Lean `New.Data.localPrimeSum`, `New.Parameters.norm_jet_minorProd_le_of_hasNormalForm`, `New.Data.exists_rpow_neg_localPrimeSumTotal_le_norm_coeff` (commit `72fead10`).
- \(\Omega\) and the cancellation of the constant: Lean `New.Parameters.bigOmega` (commit `72fead10`); see the sources of [[sizes-of-data]] and [[cm-mean-period]].
- The lemniscate example: Rubinstein, *An outline of the shortened proof* ([paper-rubinstein-outline](#/paper/paper-rubinstein-outline)), section “Complex multiplication forces divisibility by the inert primes”.
- Numbers: [the computations](#/computations?at=formal-group-valuation).
