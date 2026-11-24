## Statement

This bundle holds twelve items on the cohomology of finite Galois modules, and they make up exactly the Galois cohomology bundle B3 ([[poitou-tate-duality]], [[selmer-groups]]). Let \(F\) be a number field, \(S\) a finite set of primes containing all primes above \(\ell\), \(G_{F,S}\) the Galois group of the maximal extension unramified outside \(S\); let \(M\) be a finite discrete module killed by \(\ell^r\) with continuous action, and \(M^\vee(1)=\operatorname{Hom}(M,\mu_{\ell^r})\). \(K\) denotes a finite extension of \(\mathbb Q_\ell\), and \(F_v\) the completion of \(F\) at \(v\).

| Item | Statement in the code | Enters the route | Verdict |
|---|---|---|---|
| L44 local Bloch–Kato | for period data tied to Fontaine's period rings: \(\dim H^1_f(K,V)=\dim H^0(K,V)+\dim D_{\mathrm{dR}}(V)/\operatorname{Fil}^0\); \(H^1_f(V)\) and \(H^1_f(V^\vee(1))\) are each other's annihilators under the local Tate pairing; and an integral form | B3, B6 | faithful; notions not unfolded |
| L45 normalised Poitou–Tate | let \(\ell\) be odd or \(F\) totally complex. There are bijective local invariants \(H^2(F_v,\mu_{\ell^r})\to\mathbb Z/\ell^r\), normalised by \(\zeta_{\ell^r}\), such that the nine-term Poitou–Tate sequence is exact, \(\text{Ш}^1(M)\cong\text{Ш}^2(M^\vee(1))^\vee\), and \(H^n(G_{F,S},M)=0\) for \(n\ge3\) | B3; through L51 | special case |
| L46 global Euler characteristic | \(\#H^0\,\#H^2\,(\#M)^{[F:\mathbb Q]}=\#H^1\prod_{v\mid\infty}\#H^0(F_v,M)\), the cohomology being that of \(G_{F,S}\) | B3; through L51 | special case (modules killed by \(\ell^r\)) |
| L47 global finiteness | \(H^0,H^1,H^2(G_{F,S},M)\) are finite; for \(\ell\neq2\), \(H^n=0\) for \(n\ge3\) | B3 | special case (modules killed by \(\ell^r\)) |
| L48 local Euler characteristic | for \(v\mid\ell\), \(\#H^1(F_v,M)=\#H^0\,\#H^2\,(\#M)^{[F_v:\mathbb Q_\ell]}\); for \(v\nmid\ell\), \(\#H^1=\#H^0\,\#H^2\) | B3, B7; through L51 | special case (modules killed by \(\ell^r\)) |
| L49 local finiteness | \(H^0,H^1,H^2(F_v,M)\) are finite, \(H^n=0\) for \(n\ge3\) | B3, B7; through L51 | special case (modules killed by \(\ell^r\)) |
| L50 local Tate duality | \(H^2(F_v,\mu_{\ell^r})\cong\mathbb Z/\ell^r\), and the cup products \(H^0\times H^2\) and \(H^1\times H^1\) into \(H^2(\mu_{\ell^r})\) are perfect pairings | B3, B7; through L51 | special case (modules killed by \(\ell^r\)) |
| L51 the Greenberg–Wiles formula | \(\ell\) odd, local conditions \(L=(L_v)_{v\in S}\) with dual conditions \(L^\perp\): \(\dfrac{\#H^1_L(M)}{\#H^1_{L^\perp}(M^\vee(1))}=\dfrac{\#H^0(M)}{\#H^0(M^\vee(1))}\prod_{v\in S}\dfrac{\#L_v}{\#H^0(F_v,M)}\prod_{v\mid\infty}\dfrac1{\#H^0(F_v,M)}\) | B3 | special case (modules killed by \(\ell^r\)) |
| L52 unramified orthogonality | \(v\nmid\ell\), \(M\) unramified at \(v\): the unramified classes \(H^1_{\mathrm{ur}}(M)\) and \(H^1_{\mathrm{ur}}(M^\vee(1))\) are each other's annihilators under the local Tate pairing | B3 | special case (modules killed by \(\ell^r\)) |
| L53 local Euler characteristic over \(K\) | \(\#H^1(K,M)=\#H^0\,\#H^2\,(\#M)^{[K:\mathbb Q_\ell]}\) | B3, B6 | special case (modules killed by \(\ell^r\)) |
| L54 local finiteness over \(K\) | as L49, for \(G_K\) | B3, B6 | special case (modules killed by \(\ell^r\)) |
| L55 local Tate duality over \(K\) | as L50, for \(G_K\), including perfectness of the transposed pairing | B3, B6 | special case (modules killed by \(\ell^r\)) |

### Differences from the original statements

L45–L55 are all stated only for modules killed by \(\ell^r\). A general finite module is the product of its primary parts, finiteness, Euler characteristics and duality are multiplicative over direct sums, and the part prime to the residue characteristic contributes \(1\) to the local formulas, so the general case follows from this class by a routine argument; by the rule of this part they are still judged special cases ([[bespoke-notions-caveat]]). L48–L50 and L52 are stated for completions of a number field at \(v\), L53–L55 give the same conclusions for an arbitrary finite extension of \(\mathbb Q_\ell\). L50 and L55 only assert that some isomorphism \(H^2(\mu_{\ell^r})\cong\mathbb Z/\ell^r\) exists, without specifying which; the duality statements do not depend on the normalisation.

L45 also excludes \(\ell=2\) when \(F\) has real places, where the Poitou–Tate sequence needs the modified Tate cohomology at the real places; it also provides local invariants normalised by \(\zeta_{\ell^r}\), which is the choice of the maps in the Poitou–Tate sequence. L44 is written on period rings constructed in the code and, like L38 in [[lit-de-rham-pst]], assumes the period data tied to Fontaine's rings; the definitions of the period rings are not unfolded on this page, so its verdict carries the flag "notions not unfolded".

## Example

L48 for \(F_v=\mathbb Q_p\) (\(p\) odd), \(\ell=p\), \(M=\mu_p\): \(H^0(\mathbb Q_p,\mu_p)=0\), since \(\mathbb Q_p\) contains no primitive \(p\)-th root of unity, and \(H^2(\mathbb Q_p,\mu_p)=\operatorname{Br}(\mathbb Q_p)[p]\cong\mathbb Z/p\). The formula gives \(\#H^1=1\cdot p\cdot p^{1}=p^2\). Directly: by Kummer theory \(H^1(\mathbb Q_p,\mu_p)=\mathbb Q_p^\times/(\mathbb Q_p^\times)^p\), and \(\mathbb Q_p^\times=p^{\mathbb Z}\times\mu_{p-1}\times(1+p\mathbb Z_p)\), which modulo \(p\)-th powers is \(\mathbb Z/p\times\mathbb Z/p\), of order \(p^2\).

The same formula for \(v\nmid\ell\): take \(F_v=\mathbb Q_p\), \(M=\mu_\ell\) with \(\ell\neq p\) and \(\ell\nmid p-1\). Then \(H^0=0\), \(H^2=\operatorname{Br}(\mathbb Q_p)[\ell]\cong\mathbb Z/\ell\), and \(H^1=\mathbb Q_p^\times/(\mathbb Q_p^\times)^\ell\cong\mathbb Z/\ell\), since the unit part \(\mu_{p-1}\times(1+p\mathbb Z_p)\) is \(\ell\)-divisible and only \(p^{\mathbb Z}\) is left. The identity \(\#H^1=\#H^0\,\#H^2\) reads \(\ell=1\cdot\ell\).

## Role in this problem

These twelve items are the tools of the Selmer group computations on the Galois side of the route: the proof of the \(\text{Ш}\) window bound places Tate–Shafarevich groups inside \(H^2(G_{F,S},\mathbb Z_\ell(e+1))\) and compares Selmer groups with their duals by the Greenberg–Wiles formula ([[poitou-tate-duality]], [[selmer-groups]], [[sha-window-bound-v]]). They make up the Galois cohomology bundle B3, which enters the unitary-group hypothesis bundle B7 through the non-endoscopic bundle B4; L48–L50 are also fields of B7 directly, and L44 and L53–L55 are also in the local bundle B6. On the (V) side the same bundle is built a second time from the theorems of the open-image condition ([[literature-module]]). All twelve are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Tate 1962 (global and local Euler characteristics and duality); Poitou 1967; Neukirch–Schmidt–Wingberg 2000 (the Poitou–Tate sequence); Milne 2006 (orthogonality of unramified classes); Wiles 1995 (the Greenberg–Wiles formula); Bloch–Kato 1990 (local \(H^1_f\) and duality).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the structure of B3, `GlobalTheory.Mem.LiteralAutomorphy.LitCoh` (`src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/Brauer.lean`):
  - L44 `bloch_kato_local_of_literature`; `BlochKatoLocal` (`src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/RationalDualityOfAllCoefficients.lean`).
  - L45 `poitou_tate_normalised_of_literature`; `GlobalTheory.Published.PoitouTateNormalised` (`…/GaloisCohomology₂/PoitouTateNormalised.lean`).
  - L46–L52 `global_euler_char_of_literature`, `global_finiteness_of_literature`, `localEulerChar_alt_alt`, `local_finiteness_of_literature`, `local_tate_duality_of_literature`, `greenberg_wiles_of_literature` (deduced from L45, L46, L48–L50), `unramified_orthogonality_of_literature`; statements `ReciprocityTheory.Gal.GlobalEulerChar`, `GlobalFiniteness`, `LocalEulerChar`, `LocalFiniteness`, `LocalTateDuality`, `GreenbergWiles`, `UnramifiedOrthogonality` and their `…At` forms (`src/ReciprocityTheory/Hypotheses/GalCoh.lean`).
  - L53–L55 `local_euler_char_k_of_literature`, `local_finiteness_k_of_literature`, `local_tate_duality_k_of_literature`; `Formalism.GaloisCohomology.LocalEulerCharK`, `LocalFinitenessK`, `LocalTateDualityK` (`src/Formalism/GaloisCohomology/LocalTateDualityK.lean`).
- paper-jaswal-zenodo §6, Table 2 (Poitou–Tate, local Tate duality and local Euler characteristic: Special); paper-rubinstein-zeta §III.9 (the duality theorems of B3: published).
