## Statement

Write \(\sigma_0=1-\tfrac1{400}\). The **box** of height \(Q\) is the region \(\operatorname{Re}s>\sigma_0\), \(|\operatorname{Im}s|\le Q\).

Theorem 1 (zero density for boxes). There is a constant \(C\) such that for every \(Q\ge3\) at most \(CQ^{1/4}\) primitive characters \(\chi\) of conductor at most \(Q\) have \(L(s,\chi)\) vanishing somewhere in the box of height \(Q\).

Corollary 2 (counting bad primes). Let \(Q\ge3\), \(F>0\), and let \(B\) be a set of primes, each \(q>F\), such that for each \(q\in B\) some primitive character of conductor \(fq\le Q\) with \(f\le F\) has its \(L\)-function vanishing in the box of height \(Q\). Then \(|B|\le CQ^{1/4}\).

Theorem 1 is a deliberately crude zero-density estimate. The classical zero-density theorem gives, for \(\tfrac45\le\sigma\le1\), \(O\bigl((Q^2T)^{5(1-\sigma)/2}\log^{14}(QT)\bigr)\) zeros in \(\operatorname{Re}s\ge\sigma\), \(|\operatorname{Im}s|\le T\) for all primitive characters of conductor at most \(Q\) together ([[zero-density-estimates]]); with \(\sigma=\sigma_0\) and \(T=Q\) this is \(O(Q^{3/160}\log^{14}Q)\), far better than \(Q^{1/4}\). The route needs only a bound \(CQ^a\) with exponent \(a<\tfrac35\) (see "Role" below), and proves this weaker version, whose proof is much shorter, itself.

## Proof

At most one character has conductor \(1\); consider those of conductor \(f\ge2\). Put \(q_0=\lceil Q\rceil\), \(Y=q_0^4\), \(J=8(\lfloor\log_2q_0\rfloor+1)\) and \(N=2^J\ge q_0^8\). For each \(\chi\) with a zero in the box fix one such zero \(\rho_\chi=\beta_\chi+i\gamma_\chi\).

Step 1, detection. By Proposition 3 of [[mollifier-method]], for each \(\chi\) there is \(0\le j<J\) with, at \(U=Y2^j\),
\[
\Bigl|\sum_{U<n\le2U}a(n)\chi(n)n^{-\rho_\chi}\Bigr|\ge\frac1{2J}.
\]

Step 2, counting for a fixed \(j\). Let \(T_j\) be the set of characters belonging to \(j\). Put \(b_n=a(n)n^{-\sigma_0}\) and \(v_\chi(n)=\overline{\chi(n)}\,n^{\sigma_0-\overline{\rho_\chi}}\) (\(U<n\le2U\)), so that the sum above is \(\langle b,v_\chi\rangle\). By Theorem 2 of [[large-sieve]],
\[
\frac{|T_j|}{4J^2}\le\sum_{\chi\in T_j}|\langle b,v_\chi\rangle|^2\le\|b\|^2\max_\chi\sum_{\chi'\in T_j}|\langle v_\chi,v_{\chi'}\rangle| .
\]
The diagonal terms are \(\langle v_\chi,v_\chi\rangle=\sum_nn^{2(\sigma_0-\beta_\chi)}\le U\). An off-diagonal term is \(\sum_n\overline{\chi(n)}\chi'(n)n^{-w}\) with \(w=\overline{\rho_\chi}+\rho_{\chi'}-2\sigma_0\), \(\operatorname{Re}w>0\) and \(|w|\le2+2Q\); by Lemma 4 of that page it is at most \(2Q^2(3+2Q)\le6Q^3\).

Step 3, the coefficients. By the divisor bound (with \(\delta=\tfrac1{200}\)), \(\|b\|^2=\sum_{U<n\le2U}|a(n)|^2n^{-2\sigma_0}\le C_1U^{-197/200}\).

Step 4, together. \(|T_j|/(4J^2)\le C_1U^{-197/200}(U+6Q^3|T_j|)\). Since \(U\ge Y\ge Q^4\), for large \(Q\) we have \(6C_1Q^3U^{-197/200}\le1/(8J^2)\), and this term moves to the left: \(|T_j|\le8C_1J^2U^{3/200}\). Now \(U\le Y2^J\le256q_0^{12}\), so \(U^{3/200}=O(Q^{0.18})\). Summing over \(j<J\), the total is at most \(1+O(J^3Q^{0.18})\le CQ^{1/4}\).

Corollary 2. For each \(q\in B\) fix such a character \(\psi_q\), of conductor \(f_qq\). If \(\psi_q=\psi_{q'}\), then \(f_qq=f_{q'}q'\) and \(q\mid f_{q'}q'\); since \(f_{q'}\le F<q\), \(q\mid q'\) and \(q=q'\). So \(q\mapsto\psi_q\) is injective, and \(|B|\) is at most the number of Theorem 1.

## Example

Take \(Q=10^6\): \(q_0=10^6\), \(\lfloor\log_2q_0\rfloor=19\), \(J=160\), \(N=2^{160}\approx1.46\cdot10^{48}\), the mollifier has length \(Y=10^{24}\), and the dyadic blocks cover \((10^{24},1.46\cdot10^{72}]\). The numerical constants of the proof do not yet bite at such \(Q\); the statement is asymptotic.

The box itself can be checked directly for small conductors: all \(37\) non-trivial primitive characters of modulus \(3\) to \(13\) (and \(\zeta\)) have no zero in the much wider region \([0.51,3]\times[-30,30]\) ([the computations](#/computations?at=zero-free-boxes)). Theorem 1 says that even where the conductors are enormous, the exceptions are very few.

## Role in this problem

In [[engine-theorem]] the candidate primes \(q\) lie in \((\sqrt U,U]\), and the twist \(\xi(\tfrac\cdot q)\) has conductor \(f_\xi q\le FU\) with \(f_\xi\le F\le\sqrt U<q\). Corollary 2 with \(Q=FU\) shows that at most \(C(FU)^{1/4}\le CU^{3/8}\) primes \(q\) give some twist a zero in the box of height \(FU\); since there are at least \(U^{9/10}\) candidates ([[jacobi-sums-over-primes]]), these "bad" primes form a tiny proportion. All that is used is that few characters have a zero in the box; no zero-free region is assumed for any single character.

## Sources

- Montgomery 1971 (the zero-density theorem, Theorem 12.2).
- paper-adriazola-route §8.1 (C5), §8.8 Proposition 8.9 (counting the candidates without a box).
- paper-rubinstein-zeta §III.1: (Q3), Step 6 of the proof of Theorem III.1.1.
- alpoge-lean-archive: `Formalism/GL3MeanSquares/ZeroDensityBox.lean` (`ZeroDensityBox`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZDefs.lean` (`Detect`, `BlockCount`, `Num`, `FinalOf`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean` (`zero_density_box`); `Development/AutomorphicArithmetic/MeanSquareBounds/CountBadCore.lean` (`count_bad_core`); `Development/AutomorphicArithmetic/MeanSquareBounds/CountBad.lean` (`count_bad`).
