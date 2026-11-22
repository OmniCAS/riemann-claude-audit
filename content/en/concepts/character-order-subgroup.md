## Content

**Order.** The **order** \(o=o(\psi)\) of a [[dirichlet-character|Dirichlet character]] \(\psi\) modulo \(N\) is the least positive integer with \(\psi^o=\mathbf 1_N\). Since the group of characters modulo \(N\) is finite, \(o\) exists, and it divides the exponent of \((\mathbb Z/N)^\times\), hence \(\varphi(N)\). For \(\gcd(n,N)=1\), \(\psi(n)\) is an \(o\)-th root of unity, and the image of \(\psi\) is exactly the group \(\mu_o\) of all \(o\)-th roots of unity (the image is a finite subgroup of \(\mathbb C^\times\), hence cyclic, and its order is the order of \(\psi\)). Only the trivial character has order 1; the characters of order 2 are the non-trivial real characters.

**The subgroup it generates.** \(\langle\psi\rangle=\{\mathbf 1_N,\psi,\psi^2,\dots,\psi^{o-1}\}\) is cyclic of order \(o\) and closed under inversion, `i.e`. complex conjugation: \(\bar\psi=\psi^{o-1}\).

**Orthogonality on the subgroup.** For \(\gcd(n,N)=1\) put \(z=\psi(n)\in\mu_o\); then
\[
\sum_{\xi\in\langle\psi\rangle}\xi(n)=\sum_{j=0}^{o-1}z^j=\begin{cases}o,& \psi(n)=1,\\ 0,&\psi(n)\neq1,\end{cases}
\]
because for \(z\neq1\) the geometric sum is \((z^o-1)/(z-1)=0\); for \(\gcd(n,N)>1\) every term is 0. In other words, \(\tfrac1o\sum_{\xi\in\langle\psi\rangle}\xi\) is the indicator of the kernel \(\ker\psi\), and \(\langle\psi\rangle\) consists exactly of the characters trivial on \(\ker\psi\) (the annihilator of \(\ker\psi\), of order \([(\mathbb Z/N)^\times:\ker\psi]=o\)). This is the form of the [[character-orthogonality|orthogonality relations]] on a subgroup.

**Conductors of powers.** The [[primitive-character-conductor|conductor]] of \(\psi^j\) divides that of \(\psi\) (Mathlib's `DirichletCharacter.conductor_pow_dvd`), and it can be strictly smaller: even if \(\psi\) is primitive, its powers need not be. So Part I uses not \(\langle\psi\rangle\) itself but
\[
K_\psi=\{\text{the primitive characters inducing }\psi^j:\ 0\le j<o\},
\]
which contains the trivial character (modulo 1) and is closed under conjugation.

## Intuition

\(\langle\psi\rangle\) is the smallest family of characters that contains \(\psi\) and is closed under products and inverses. Averaging over it sees only whether \(\psi(n)=1\), that is, which coset of \(\ker\psi\) contains \(n\). On the side of L-functions, closure under conjugation makes \(\sum_\xi G_\xi\) real: a zero \(\rho\) of \(L(s,\psi)\) corresponds to the zero \(\bar\rho\) of \(L(s,\bar\psi)\), and the two come in pairs.

## Examples

**Modulo 7, order 3.** 3 generates \((\mathbb Z/7)^\times\): \(3^1=3,\,3^2=2,\,3^3=6,\,3^4=4,\,3^5=5,\,3^6=1\). Put \(\psi(3)=\omega=e^{2\pi i/3}\); then
\[
\psi(1)=1,\quad\psi(3)=\omega,\quad\psi(2)=\omega^2,\quad\psi(6)=1,\quad\psi(4)=\omega,\quad\psi(5)=\omega^2 .
\]
The order is \(o=3\) and \(\ker\psi=\{1,6\}\), which are exactly the non-zero cubes modulo 7 (\(1^3=1,\ 3^3\equiv6\)). So \(\sum_{\xi\in\langle\psi\rangle}\xi(n)=3\) for \(n\equiv\pm1\pmod7\) and 0 otherwise.

This gives the coefficients of the [[cyclotomic-level|cyclotomic level]]. With the weight \(w=\tfrac1{3o+1}=\tfrac1{10}\), the coefficient of \(\Lambda(n)(x/n-1)\) in the combination \(G+w(G_\psi+G_{\psi^2})\) is \(1+w\sum_{\xi\neq1}\operatorname{Re}\xi(n)\):
\[
1+\tfrac{2}{10}=\tfrac65\ \ (n\equiv\pm1),\qquad 1-\tfrac1{10}=\tfrac9{10}\ \ (\text{other }n\text{ prime to }7),\qquad 1\ \ (n=7^k).
\]
In general \(|\sum_{\xi\neq1}\operatorname{Re}\xi(n)|\le o-1\) and \(w(o-1)<\tfrac13\), so the coefficients always exceed \(\tfrac23\).

**Modulo 9, order 6: powers need not be primitive.** 2 generates \((\mathbb Z/9)^\times\) (\(2,4,8,7,5,1\)). Put \(\psi(2)=e^{2\pi i/6}\), a primitive character of order 6. \(\psi^j\) is trivial on the kernel \(\{1,4,7\}\) (\(n\equiv1\pmod3\)) if and only if \(\psi^j(4)=e^{2\pi i\cdot2j/6}=1\), `i.e`. \(3\mid j\). So \(\psi^3\) is induced by the character \(\chi_{-3}\) modulo 3 (conductor 3), \(\psi^0\) has conductor 1, and the other four powers have conductor 9:
\[
K_\psi=\{\mathbf 1_1,\ \psi,\ \psi^2,\ \chi_{-3},\ \psi^4,\ \psi^5\},\qquad\text{conductors }1,9,9,3,9,9 .
\]

## Role in this problem

- **The cyclotomic level.** For a primitive character \(\psi\), the development's `Level.cyc` takes for \(K\) the primitive characters induced by the members of \(\langle\chi_\psi\rangle\), \(o=|\langle\psi\rangle|\), no special character, so that every non-trivial character has weight \((3o+1)^{-1}\) ([[cyclotomic-level]], [[level]]) {{status:code-review}}. For this combination the windowed Landau criterion excludes zeros in \(\operatorname{Re}s>\theta\) for all L-functions of \(K_\psi\) at once, including \(\psi\) itself and \(\zeta\) ([[windowed-landau-criterion]]) {{status:paper}}.
- **The \(o\) in the weight.** The Galois group of the host field \(E\) contains a part of the same order as \(\langle\psi\rangle\): for the field \(E\) constructed in Proposition 9.5 of the main-line paper, the characters trivial on the 2-power cyclotomic part are exactly the \(4o\) characters \(\xi(\cdot/q)^i(\cdot/d)^j\) (\(\xi\in\langle\psi\rangle\), \(i,j\in\{0,1\}\)) ([[host-field-existence]], [[twist-form]]) {{status:paper}}; the weight \(\tfrac1{3o+1}\) is a Fourier coefficient of a distribution on this group ([[character-orthogonality]]).
- **Why not \(\psi\) alone.** The input of the windowed criterion is an average over a host field, and the average automatically brings in all members of \(\langle\psi\rangle\); only with all of them in the level does one get a combination that can be bounded from above ([[weighted-g-lambda]]).

## Common pitfalls

- **\(\langle\psi\rangle\) and \(K_\psi\) are different.** The members of \(\langle\psi\rangle\) are characters modulo \(N\), those of \(K_\psi\) are primitive characters modulo their own conductors. On \(n\) prime to \(N\) they take the same values, so the orthogonality relation on the subgroup applies directly; on \(n\) sharing a factor with \(N\) they can differ. For instance, with \(N=45\) and \(\psi=\psi_9\chi_5\) (\(\psi_9\) the character of order 6 modulo 9 above, \(\chi_5=(\cdot/5)\)), \(\psi\) is primitive of order 6, while \(\psi^2=\psi_9^2\mathbf 1_5\) is induced from modulus 9: as a character modulo 45, \(\psi^2(5)=0\), but the member \(\psi_9^2\) of \(K_\psi\) is non-zero at 5.
- **Positive coefficients are not what the criterion needs.** The coefficients computed above always exceed \(\tfrac23\), but the windowed Landau criterion uses only that residues at real zeros are positive, not the sign of the coefficients ([[which-positivity-is-used]]).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): structure of the character group.
- Mathlib (pinned version, tag v4.33.1): `Mathlib/NumberTheory/MulChar/Basic.lean` (`MulChar.orderOf_pos`, `MulChar.pow_card_eq_one`); `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter.conductor_pow_dvd`).
- Main-line paper (paper-adriazola-route) §7.4 (the combination (7.9) and the weight \(1/(3o+1)\)), Proposition 9.5 (the \(4o\) characters of the host field).
- Code-map guide (paper-jaswal-zenodo) §3.2 (`Level.cyc`, `Level.wt`).
- Archive: `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`Level`, `Level.wt`, `Level.ofSub`, `Level.cyc`); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/PrimePairSizeCondition.lean` (`PChar`, `PChar.of`).
