## Statement

The exception in the [[zero-free-region-dirichlet|zero-free region]] concerned a single function. There is still at most one exception when a whole range of conductors is considered. There is an absolute effective \(c_0>0\) such that for every \(Q\ge3\), at most one primitive, real, non-principal character \(\chi_E\) of conductor at most \(Q\) has a real zero in
\[
1-\frac{c_0}{\log Q}<\beta<1.
\]
If present, that zero, denoted \(\beta_E\), is simple. Uniqueness is for primitive characters. Several functions induced from one primitive character share the zero.

An **exceptional zero** is a real zero in such a specified interval near the right edge. The constant and conductor scale determine which zeros qualify. A zero in the interval for one \(Q\) may fall outside for a larger \(Q\). The constant \(c_0\) can be chosen small enough to fit within the [[zero-free-region-dirichlet|zero-free region]] for an individual function.

For a given \(Q\) the theorem neither identifies a candidate conductor nor requires it to equal \(Q\). If none of a collection of moduli is divisible by the candidate conductor, none of their characters is induced from it. The corresponding zero term can be omitted for that collection without knowing the zero's distance from \(1\).

## Proof

Suppose there are two distinct candidates \(\chi_1,\chi_2\). Their product is non-principal when taken modulo the least common multiple of their conductors. Form
\[
F(s)=\zeta(s)L(s,\chi_1)L(s,\chi_2)L(s,\chi_1\chi_2).
\]
The Dirichlet coefficients of its negative logarithmic derivative are \(\Lambda(n)(1+\chi_1(n))(1+\chi_2(n))\), all nonnegative. This also holds at integers dividing a conductor, since the product character is evaluated pointwise. Only \(\zeta\) has a pole at \(1\). In the real logarithmic-derivative expansion for \(1<\sigma\le2\), retain the two proposed zeros and discard the other nonpositive terms to obtain
\[
0\le-\frac{F'}{F}(\sigma)
\le\frac1{\sigma-1}-\frac1{\sigma-\beta_1}
-\frac1{\sigma-\beta_2}+C\log Q.
\]
The product character has conductor at most \(Q^2\), so \(C\) is absolute. Set \(\sigma=1+u/\log Q\), with \(u>0\) sufficiently small. For \(c_0\le u/4\), the right side divided by \(\log Q\) is at most \(1/u-2/(u+u/4)+C=-3/(5u)+C<0\). This excludes two candidates. Simplicity for a single character is part of the [[zero-free-region-dirichlet|zero-free region]].

## Examples

Take the non-principal real characters \(\chi_1,\chi_2\) modulo \(3\) and \(4\). At \(n=5,7,13\), the pairs of character values are \((-1,1)\), \((1,-1)\), and \((1,1)\). The coefficients of the negative logarithmic derivative are \(0,0,4\log13\), respectively. At \(n=3\) the values are \(0,-1\), so its coefficient is again \(0\). For the numerical comparison in the proof, if both distances from \(1\) are at most \((\sigma-1)/4\), each zero contributes a negative term of magnitude at least \(4/(5(\sigma-1))\). Subtracting the single pole's contribution still leaves \(3/(5(\sigma-1))\) in their favour.

In a truncated explicit formula the zero can affect only moduli \(q\) divisible by the exceptional conductor. Write \(\chi_E\) for the character induced to modulus \(q\). Its residue in the negative logarithmic derivative is \(-1\), so its contribution to \(\psi(x;q,a)\) is
\[
-\frac{\chi_E(a)}{\varphi(q)}\frac{x^{\beta_E}}{\beta_E}.
\]
On invertible classes the value is \(1\) or \(-1\), each equally often. The correction reduces the count in half of the classes and increases it by the same amount in the other half. Summing over all invertible classes cancels it exactly. Uniqueness across moduli concentrates the potential bias in a single orthogonal component.

## Role in this problem

[[grh-dirichlet|GRH]] would rule out the exception in this interval near \(1\). Unconditional estimates keep the single candidate and account for its contribution to prime sums. The code never meets it: its prime counts with an error term concern a fixed modulus, or the moduli \(M_0^k\) with \(4\mid M_0\) and \(k\ge2\) (Theorem 3 of [[existence-of-data]]); a real character modulo \(M_0^k\) factors through \(M_0^2\), since every unit \(\equiv1\pmod{M_0^2}\) is a square modulo \(M_0^k\) ([[character-order-subgroup]]). So only the finitely many real characters modulo \(M_0^2\) occur, a zero-free disc about \(s=1\) holds uniformly in \(k\), and Newman's contour method on the boundary of this disc gives the theorem. The book's proof of the same Theorem 3 does meet it: it goes through the [[siegel-walfisz|Siegel–Walfisz theorem]], whose proof keeps the possible exceptional zero and absorbs it with [[siegel-theorem|Siegel's theorem]]. Real zeros of the twists \(L(s,\xi\chi_d)\) close to \(1\) are avoided, with all other zeros in a box, by the [[choice-of-d]].

## Sources

Landau 1918. Page 1935. Davenport 2000. Lean, commit `72fead10`: `New.factorsThrough_sq_of_sq_eq_one`, `New.eventually_norm_logDeriv_entireL_le_near_one` and `New.exists_prime_modEq_one_log_mem` in `Lib/Analytic/Primes.lean`.
