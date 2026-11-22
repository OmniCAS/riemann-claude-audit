## Statement

Let \(N\ge1\); the sum \(\sum_\chi\) runs over all \(\varphi(N)\) [[dirichlet-character|Dirichlet characters]] modulo \(N\), and \(\sum_{a\bmod N}\) over a complete residue system.

1. **Summing over elements.** For every character \(\chi\),
\[
\sum_{a\bmod N}\chi(a)=\begin{cases}\varphi(N), & \chi=\mathbf 1_N,\\ 0, & \chi\neq\mathbf 1_N.\end{cases}
\]
2. **Summing over characters.** For every integer \(a\),
\[
\sum_{\chi\bmod N}\chi(a)=\begin{cases}\varphi(N), & a\equiv1\pmod N,\\ 0, & \text{otherwise}.\end{cases}
\]

Together they give the usual forms: for integers \(a,b\),
\[
\sum_{\chi\bmod N}\chi(a)\,\overline{\chi(b)}=\begin{cases}\varphi(N), & a\equiv b\pmod N\ \text{and}\ \gcd(ab,N)=1,\\ 0, & \text{otherwise};\end{cases}
\qquad
\sum_{a\bmod N}\chi(a)\overline{\psi(a)}=\varphi(N)\,\delta_{\chi\psi}.
\]

**Proof.** (1) If \(\chi\neq\mathbf 1_N\), take \(b\) prime to \(N\) with \(\chi(b)\neq1\); \(a\mapsto ab\) permutes the residue classes prime to \(N\), so \(S=\sum_a\chi(a)\) satisfies \(\chi(b)S=S\), hence \(S=0\). (2) In the same way, it suffices to find, for \(a\not\equiv1\) with \(\gcd(a,N)=1\), a \(\chi\) with \(\chi(a)\neq1\); this follows from the structure theorem for finite abelian groups, since on a cyclic factor the generator may take any root of unity (Mathlib expresses this condition as `HasEnoughRootsOfUnity`). If \(\gcd(a,N)>1\), every term is 0.

**Picking out a residue class.** For \(\gcd(a,N)=1\),
\[
\frac1{\varphi(N)}\sum_{\chi\bmod N}\bar\chi(a)\chi(n)=\begin{cases}1,& n\equiv a\pmod N,\\0,&\text{otherwise},\end{cases}
\qquad\text{hence}\qquad
\psi(x;N,a)=\frac1{\varphi(N)}\sum_{\chi}\bar\chi(a)\,\psi(x,\chi),
\]
where \(\psi(x;N,a)=\sum_{n\le x,\,n\equiv a}\Lambda(n)\) and \(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\) ([[twisted-chebyshev]]).

## Intuition

Arrange the characters in a \(\varphi(N)\times\varphi(N)\) character table (rows: characters; columns: residue classes prime to \(N\)). The two relations say that after division by \(\sqrt{\varphi(N)}\) this is a unitary matrix: rows are orthogonal to rows, columns to columns. So the characters are an orthogonal basis of the functions on \((\mathbb Z/N)^\times\), and “averaging over characters” is a projection: averaging over all characters picks out a single residue class, averaging over the characters of a subgroup picks out its annihilator, the intersection of their kernels ([[character-order-subgroup]]). Every character-averaging argument starts here: write the quantity to be counted as a linear combination of characters and estimate each character separately; the trivial character gives the main term and the others the error terms.

## Examples

**The character table modulo 5** (the table in [[dirichlet-character]], \(\chi_k(2)=i^k\)). The row of \(\chi_1\) sums to \(1+i-i-1=0\); the column \(n=4\) sums to \(1-1+1-1=0\); the column \(n=1\) sums to \(4=\varphi(5)\).

**Picking out \(n\equiv2\pmod 5\).** Write \(n\equiv2^m\); then \(\bar\chi_k(2)\chi_k(n)=i^{k(m-1)}\) and
\[
\frac14\sum_{k=0}^{3}i^{k(m-1)}=\begin{cases}1,&m\equiv1\pmod4,\\0,&\text{otherwise}.\end{cases}
\]
For \(n=3=2^3\): \(\tfrac14(1+i^2+i^4+i^6)=\tfrac14(1-1+1-1)=0\); for \(n=7\equiv2\) all four terms are 1 and the average is 1.

**Detecting classes modulo 8.** With the four real characters \(\mathbf 1_8,\chi_{-4},\chi_8,\chi_{-8}\), the indicator of \(n\equiv3\pmod8\) is \(\tfrac14\bigl(1-\chi_{-4}(n)-\chi_8(n)+\chi_{-8}(n)\bigr)\): at \(n=3\) it is \(\tfrac14(1+1+1+1)=1\), at \(n=5\) it is \(\tfrac14(1-1+1-1)=0\).

A numerical check of both relations for all 278 characters of modulus at most 30 is in the [Computations section](#/computations?at=functional-equations) (largest error \(4\times10^{-30}\)).

## Role in this problem

- **The level of Part I.** Summed over the powers of a primitive character \(\psi\), \(\sum_{\xi\in\langle\psi\rangle}\xi(n)\) takes only the values \(0\) and \(o\); this makes the coefficients of the [[cyclotomic-level|cyclotomic level]]'s combination \(G+\tfrac1{3o+1}\sum_{\xi\neq1}G_\xi\) explicit ([[character-order-subgroup]], [[weighted-g-lambda]]).
- **Where the weight comes from.** The weight \(\tfrac1{3o+1}\) is produced by the averaging over a host field: a set of tops has the share \(\tfrac4{3o+1}\) in one coset of a subgroup and \(\tfrac3{3o+1}\) in each of the others, and the Fourier coefficient of this distribution at a non-trivial character is \(\tfrac4{3o+1}-\tfrac3{3o+1}=\tfrac1{3o+1}\) ([[expected-shares]]) {{status:paper}}.
- **The excess identity.** §7.3 of the main-line paper uses the orthogonality of characters to compute coefficients over the Galois group of the host field: the primes in a given coset get the group order, the others zero, which turns the sum over inert primes into a combination of the \(G_\xi\) ([[averaged-inequality]]) {{status:paper}}.
- **Auxiliary primes.** Proposition 8.7 of the main-line paper detects the class of a candidate prime \(q\) modulo 8 with the four characters modulo 8 and then sums Legendre symbols over primes ([[jacobi-sums-over-primes]]) {{status:paper}}.
- **Classical background.** With the formula that picks out a residue class, \(L(1,\chi)\neq0\) ([[l-nonvanishing-re-one]]) gives infinitely many primes in arithmetic progressions ([[dirichlet-theorem-primes-ap]]).

## Common pitfalls

- **The sum must run over all characters.** Summing over the characters of a subgroup \(H\) only gives \(|H|\) times the indicator of “\(n\) lies in the annihilator of \(H\)”, which picks out a set of residue classes rather than one. For instance, modulo 5 with only the two real characters, \(\tfrac12(\chi_0+\chi_2)\) is the indicator of the quadratic residues \(\{1,4\}\) and cannot separate 1 from 4.
- **Do not drop the coprimality condition.** In the combined form, \(\gcd(ab,N)=1\) is essential: if \(a\equiv b\) but \(\gcd(a,N)>1\), the left side is 0, not \(\varphi(N)\).
- **The coefficients need enough roots of unity.** If characters may take values only in too small a ring, they do not separate residue classes; Mathlib's hypothesis `HasEnoughRootsOfUnity` is there for this, and it holds automatically for \(\mathbb C\).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): orthogonality of characters and Dirichlet's theorem.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Orthogonality.lean` (`DirichletCharacter.sum_characters_eq`, `DirichletCharacter.sum_char_inv_mul_char_eq`, `DirichletCharacter.card_eq_totient_of_hasEnoughRootsOfUnity`); `Mathlib/NumberTheory/MulChar/Basic.lean` (`MulChar.sum_eq_zero_of_ne_one`).
- Main-line paper (paper-adriazola-route) §7.3 (orthogonality in the excess identity), §7.4 (weights (7.9)), §8.6 Proposition 8.7 (the four characters modulo 8).
