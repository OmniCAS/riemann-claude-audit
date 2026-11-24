## Statement

The host conditions (E5), (E6) ([[host-conditions]]) ask that at every scale \(x\) of a window, the twisted characters \(\chi=\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\) (\(\xi\) running over the characters modulo \(M\), \((i,j)\ne(0,0)\)) satisfy
\[
|\widehat G_\chi(x)|\le x^{1/2+\varepsilon},\qquad\Bigl|\frac{L'}L(1,\chi)\Bigr|\le4\log x .
\]
For a single character such bounds are as strong as GRH. This is where the proof route turns an unconditional statement on average into a pointwise statement for one chosen pair of primes, and it is called **load-bearing point (A)**.

Proposition. These bounds come from the existence of good pairs (GP) ([[existence-of-good-pairs]]), and the proof of (GP) uses only the following six classical inputs; each has a proof in the Lean code and none is assumed.

(I1) The estimates of Chebyshev and Mertens: \(\psi(u)\le c_0u\) and \(\sum_{n\le u}\Lambda(n)/n=\log u+O(1)\). Used for the coefficients in the mean square ([[quadratic-twist-families]]) and for crude bounds of \(L'/L(1)\).

(I2) The zero-free region for a fixed modulus with the Landau–Page theorem: there is \(c>0\) such that if a character \(\chi\) modulo \(q\) has \(L(s,\chi)=0\) with \(\operatorname{Re}s\ge1-c/\log(q(|\operatorname{Im}s|+2))\), then \(\chi\) is real and non-principal, \(s\) is a real simple zero, and such a pair \((\chi,s)\) is unique modulo \(q\) ([[exceptional-zero-landau-page]]). Used for "at most one bad \(s\)" ([[jacobi-sums-over-primes]]) and at the thin scales ([[real-box-thin-scale]]).

(I3) An effective lower bound \(1-\beta\ge c/q\) for real zeros. The code proves the full Siegel theorem \(1-\beta\ge c(\varepsilon')q^{-\varepsilon'}\) but uses it only at \(\varepsilon'=1\), where the bound is elementary and effective ([[siegel-theorem]]). Used for the size \(|P|\ge U^{9/10}\) of the sets of candidates.

(I4) The prime number theorem in progressions to large moduli, in relative form ([[dev-pnt-relative-error]]). Used for the sums of Legendre symbols over the candidates in both stages; in the second stage, \(\log d>\tfrac12z'\) and \(\log m_0\le4z\) give \(\log d/\log m_0>\tfrac18(\log Y)^2\) (in fact \(\log m_0\approx\log q+z\), and the ratio is between about \(\tfrac14\) and \(\tfrac23\) times \((\log Y)^2\)), and only it can handle such a ratio.

(I5) Zero density for boxes: at most \(CQ^{1/4}\) primitive characters of conductor at most \(Q\) have a zero in \(\operatorname{Re}s>1-\tfrac1{400}\), \(|\operatorname{Im}s|\le Q\) ([[zero-density-box]]). Used to exclude the few candidates without a box.

(I6) The prime number theorem for a single character (error \(\exp(-c\log u/(\lambda+\sqrt{\log u}))\) without an exceptional zero), Perron's formula, and Landau's lemma for \(L'/L\) in a zero-free region. Used for the tail beyond \(Z=Y^{400K}\) ([[tail-and-log-derivative]]) and at the thin scales.

In the numbering (C1)–(C8) of the classical inputs used throughout the book: (I1) is (C1) together with Mertens' estimate, which follows from it; (I2) is (C3) together with the classical zero-free region in (C2); (I3) corresponds to (C8), the distance of a real zero from \(1\), where (C8) gives the stronger bound; (I4) is (C7); (I5) is (C5); (I6) is (C2) with (C4). (C6), the count of primes congruent to \(3\) modulo \(8\), gives the size of the sets of candidates in the written argument; in the code this step is done by (I3) and (I4).

## Proof

Where the bound comes from. Take \(Z=Y^{400K}\) and write \(\widehat G_\chi(y)=-S_Z(y)-y\,t_\chi(Z)\). The first term is a sum of length \(Z\); as \(q\) runs over a set of primes whose logarithms are a power of \(Y\), the signs \((\tfrac nq)\) (\(n\le Z\)) behave like independent random signs, the mean square equals the diagonal sum \(O(y\log y)\), and so \(|S_Z(y)|\le\tfrac12y^{1/2+\varepsilon/2}\) for all but very few \(q\), simultaneously for all \(y\) in \([Y,Y^K]\) ([[mean-square-prime-family]]). The cancellation of the off-diagonal terms becomes, through quadratic reciprocity, a statement on primes in progressions to moduli \(m_0s\ll q\), handled by (I2)–(I4). The second term is controlled by a zero-free box of height comparable to the conductor, \(Y^K|t_\chi(Z)|\le Y^\varepsilon\), and the box holds for all but \(CU^{3/8}\) candidates, by (I5). The second prime \(d\) is chosen by the same argument ([[engine-theorem]]). The constant \(4\) comes from Landau's lemma in the box, where \(\varepsilon<\tfrac1{52}\) is used (\(\varepsilon<\tfrac1{50}\) would do).

Where the window is used. (GP) gives bounds only on the finite range \(Y\le y\le Y^K\), and this is enough: the host is built at a scale \(x\) of a window, with a pair satisfying \(x^{1/J}\le Y\le x\), that is \(x\in[Y,Y^J]\), so \(K=J\) suffices. One pair serves the whole window: (GP) gives a pair \((q,d)\) at \(Y'=X^{1/J}\), (V) gives a window \([Y,Y^2]\subseteq[Y',X^{1/2}]\) depending on this pair, and every \(x\le X\) of the window lies in \([Y',Y'^J]\) ([[window-pair]]). In the middle range \((x,\tfrac13e^{x^{\varepsilon/3}})\) no host condition asks for square-root cancellation: (E5) is at the single point \(x\), and the thin-scale condition on \(y\ge\tfrac13e^{x^{\varepsilon/3}}\) asks only for a bound \(e^{-cx^{\varepsilon/8}}y\).

No circularity. The proof of (GP) uses neither (ZF), (ZF*), RH, GRH, nor the \(\text{Ш}\) window bound (V), nor the host conditions, nor any literature input of the geometric part; \(\psi\) enters only through its conductor \(M\). In Lean the existence of good pairs is a theorem with no hypotheses, and the supply of hosts uses it together with (V) {{status:code-review}}. As for zeros, the proof uses only the classical region of (I2) and the count of (I5): the boxes are proved for most candidates, not assumed for any single character, and zeros near \(\operatorname{Re}s=\tfrac12\) never appear. (V) is stated for every window pair, so the choice of the pair and (V) do not depend on each other. Nor is this GRH: for a fixed \(\chi\) the statement covers only \(y\le Y^K\), while the logarithm of the conductor is a power of \(Y\); it says nothing as \(y\to\infty\).

Points for scrutiny. (I2)–(I6) each have a proof in Lean, and the written proofs have not been compared line by line with the Lean proofs; (I4) is the weakest of them, not found in the literature in this exact form ([[dev-pnt-relative-error]]). The code and the written argument differ in the construction: the written argument's first stage uses (I2) and the prime number theorem for single characters, while in the code both stages go through the same engine with (I4); the constant in (P2) is \(401c_0K\log Y\) in the written argument and \(4\log y\) in the code {{status:code-review}}.

## Example

Orders of magnitude. Take \(\varepsilon=\tfrac1{53}\) and \(Y=e^{10^5}\): \(z=Y^{\varepsilon/5}=e^{10^5/265}\approx10^{164}\), so \(q\) has about \(10^{164}\) digits, and \(\log d\approx z(\log Y)^2\approx10^{174}\). The conductor \(f\) has \(\log\log f\approx400\), while the \(y\) to be bounded have \(\log y\le10^5K\), that is \(y\le(\log f)^{250K}\). Under GRH, \(|\widehat G_\chi(y)|\ll y^{1/2}\log f\approx y^{1/2}e^{400}\), while \(y^{\varepsilon/2}\ge e^{943}\) for \(y\ge Y\), so (P2) follows from GRH; without GRH, present methods do not give it for such a single character.

Computations at small parameters can only show the mechanism: the ratio of the mean square to the diagonal sum is close to \(1\), large values are very rare ([[mean-square-prime-family]]), and the truncated sums are of size \(\sqrt{y\log y}\) ([[existence-of-good-pairs]]). See [the computations](#/computations?at=aux-pairs).

## Role in this problem

Load-bearing point (A) pushes the contribution of the characters that are not kept, in the [[core-inequality|core inequality]] for \(G_\Lambda\), down to \(x^{1/2+O(\varepsilon)}\): after averaging over the table, what remains besides the powers of \(\psi\) are exactly these twisted characters ([[host-conditions]]). Together with the \(\text{Ш}\) window bound on the geometric side ([[sha-window-bound-v]]) it is one of the two inputs of the supply of hosts ([[supply-theorem]]); the first is an averaging argument of classical analytic number theory, the second is the route's own deep statement. The route claims that the two together imply (ZF); this page shows only that the first depends neither on the second nor on the conclusion to be proved.

## Sources

- paper-adriazola-route §8.1 (the statements of the classical inputs (C1)–(C8)), the last paragraph of §8 (in the second stage the ratio of \(\log d\) to \(\log m_0\) gives the saving \(\exp(-c\log^2Y)\), and there the argument leaves the range of (C2), (C3) and uses (C7)), §10 ((C7) is the weakest input).
- paper-rubinstein-zeta §I.6 ("is this circular?" after Estimate B), §III.1 remark (1) after Theorem III.1.1 (no circularity: the square root is the mean-square size over \(q\)).
- paper-jaswal-zenodo §3.8 (the structure of the proof of PairEx and the analytic inputs it uses).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/MeanSquareBounds/pairEx.lean` (`QH.pairEx`, without hypotheses); `Development/AutomorphicArithmetic/CharacterBoxes/PairGood.lean` (`PairEx`); `Development/AutomorphicArithmetic/CharacterBoxes/WinPairs.lean` (`winPairs`); `Development/AutomorphicArithmetic/ShortNorms/supplyOfAdmOf.lean` (calls `winPairs` with `QH.pairEx` and (V)); `Formalism/LandauZeroFreeBounds/NoZeroComplex.lean` (`zFRDirichlet`); `Formalism/LandauZeroFreeBounds/FinalSiegel.lean` (`siegelLower`); `Formalism/LandauZeroFreeBounds/SiegelWalfiszAPOfSiegelLower.lean` (`excBound`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTFinal.lean` (`pnt_progressions_relative_weak_holds`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean` (`zero_density_box`).
