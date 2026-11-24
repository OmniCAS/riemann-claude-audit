## Content

Let \(F\) be a number field with \(r_1\) real and \(r_2\) complex places.

\(K\)-groups. Quillen defines \(K_n(R)=\pi_n(B\mathrm{GL}(R)^+)\) (\(n\ge1\)) by the plus construction. For rings of integers, \(K_0(\mathcal O_F)=\mathbb Z\oplus\operatorname{Cl}(F)\), \(K_1(\mathcal O_F)=\mathcal O_F^\times\), and \(K_2(\mathcal O_F)\) is finite (Garland). Quillen proved that all \(K_n(\mathcal O_F)\) are finitely generated.

Stable cohomology of arithmetic groups and Borel's rank theorem. Borel computed the real cohomology of \(\mathrm{SL}_N(\mathcal O_F)\) in the stable range (\(N\) large compared with the degree) by invariant differential forms on the symmetric space: it is an exterior algebra with \(r_1+r_2\) primitive generators in each degree \(4m+1\) (\(m\ge1\)) and \(r_2\) in each degree \(4m-1\) (\(m\ge1\)). By the Milnor–Moore theorem, \(K_n(\mathcal O_F)\otimes\mathbb Q\) is the primitive part of the rational homology, hence
\[
\operatorname{rk}K_n(\mathcal O_F)=\begin{cases}r_1+r_2-1,&n=1,\\ r_1+r_2,&n\equiv1\pmod4,\ n\ge5,\\ r_2,&n\equiv3\pmod4,\\ 0,&n\ge2\ \text{even}.\end{cases}
\]
In particular \(K_{2i}(\mathcal O_F)\) (\(i\ge1\)) is finite ([[effective-finiteness-k]]).

The Borel regulator. There is a regulator map \(K_{2m-1}(\mathcal O_F)\to\mathbb R^{d_m}\) (\(m\ge2\), \(d_m\) the rank above) whose image is a lattice of full rank; its covolume \(R_m(F)\) agrees with the leading coefficient of \(\zeta_F\) at \(s=1-m\) up to a non-zero rational factor (Borel). For \(m=1\) this is the Dirichlet regulator and the analytic class number formula.

Soulé's Chern class maps. For an odd prime \(\ell\), Soulé constructed surjections \(K_{2i}(\mathcal O_F)\otimes\mathbb Z_\ell\to H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1))\) (\(i\ge1\)) and \(K_{2i-1}(\mathcal O_F)\otimes\mathbb Z_\ell\to H^1(\mathcal O_F[1/\ell],\mathbb Z_\ell(i))\) (\(i\ge2\); for \(i=1\) the right side also contains the \(S\)-units at \(\ell\), and the map is not onto), and proved that \(H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1))\) is finite. He later gave a doubly exponential bound for the product of the orders of these finite groups over \(\ell\ge\max(4i+3,[F:\mathbb Q]+2)\).

Quillen–Lichtenbaum and Rost–Voevodsky. By the norm residue isomorphism theorem of Rost and Voevodsky, for odd primes \(\ell\) and \(i\ge1\), Soulé's maps are isomorphisms:
\[
K_{2i}(\mathcal O_F)\otimes\mathbb Z_\ell\cong H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1)),\qquad K_{2i-1}(\mathcal O_F)\otimes\mathbb Z_\ell\cong H^1(\mathcal O_F[1/\ell],\mathbb Z_\ell(i))\ (i\ge2).
\]
This was the Quillen–Lichtenbaum conjecture.

Remark (the Lichtenbaum conjecture). For \(m\ge2\), the Lichtenbaum conjecture asserts
\[
\zeta_F^\ast(1-m)=\pm\frac{\#K_{2m-2}(\mathcal O_F)}{\#K_{2m-1}(\mathcal O_F)_{\mathrm{tors}}}\,R_m(F)
\]
up to a power of \(2\). For totally real fields and even \(m\), both \(K\)-groups are finite and the odd part follows from Wiles's main conjecture and the isomorphisms above; for abelian fields it follows from the Tamagawa number conjecture for Dirichlet motives (Huber–Kings, Burns–Greither), up to a power of \(2\). In general it remains a conjecture.

## Examples

The \(K\)-groups of \(\mathbb Z\): \(K_1=\{\pm1\}\), \(K_2=\mathbb Z/2\), \(K_3=\mathbb Z/48\), \(K_4=0\), \(K_5=\mathbb Z\), \(K_6=0\), \(K_7=\mathbb Z/240\); the ranks agree with Borel's theorem (\(r_1=1,r_2=0\): \(K_5\) has rank \(1\), \(K_3\) and \(K_7\) are finite). Lichtenbaum's formula over \(F=\mathbb Q\): for \(m=2\), \(\zeta(-1)=-\tfrac1{12}\) and \(\#K_2/\#K_3=\tfrac2{48}=\tfrac1{24}\), with ratio \(-2\); for \(m=4\), \(\zeta(-3)=\tfrac1{120}\) and \(\#K_6/\#K_7=\tfrac1{240}\), with ratio \(2\). In both cases the discrepancy is a power of \(2\), exactly the error the conjecture allows.

## Role in this problem

Through Poitou–Tate duality the length of \(\text{Ш}^1_\ell(F,i)\) is at most that of \(H^2(\mathcal O_F[1/\ell],\mathbb Z_\ell(i+1))\), which for odd \(\ell\) is \(K_{2i}(\mathcal O_F)\otimes\mathbb Z_\ell\); so the \(\text{Ш}\) window bound can be read as a bound for even \(K\)-groups ([[sha-of-tate-twist]]). Effective finiteness (K) is an explicit bound for such \(H^2\) at the small primes \(\ell\le[L:\mathbb Q]+1\), exactly outside the range of Soulé's quantitative bound; the code derives it from a Borel-type rank bound (BO), stating that the primitive part of the integral homology of \(\mathrm{GL}_n(\mathcal O_L)\) has rank at most \(r_2\) ([[effective-finiteness-k]]). Lichtenbaum's formula relates these orders over abelian fields to zeta values and regulators; to get a bound from it one would also need a lower bound for the regulator, so the route does not use it.

## Sources

- Quillen 1973; Borel 1974 (Ann. Sci. ENS 7, stable real cohomology and ranks); Borel 1977 (regulators and zeta values); Garland 1971; Soulé 1979 (Invent. Math. 55); Soulé 2003 (Doc. Math., Extra Volume for Kazuya Kato's fiftieth birthday, 761–788); Voevodsky 2011, Rost; Weibel 2009 (the norm residue theorem); Weibel 2013 (The K-book, the \(K\)-groups of \(\mathbb Z\)).
- Lichtenbaum 1973; Wiles 1990; Huber–Kings 2003; Burns–Greither 2003; Kolster 2004 (survey).
- paper-jaswal-zenodo §5.2 (Soulé's bound and its range; using the Huber–Kings formula for a bound needs a lower bound for the regulator); paper-rubinstein-zeta §III.9.3 (\(K_{2i}\) and \(H^2\); Kurihara's relation between Vandiver's conjecture and \(K_{4s}(\mathbb Z)\)).
