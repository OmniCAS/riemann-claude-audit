## Statement

Let \(N\ge1\). Below, \(\sum_\chi\) runs over all \(\varphi(N)\) [[dirichlet-character|Dirichlet characters]] modulo \(N\), and \(\sum_{a\bmod N}\) over a complete system of residues.

The **orthogonality relations** are the following two identities. For every character \(\chi\),
\[
\sum_{a\bmod N}\chi(a)=\begin{cases}\varphi(N), & \chi=\mathbf 1_N,\\ 0, & \chi\neq\mathbf 1_N;\end{cases}
\]
for every integer \(a\),
\[
\sum_{\chi}\chi(a)=\begin{cases}\varphi(N), & a\equiv1\pmod N,\\ 0, & \text{otherwise}.\end{cases}
\]

Applying the first identity to \(\chi\bar\psi\) and the second to \(ab^{-1}\) gives the forms used in practice: for characters \(\chi,\psi\) and integers \(a,b\),
\[
\sum_{a\bmod N}\chi(a)\overline{\psi(a)}=\varphi(N)\,\delta_{\chi\psi},
\qquad
\sum_{\chi}\chi(a)\overline{\chi(b)}=\begin{cases}\varphi(N), & a\equiv b\pmod N\ \text{and}\ \gcd(ab,N)=1,\\ 0, & \text{otherwise}.\end{cases}
\]
In particular, for \(\gcd(a,N)=1\) the function \(n\mapsto\varphi(N)^{-1}\sum_\chi\bar\chi(a)\chi(n)\) is the indicator function of the residue class \(n\equiv a\pmod N\). If \(\gcd(a,N)>1\), the sum vanishes identically and picks out nothing.

## Proof

First identity: if \(\chi\neq\mathbf 1_N\), choose \(b\) prime to \(N\) with \(\chi(b)\neq1\). Multiplication by \(b\) permutes the residue classes prime to \(N\), so \(S=\sum_a\chi(a)\) satisfies \(\chi(b)S=S\), whence \(S=0\). For \(\chi=\mathbf 1_N\) the sum counts the residue classes prime to \(N\).

Second identity: if \(\gcd(a,N)>1\), every term is \(0\); if \(a\equiv1\), every term is \(1\). In the remaining case \(a\) is a unit with \(a\not\equiv1\), and it suffices to find one character \(\psi\) with \(\psi(a)\neq1\): since \(\chi\mapsto\psi\chi\) permutes the characters, \(T=\sum_\chi\chi(a)\) satisfies \(\psi(a)T=T\), whence \(T=0\). Such a \(\psi\) exists because characters separate the elements of a finite abelian group. Write \((\mathbb Z/N\mathbb Z)^\times\) as a direct product of cyclic groups \(\langle g_1\rangle\times\dots\times\langle g_r\rangle\), where \(g_j\) has order \(m_j\), and write \(a=\prod g_j^{k_j}\); since \(a\neq1\), some \(j\) has \(m_j\nmid k_j\). Put \(\psi(g_j)=e^{2\pi i/m_j}\) and let \(\psi\) be \(1\) on the other generators; then \(\psi(a)=e^{2\pi ik_j/m_j}\neq1\).

## Intuition

Arrange the characters in a \(\varphi(N)\times\varphi(N)\) character table, with the characters as rows and the residue classes prime to \(N\) as columns. The two relations say that after division by \(\sqrt{\varphi(N)}\) this is a unitary matrix: the rows are orthogonal, and so are the columns. So the characters form an orthogonal basis of the space of functions on \((\mathbb Z/N\mathbb Z)^\times\), and a weighted average over characters is a projection onto a coordinate.

Every argument by averaging over characters follows the same pattern: first write the quantity to be counted, using orthogonality, as a linear combination of characters, then estimate each character separately. The principal character gives the main term, the other characters give the error terms, and the size of the error terms is governed by the corresponding \(L\)-functions. Averaging over only some of the characters picks out not one residue class but a union of classes (see [[character-order-subgroup]]).

## Examples

The character table modulo \(5\) is given in [[dirichlet-character]], with \(\chi_k(2)=i^k\). The row of \(\chi_1\) sums to \(1+i-i-1=0\); the column \(n=4\) sums to \(1-1+1-1=0\); the column \(n=1\) sums to \(4=\varphi(5)\).

Picking out \(n\equiv2\pmod5\): writing \(n\equiv2^m\), we have \(\bar\chi_k(2)\chi_k(n)=i^{k(m-1)}\), and
\[
\frac14\sum_{k=0}^{3}i^{k(m-1)}=\begin{cases}1,&m\equiv1\pmod4,\\0,&\text{otherwise}.\end{cases}
\]
For \(n=3=2^3\) the average is \(\tfrac14(1+i^2+i^4+i^6)=0\); for \(n=7\equiv2\) all four terms are \(1\) and the average is \(1\).

Modulus \(8\). With the four real characters of [[dirichlet-character]], the indicator function of \(n\equiv3\pmod8\) is
\[
\tfrac14\bigl(\mathbf 1_8(n)-\chi_{-4}(n)-\chi_8(n)+\chi_{-8}(n)\bigr),
\]
the coefficients being \(\bar\chi(3)\). At \(n=3\) it equals \(\tfrac14(1+1+1+1)=1\), at \(n=5\) it equals \(\tfrac14(1-1+1-1)=0\), and at even \(n\) all four terms vanish. Writing the constant \(1\) instead of \(\mathbf 1_8(n)\) would give \(\tfrac14\) at even integers.

For all \(278\) characters of modulus at most \(30\), a numerical check of both relations is in the [computations](#/computations?at=functional-equations).

## Role in this problem

Let \(\Lambda\) be the [[von-mangoldt-function|von Mangoldt function]], \(\psi(x;N,a)=\sum_{n\le x,\ n\equiv a\ (\mathrm{mod}\ N)}\Lambda(n)\) and \(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\) ([[twisted-chebyshev]]). For \(\gcd(a,N)=1\), orthogonality gives
\[
\psi(x;N,a)=\frac1{\varphi(N)}\sum_{\chi}\bar\chi(a)\,\psi(x,\chi).
\]
The principal character contributes the main term \(x/\varphi(N)\), and the contributions of the other characters are governed by the zeros of \(L(s,\chi)\). Thus \(L(1,\chi)\neq0\) ([[l-nonvanishing-re-one]]) implies that arithmetic progressions contain infinitely many primes ([[dirichlet-theorem-primes-ap]]), and the generalised Riemann Hypothesis implies a square-root error term for the count of primes in these progressions ([[grh-dirichlet]]).

The main line uses orthogonality to restrict a prime sum to one residue class. The weight of the [[one-sided-criterion]] is \(\lambda_q(n)=\Lambda(n)(1-\chi_d(n))\) on \(n\equiv1\pmod q\), with \(\chi_d=(\cdot/d)\); since \(\sum_\psi\psi(n)\) is \(\varphi(q)\) for \(n\equiv1\) and \(0\) otherwise,
\[
\lambda_q(n)=\frac1{\varphi(q)}\sum_{\psi\bmod q}\bigl(\psi(n)-\psi\chi_d(n)\bigr)\Lambda(n)
\]
(Lemma 4 there). So every character modulo \(q\) enters the transform of the remainder with the same weight, and the zeros of all the \(L(s,\psi)\) give residues of the same sign. Orthogonality is also used in [[dirichlet-theta-series]]: the Fourier coefficient of a character \(\chi\) at \(0\) vanishes.

## Sources

- Davenport 2000: orthogonality of characters and Dirichlet's theorem.
- Ireland–Rosen 1990: characters of finite abelian groups.
- Lean, commit `72fead10`: `New.LSeries_lambdaKResidueClass_eq_add_logDerivMean` in `New/Reduction/Zeros/PrimeError.lean` (the expansion of \(\lambda_q\) by characters).
