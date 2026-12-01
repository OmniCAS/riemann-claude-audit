## Statement

The cohomology of finite Galois modules has the following classical theorems ([[poitou-tate-duality]], [[selmer-groups]]). Let \(F\) be a number field, \(S\) a finite set of places containing all places above \(\ell\), and \(G_{F,S}\) the Galois group of the maximal extension unramified outside \(S\); let \(M\) be a finite discrete module killed by \(\ell^r\), with continuous action, and \(M^\vee(1)=\operatorname{Hom}(M,\mu_{\ell^r})\). \(F_v\) is the completion of \(F\) at a finite place \(v\); the local statements below about \(F_v\) hold equally for any finite extension of \(\mathbb Q_\ell\).

**Theorem 1** (local finiteness and the local Euler characteristic). \(H^0,H^1,H^2(F_v,M)\) are finite and \(H^n(F_v,M)=0\) for \(n\ge3\). For \(v\mid\ell\), \(\#H^1(F_v,M)=\#H^0\,\#H^2\,(\#M)^{[F_v:\mathbb Q_\ell]}\); for \(v\nmid\ell\), \(\#H^1=\#H^0\,\#H^2\).

**Theorem 2** (local Tate duality). \(H^2(F_v,\mu_{\ell^r})\cong\mathbb Z/\ell^r\), and the cup products \(H^i(F_v,M)\times H^{2-i}(F_v,M^\vee(1))\to H^2(F_v,\mu_{\ell^r})\) (\(i=0,1,2\)) are perfect pairings. If \(v\nmid\ell\) and \(M\) is unramified at \(v\), the unramified classes \(H^1_{\mathrm{ur}}(F_v,M)\) and \(H^1_{\mathrm{ur}}(F_v,M^\vee(1))\) are each other's annihilators under this pairing.

**Theorem 3** (global finiteness and the Euler characteristic). \(H^0,H^1,H^2(G_{F,S},M)\) are finite, \(H^n=0\) for \(n\ge3\) when \(\ell\ne2\), and
\[
\#H^0\,\#H^2\,(\#M)^{[F:\mathbb Q]}=\#H^1\prod_{v\mid\infty}\#H^0(F_v,M),
\]
with the cohomology of \(G_{F,S}\).

**Theorem 4** (Poitou–Tate). Let \(\ell\) be odd or \(F\) totally complex. The nine-term Poitou–Tate sequence is exact, \(\text{Ш}^1(M)\cong\text{Ш}^2(M^\vee(1))^\vee\), and \(H^n(G_{F,S},M)=0\) for \(n\ge3\); the local invariants \(H^2(F_v,\mu_{\ell^r})\to\mathbb Z/\ell^r\) can be normalised uniformly by \(\zeta_{\ell^r}\).

**Theorem 5** (the Greenberg–Wiles formula). Let \(\ell\) be odd, \(L=(L_v)_{v\in S}\) local conditions and \(L^\perp\) the dual conditions. Then
\[
\frac{\#H^1_L(M)}{\#H^1_{L^\perp}(M^\vee(1))}=\frac{\#H^0(M)}{\#H^0(M^\vee(1))}\prod_{v\in S}\frac{\#L_v}{\#H^0(F_v,M)}\prod_{v\mid\infty}\frac1{\#H^0(F_v,M)} .
\]

**Theorem 6** (local Bloch–Kato). Let \(K/\mathbb Q_\ell\) be finite and \(V\) a de Rham representation of \(G_K\). Then \(\dim H^1_f(K,V)=\dim H^0(K,V)+\dim D_{\mathrm{dR}}(V)/\operatorname{Fil}^0\), and \(H^1_f(K,V)\) and \(H^1_f(K,V^\vee(1))\) are each other's annihilators under the local Tate pairing; there is also an integral form for lattices in \(V\).

### The form used

The main line does not prove the Poitou–Tate sequence, the two Euler characteristic formulas or the perfectness of the dualities; it uses only the following inequalities and counts. (a) The inequality half of local duality: let \(k\) be a local field with valuation ring \(O\), \(\#(O/l)=l^d\), \(M\) killed by a power of \(l\), and \(G_k\) acting by elements of \(l\)-power order; if groups of cocycles \(X\) in \(\operatorname{Hom}(M,\bar k^\times)\) and \(W\) in \(M\) are orthogonal under cup product, then \(\#X\cdot\#W\le\#M^{2+d}\). For general \(M\) there is only a divisibility, by descent from an open subgroup of index prime to \(\#M\). It is proved by Kummer theory and dévissage; in it the Kummer cocycles killed by \(n\) number exactly \(n^2\cdot\#(O/n)\), the cocycle form of Theorem 1 for \(\mu_n\). (b) The inequality half of the Greenberg–Wiles formula: let \(F\) be totally complex, \(M\) unramified outside \(S\), with local conditions at \(S\) containing the coboundaries. If some element is central modulo an open normal subgroup \(U\), fixes the roots of unity of \(\ell\)-power order and fixes no non-zero vector, then the number of “relations” at the primes split in \(U\) is bounded below by the number of Selmer cocycles divided by local terms. The relations are linear relations at split primes that obey the reciprocity law, and they take the place of the dual Selmer group; this gives an upper bound for the number of trivialised cocycles. The proof uses the equivariant \(S\)-unit theorem and power residue reciprocity at split primes, with Tate's index formula for cyclic actions of prime order. (c) The cocycle form of Theorem 6: for a lattice \(T\) of rank \(d\) in a potentially crystalline representation, the \(\mathbb Z_\ell\)-module of crystalline cocycles has rank \(d+n\cdot(\text{the number of negative Hodge–Tate jumps})\) (\(n\) the local degree), together with the reduction of crystalline cocycles modulo \(\ell^m\); on potentially crystalline lattices, local duality gives the sizes of crystalline cocycles modulo \(\ell^m\) and a divisibility of indices.

## Example

Theorem 1 for \(F_v=\mathbb Q_p\) (\(p\) odd), \(\ell=p\), \(M=\mu_p\): \(H^0(\mathbb Q_p,\mu_p)=0\), since \(\mathbb Q_p\) contains no primitive \(p\)-th root of unity, and \(H^2(\mathbb Q_p,\mu_p)=\operatorname{Br}(\mathbb Q_p)[p]\cong\mathbb Z/p\). The formula gives \(\#H^1=1\cdot p\cdot p^{1}=p^2\). Directly: by Kummer theory \(H^1(\mathbb Q_p,\mu_p)=\mathbb Q_p^\times/(\mathbb Q_p^\times)^p\), and \(\mathbb Q_p^\times=p^{\mathbb Z}\times\mu_{p-1}\times(1+p\mathbb Z_p)\), which modulo \(p\)-th powers is \(\mathbb Z/p\times\mathbb Z/p\), of order \(p^2\).

The same formula for \(v\nmid\ell\): take \(F_v=\mathbb Q_p\), \(M=\mu_\ell\) with \(\ell\neq p\) and \(\ell\nmid p-1\). Then \(H^0=0\), \(H^2=\operatorname{Br}(\mathbb Q_p)[\ell]\cong\mathbb Z/\ell\), and \(H^1=\mathbb Q_p^\times/(\mathbb Q_p^\times)^\ell\cong\mathbb Z/\ell\), since the unit part \(\mu_{p-1}\times(1+p\mathbb Z_p)\) is \(\ell\)-divisible and only \(p^{\mathbb Z}\) is left. The identity \(\#H^1=\#H^0\,\#H^2\) reads \(\ell=1\cdot\ell\).

## Role in this problem

The main line uses these forms on the Galois side of Theorem C. (b) bounds the tied Selmer groups of the Selmer data and is the core of the section on duality and counting and of the descent ([[greenberg-wiles-counts]], [[selmer-count]], [[descent]]). (a) and (c) bound the local loss above \(\ell\) and the Tate dual lattices ([[local-loss]], [[tate-dual-bound]]), and are used for the cup product bound of crystalline classes and for Ribet's element ([[cup-product-bound]], [[ribet-element]]); (c) also gives the local conditions at \(\ell\) for cocycles of Tate twists ([[kummer-maps]]). Theorems 3 and 4, and Theorem 5 as an equality, are not used.

## Sources

- Tate 1962 (global and local Euler characteristics and duality); Poitou 1967; Neukirch–Schmidt–Wingberg 2000 (the Poitou–Tate sequence); Milne 2006 (orthogonality of unramified classes; I 2.3, 2.8, 4.10, 5.1); Serre 1997 (*Galois Cohomology*, II §5.2, §5.7); Wiles 1995 (the Greenberg–Wiles formula); Darmon–Diamond–Taylor 1995 (Theorems 2.18–2.19); Bloch–Kato 1990 (local \(H^1_f\) and duality, Prop. 3.8).
- Lean (commit `72fead10`): `Lib/ClassField/LocalDuality/DualityInequality.lean` (`New.card_mul_card_le_of_le_pairingAnnihilator`, `New.DiscreteModule.local_duality_card_dvd`: (a)); `Lib/ClassField/LocalDuality/KummerFiniteness.lean` (`New.IsLocalGalois.card_kummer_cocycles`); `Lib/ClassField/GreenbergWiles/Relations.lean` (`New.RelationSetting.exists_card_cocycles_le`: (b)); `Lib/ClassField/GreenbergWiles/CocycleCounts.lean` (`New.IsLargeLevel.SplitPlaces.hasFewCocycles_of_central`); `Lib/ClassField/GaloisCohomology/TateIndexFormula.lean` (`New.Tate.index_formula`); `Lib/PadicHodge/BlochKato.lean` (`New.Period.crysCocycles.finrank_eq`: (c)); `Lib/ClassField/LocalDuality/CrystallineDuality.lean` (`New.Period.IsPotentiallyCrystalline.index_mul_index_dual`, `New.Period.IsPotentiallyCrystalline.relIndex_dvd_of_orthogonal`).
- Liu, *The Rhythm of Primes*, Appendix B.24, Theorem B.37, p. 480; Appendix B.25, Theorem B.39, p. 482.
