## Statement

For a prime \(\ell\) and an integer \(n\ge1\) put
\[
a_\ell(n)=\sum_{k\ge0}\Bigl\lfloor\frac n{\ell^k(\ell-1)}\Bigr\rfloor,\qquad M(n)=\prod_\ell\ell^{a_\ell(n)} .
\]
Only the terms with \(\ell\le n+1\) are non-zero. \(M(n)\) is called the **Minkowski number**.

Theorem (Minkowski). Every finite subgroup of \(\mathrm{GL}_n(\mathbb Q)\) is conjugate to a subgroup of \(\mathrm{GL}_n(\mathbb Z)\), and its order divides \(M(n)\); for every \(\ell\) some finite subgroup has \(\ell\)-part exactly \(\ell^{a_\ell(n)}\), so \(M(n)\) is the least common multiple of these orders. Moreover \(\log M(n)=n\log n+O(n)\).

Below we prove the conjugation into \(\mathrm{GL}_n(\mathbb Z)\), the bound \(v_\ell(|G|)\le a_\ell(n)\) for odd primes \(\ell\), the weaker bound \(v_2(|G|)\le a_2(n)+\lfloor n/2\rfloor\) for \(\ell=2\), and the estimate for \(\log M(n)\). The exact bound for \(\ell=2\) needs a finer argument; see the sources.

## Proof

Step 1, an integral lattice. Let \(G\le\mathrm{GL}_n(\mathbb Q)\) be finite. \(L=\sum_{g\in G}g\,\mathbb Z^n\) is a sum of finitely many lattices, hence a finitely generated \(\mathbb Z\)-module of rank \(n\), and it is stable under \(G\) ([[euclidean-lattice]]). In a basis of \(L\), \(G\) lies in \(\mathrm{GL}_n(\mathbb Z)\).

Step 2, reduction is injective. Let \(p\) be an odd prime and \(g\in G\) with \(g\equiv I\pmod p\) and \(g\ne I\). Replacing \(g\) by a power, we may assume that \(g\) has prime order \(r\); write \(g=I+p^kA\) with \(k\ge1\) and \(A\not\equiv0\pmod p\). Then
\[
I=g^r=I+rp^kA+\binom r2p^{2k}A^2+\cdots .
\]
If \(r\ne p\), reduction modulo \(p^{k+1}\) gives \(rA\equiv0\), a contradiction. If \(r=p\), \(\binom p2p^{2k}\) is divisible by \(p^{2k+1}\) and the remaining terms by \(p^{3k}\); for \(p\ge3\) all of them are divisible by \(p^{k+2}\), and reduction modulo \(p^{k+2}\) gives \(p^{k+1}A\equiv0\), a contradiction. So \(G\to\mathrm{GL}_n(\mathbb F_p)\) is injective, and \(|G|\) divides
\[
|\mathrm{GL}_n(\mathbb F_p)|=p^{n(n-1)/2}\prod_{i=1}^n(p^i-1).
\]

Step 3, odd primes \(\ell\). By Dirichlet's theorem ([[dirichlet-theorem-primes-ap]]) take a prime \(p\nmid2\ell\) whose class modulo \(\ell^2\) generates \((\mathbb Z/\ell^2)^\times\) (the class contains infinitely many primes, so an odd one can be taken; Step 2 needs \(p\) odd). Then \(p^i\equiv1\pmod\ell\) if and only if \((\ell-1)\mid i\); and \(v_\ell(p^{\ell-1}-1)=1\), so the lifting-the-exponent lemma gives \(v_\ell(p^{(\ell-1)j}-1)=1+v_\ell(j)\). Hence
\[
v_\ell|\mathrm{GL}_n(\mathbb F_p)|=\sum_{j\le n/(\ell-1)}\bigl(1+v_\ell(j)\bigr)=\Bigl\lfloor\frac n{\ell-1}\Bigr\rfloor+\sum_{k\ge1}\Bigl\lfloor\frac n{\ell^k(\ell-1)}\Bigr\rfloor=a_\ell(n),
\]
using \(\sum_{j\le N}v_\ell(j)=\sum_{k\ge1}\lfloor N/\ell^k\rfloor\) and \(\lfloor\lfloor n/(\ell-1)\rfloor/\ell^k\rfloor=\lfloor n/(\ell^k(\ell-1))\rfloor\). For \(\ell>n+1\), \(i\le n<\ell-1\), and \(\ell\) divides no \(p^i-1\).

Step 4, \(\ell=2\). Take \(p=3\): \(v_2(3^i-1)=1\) for odd \(i\), and \(v_2(9^j-1)=3+v_2(j)\) for \(i=2j\). Hence
\[
v_2|\mathrm{GL}_n(\mathbb F_3)|=\Bigl\lceil\frac n2\Bigr\rceil+3\Bigl\lfloor\frac n2\Bigr\rfloor+\sum_{k\ge2}\Bigl\lfloor\frac n{2^k}\Bigr\rfloor=a_2(n)+\Bigl\lfloor\frac n2\Bigr\rfloor .
\]

Step 5, the size. \(a_\ell(n)\le\frac n{\ell-1}\sum_{k\ge0}\ell^{-k}=\frac{n\ell}{(\ell-1)^2}\), so \(\log M(n)\le n\sum_{\ell\le n+1}\frac{\ell\log\ell}{(\ell-1)^2}=n\bigl(\log n+O(1)\bigr)\), the last step being Mertens' estimate \(\sum_{\ell\le y}\frac{\log\ell}\ell=\log y+O(1)\) ([[mertens-estimates]]). For the lower bound, \(a_\ell(n)\ge\lfloor n/(\ell-1)\rfloor\), and Mertens' estimate again gives \(\log M(n)\ge n\log n-O(n)\).

Sharpness. The signed permutation matrices form a subgroup of order \(2^nn!\), and \(v_2(2^nn!)=n+\sum_{k\ge1}\lfloor n/2^k\rfloor=a_2(n)\), so the bound for the \(2\)-part is exact. For odd \(\ell\), take the direct sum of \(m=\lfloor n/(\ell-1)\rfloor\) copies of \(\mathbb Z[\zeta_\ell]\) (rank \(m(\ell-1)\le n\)); multiplication by \(\zeta_\ell\) in each summand and the permutations of the summands generate the wreath product \(C_\ell\wr S_m\), whose \(\ell\)-part is \(\ell^{m+v_\ell(m!)}=\ell^{a_\ell(n)}\).

## Examples

\(n=1\): \(M(1)=2\), and the finite subgroup is \(\{\pm1\}\). \(n=2\): \(a_2(2)=2+1=3\), \(a_3(2)=1\), \(M(2)=24\); the finite subgroups of \(\mathrm{GL}_2(\mathbb Z)\) have orders \(1,2,3,4,6,8,12\), the maximal ones being the dihedral groups of orders \(8\) and \(12\), whose least common multiple is exactly \(24\), although there is no subgroup of order \(24\). \(n=3\): \(M(3)=2^4\cdot3=48\), attained by the group of signed permutation matrices. \(n=4\): \(a_2=4+2+1=7\), \(a_3=2\), \(a_5=1\), \(M(4)=2^7\cdot3^2\cdot5=5760\); the Weyl group of \(F_4\) (order \(1152=2^7\cdot3^2\)) and an element of order \(5\) on \(\mathbb Z[\zeta_5]\) attain the \(2\)- and \(3\)-parts and the \(5\)-part. For \(n=2\), Step 4 gives \(v_2\le4\), one more than the exact value \(3\), as \(\lfloor n/2\rfloor=1\).

## Role in this problem

Minkowski's theorem is used in the route within the design choices of the families of data ([[closed-conditions]]), in two ways. Every word \(u\) carries an integer \(D_\Gamma(u)\), a common multiple of the orders of the stabilisers of the lattice classes of that word, and the design choices require \(D_\Gamma(u)\) to divide \(M(2fN)\), where \(2fN=[E:\mathbb Q]\cdot N\) is the \(\mathbb Z\)-rank of an \(\mathcal O_E\)-lattice of rank \(N\). These stabilisers are finite subgroups of \(\mathrm{GL}_{2fN}(\mathbb Q)\), so the theorem allows this choice, and \(\log D_\Gamma(u)\le\log M(2fN)=O(fN\log(fN))\), which is of the order of a power of \(x\). The second use is that every prime factor of \(M(n)\) is at most \(n+1\) (by definition, \(a_\ell(n)=0\) for \(\ell>n+1\)). The formalization requires the level primes of the words, \(g_0,g_1\), \(q\) and \(d\) all to exceed \(2fN+1\), so that \(D_\Gamma(u)\) is prime to these primes. In the formalization, Minkowski's theorem appears as the hypothesis (MD) of the design choices ([[kits-and-family-assembly]]). It does not appear in the argument on the excess and the averaging over characters.

## Sources

- Minkowski 1887 (orders of finite subgroups); Schur 1905; Serre 2007, "Bounds for the orders of the finite subgroups of \(G(k)\)" (the exact bound for \(\ell=2\) and sharpness).
- alpoge-lean-archive: `Formalism/SharpRestriction/Divisibility/ZetaProductPairs.lean` (`minkM`: \(\prod_{p\le n+1}p^{\sum_k\lfloor n/(p^k(p-1))\rfloor}\)); `Formalism/SharpRestriction/GlobalSchurBounds/MainIn.lean` (`MinkMult`, `MinkLit`, `DGamChoice_at`); `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/AuxiliaryPrimeMemAvoidedPrimes.lean` (`MinkDiv`, `DGamDvdF`: \(D_\Gamma(u)\mid\) `minkM (2 * f * N m)`); `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/PtFieldMain.lean` (the orders of the stabilisers divide \(D_\Gamma\)); `Formalism/SharpRestriction/CuspSpanNormBounds/AuxiliaryNormPrimes.lean` (`MinkowskiFiniteSubgroupOrder`); `Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/PrimeLeSuccOfDvdMinkM.lean` (`prime_le_succ_of_dvd_minkM`); `Development/AbelianVarietyTheory/Proofs/DivisorProofs/PrimesLargeOfSizesUsed.lean` (`PrimesLarge`, `primeToLevel_of_dvd`); `Development/AbelianVarietyTheory/BlockTheory/DivisorBase/LatticeAutomorphismLcm.lean` (`minkRank`, that is \(2fN\)).
