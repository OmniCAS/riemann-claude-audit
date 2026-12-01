## Definition

Let \(K\) be a number field and \(M\) a discrete \(G_K\)-module. A global class is **locally trivial** if its restriction to every place vanishes; these classes form the **Tate–Shafarevich group**
\[
\text{Ш}^n(K,M)=\ker\Bigl(H^n(K,M)\to\prod_vH^n(K_v,M)\Bigr),
\]
which measures the failure of the local–global principle. For a finite set \(S\) of places and a \(G_{K,S}\)-module, the group \(\text{Ш}^n(K,S,M)\) with local conditions only at the places of \(S\) is defined on [[poitou-tate-duality]]. The best-known example is the group \(\text{Ш}(A/K)=\ker\bigl(H^1(K,A)\to\prod_vH^1(K_v,A)\bigr)\) of an elliptic curve \(A/K\), whose elements are principal homogeneous spaces with points everywhere locally and no global point. The \(\text{Ш}\) of this part is not that of an elliptic curve but \(\text{Ш}^1\) of cyclotomic Tate twists: for a number field \(F\), an odd prime \(\ell\) and an integer \(i\), let \(S_\ell\) be the set of places of \(F\) above \(\ell\) and at infinity, and put \(\text{Ш}^1_\ell(F,i)=\text{Ш}^1\bigl(F,S_\ell,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\).

The simplest case has trivial coefficients. Let \(S\) contain the places above \(\ell\) and the infinite places, and let \(M=\mathbb Z/\ell\) with trivial action. \(H^1(G_{K,S},\mathbb Z/\ell)=\operatorname{Hom}(G_{K,S},\mathbb Z/\ell)\), and local triviality at \(v\in S\) means that the corresponding cyclic extension splits completely at \(v\); together with being unramified outside \(S\), the extension is unramified everywhere and the primes of \(S\) split completely in it. By class field theory,
\[
\text{Ш}^1(K,S,\mathbb Z/\ell)\cong\operatorname{Hom}\bigl(\operatorname{Cl}(K)/\langle[\mathfrak p]:\mathfrak p\in S\rangle,\ \mathbb Z/\ell\bigr).
\]
So Tate–Shafarevich groups generalise class groups, and the groups with Tate twists are “higher analogues” of class groups.

## Statement

Let \(\ell\) be an odd prime, \(F_\ell=\mathbb Q(\zeta_\ell)\), \(\Delta=\operatorname{Gal}(F_\ell/\mathbb Q)\cong(\mathbb Z/\ell)^\times\), \(\omega\colon\Delta\to\mathbb Z_\ell^\times\) the Teichmüller character (\(\sigma(\zeta_\ell)=\zeta_\ell^{\omega(\sigma)}\)), \(A\) the \(\ell\)-part of the class group of \(F_\ell\), and \(A(\omega^j)\) the component on which \(\Delta\) acts through \(\omega^j\).

Proposition (the groups over \(\mathbb Q\) and the class group of the cyclotomic field). Let \(i\ge1\) with \((\ell-1)\nmid i\). Then
\[
\text{Ш}^1_\ell(\mathbb Q,i)[\ell]\;\cong\;\operatorname{Hom}_\Delta\bigl(A/\ell A,\ \mu_\ell^{\otimes(-i)}\bigr),
\]
so \(\text{Ш}^1_\ell(\mathbb Q,i)\ne0\) if and only if \(A(\omega^{-i})\ne0\).

Corollary. (a) For odd \(i\) the character \(\omega^{-i}\) is odd, and \(\text{Ш}^1_\ell(\mathbb Q,i)\ne0\) if and only if \(\ell\) divides \(B_k\) for the \(k\) with \(2\le k\le\ell-3\) and \(k\equiv i+1\pmod{\ell-1}\) (the Herbrand–Ribet theorem, [[cyclotomic-class-groups-plus-minus]]). (b) For even \(i\) the character \(\omega^{-i}\) is even and \(A(\omega^{-i})\) lies in the plus part of \(A\); hence Vandiver's conjecture holds at \(\ell\) if and only if \(\text{Ш}^1_\ell(\mathbb Q,i)=0\) for every even \(i\) with \((\ell-1)\nmid i\).

## Proof

Write \(S=\{\ell,\infty\}\) and \(W=\mathbb Q_\ell/\mathbb Z_\ell(-i)\).

Step 1, from \(\mathbb Q_\ell/\mathbb Z_\ell\) coefficients to \(\mathbb Z/\ell\) coefficients. \(\chi_{\mathrm{cyc}}\) maps both \(G_{\mathbb Q,S}\) and \(G_{\mathbb Q_\ell}\) onto \(\mathbb Z_\ell^\times\); choosing \(\sigma\) with \(\chi_{\mathrm{cyc}}(\sigma)\) a primitive root modulo \(\ell\), \(\chi_{\mathrm{cyc}}(\sigma)^{-i}-1\) is a unit when \((\ell-1)\nmid i\), so the global and local groups \(H^0(\cdot,W)\) vanish. From \(0\to W[\ell]\to W\xrightarrow{\ell}W\to0\) we get \(H^1(\cdot,W[\ell])\cong H^1(\cdot,W)[\ell]\), compatibly globally and locally, hence \(\text{Ш}^1(\mathbb Q,W)[\ell]\cong\text{Ш}^1(\mathbb Q,W[\ell])\) with \(W[\ell]=\mu_\ell^{\otimes(-i)}\).

Step 2, going up to \(F_\ell\). \(F_\ell/\mathbb Q\) is ramified only at \(\ell\) and \(\infty\), so \(G_{F_\ell,S}\) is an open normal subgroup of \(G_{\mathbb Q,S}\) with quotient \(\Delta\), of order \(\ell-1\) prime to \(\ell\); \(\ell\) is totally ramified in \(F_\ell\), with the single prime \(\lambda=(1-\zeta_\ell)\) above it, and the local Galois group is \(\Delta\) as well. By part (b) of the proposition on [[continuous-group-cohomology]], the global and the local \(H^1\) are the \(\Delta\)-invariants of the corresponding groups over \(F_\ell\), so \(\text{Ш}^1(\mathbb Q,W[\ell])=\text{Ш}^1(F_\ell,W[\ell])^\Delta\).

Step 3, the computation over \(F_\ell\). \(G_{F_\ell}\) acts trivially on \(\mu_\ell^{\otimes(-i)}\), so \(\text{Ш}^1(F_\ell,\mu_\ell^{\otimes(-i)})=\text{Ш}^1(F_\ell,\mathbb Z/\ell)\otimes\mu_\ell^{\otimes(-i)}\), with \(\Delta\) acting on both factors. By the class-field-theoretic description in the definition (\(F_\ell\) is totally imaginary and \(\lambda\) is principal), \(\text{Ш}^1(F_\ell,\mathbb Z/\ell)=\operatorname{Hom}(A/\ell A,\mathbb Z/\ell)\), and the Artin map is compatible with the action of \(\Delta\). Hence \(\text{Ш}^1(F_\ell,W[\ell])=\operatorname{Hom}(A/\ell A,\mu_\ell^{\otimes(-i)})\), whose \(\Delta\)-invariants are \(\operatorname{Hom}_\Delta(A/\ell A,\mu_\ell^{\otimes(-i)})\). This is non-zero if and only if the \(\omega^{-i}\)-component of \(A/\ell A\) is non-zero, that is, \(A(\omega^{-i})\ne0\). An \(\ell\)-primary torsion group is non-zero if and only if its \(\ell\)-torsion is, which proves the proposition.

Corollary. (a) Take \(j\equiv-i\pmod{\ell-1}\) with \(1\le j\le\ell-2\); \(j\) is odd. For \(j=1\), \(A(\omega)=0\); for \(3\le j\le\ell-2\) the Herbrand–Ribet theorem says that \(A(\omega^j)\ne0\) if and only if \(\ell\mid B_{\ell-j}\), and \(\ell-j\equiv i+1\pmod{\ell-1}\). (b) \(\omega^j(-1)=(-1)^j\), so the components \(A(\omega^j)\) with \(j\) even together form \(A^+\), and \(A^+=0\) is Vandiver's conjecture; as \(j\) runs through the even residues \(j\not\equiv0\), \(i\equiv-j\) runs through the even \(i\not\equiv0\), and \(A(\omega^0)\) is the \(\ell\)-part of the class group of \(\mathbb Q\), which is zero.

## Examples

\(\ell=37\): among the even \(k\le34\), \(37\) divides only \(B_{32}\), so among the \(i\) with \(36\nmid i\), \(\text{Ш}^1_{37}(\mathbb Q,i)\ne0\) exactly for \(i\equiv31\pmod{36}\); this is a minus part. The case \(i\equiv0\pmod{36}\) is outside the proposition. Other irregular pairs give statements of the same shape; for instance \((59,44)\) gives \(i\equiv43\pmod{58}\), and \((157,62)\) and \((157,110)\) give two residue classes modulo \(156\). For even \(i\): Vandiver's conjecture has been verified for \(\ell<2^{31}\), so for these \(\ell\) and even \(i\) with \((\ell-1)\nmid i\), \(\text{Ш}^1_\ell(\mathbb Q,i)=0\).

## Role in this problem

The main line uses the “odd” half of this picture, and only an upper bound. For a CM field \(E\) inside \(\mathbb Q(\mu_N)\), the **odd classes** of the main line are the cocycles of the absolute Galois group of \(E\) with values in \(\mathcal O/\ell^n(-e)\) that are unramified outside \(\ell\), satisfy local conditions above \(\ell\), and change sign under \(g\mapsto cgc\), \(c\) a complex conjugation; for \(e=0\) they are the everywhere unramified homomorphisms. They model the odd part of \(\text{Ш}^1(E,\mathcal O/\ell^n(-e))\); no comparison between the two is proved ([[even-odd-classes]]). The main conjecture of Mazur and Wiles is replaced by an explicit upper bound at finite level: for each \(t\ge0\) there is an integer \(0<X\le2^{4(N+t+3)^{27}}h_E\) such that, for all \(\ell\), \(\mathcal O\), \(n\) and \(e<t\), the length of the odd classes is at most \(v_{\mathcal O}(X)\); it is proved with the Euler system of Gauss sums ([[odd-class-bound]], [[euler-systems]]). This bound enters the cost of the triangles ([[kummer-maps]]), the bound for denominators ([[ribet-element]]) and the existence of regular families of twists ([[fit-twists-exist]]). The even classes, the analogue of the plus parts of Corollary (b), need no bound: auxiliary places in a triangle remove them one at a time ([[triangle-primes]]), so Vandiver's conjecture does not enter the main line.

## Sources

- Tate–Shafarevich groups and their description by class field theory: Neukirch–Schmidt–Wingberg 2008, chapter VIII; Milne 2006 (*Arithmetic Duality Theorems*), chapter I; \(\text{Ш}\) of elliptic curves: Silverman 2009, chapter X.
- Character components of cyclotomic class groups, the Herbrand–Ribet theorem and the main conjecture: Herbrand 1932; Ribet 1976; Mazur–Wiles 1984; Washington 1997. The verification of Vandiver's conjecture: Hart–Harvey–Ong 2017.
- Lean (commit `72fead10`): `Lib/GaloisRep/Main/SelmerModules.lean` (`New.Selmer.shaOdd`: the odd classes); `Lib/Cyclotomic/OddSha.lean` (`New.exists_length_shaOdd_le`: the explicit bound for their length); `New/Congruences/FirstOrder/EvenClasses.lean` (`New.Selmer.evenClasses`); `New/Congruences/FirstOrder/TrianglePrimes.lean` (`New.Selmer.exists_isPrimeTriangle`: the auxiliary places that remove the even classes).
- Liu, *The Rhythm of Primes*, Appendix B.25, Theorem B.39 (c) and Theorem B.41, pp. 482–484; §39.1, p. 379; §39.3, p. 381.
