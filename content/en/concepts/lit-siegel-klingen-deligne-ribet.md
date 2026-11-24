## Statement

This bundle is about the values of partial \(\zeta\)-functions of totally real fields at negative integers: Siegel–Klingen rationality and the \(\ell\)-adic congruences of Deligne–Ribet ([[hecke-characters]], [[bernoulli-numbers]]), together with a bespoke statement proved from them. Let \(F\) be totally real, \(\varepsilon\) a rational-valued function on the ideals prime to a modulus \(\mathfrak f\), constant on ray classes, and \(L(s,\varepsilon)=\sum_{(\mathfrak a,\mathfrak f)=1}\varepsilon(\mathfrak a)N\mathfrak a^{-s}\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L17 Deligne–Ribet congruences | let \(\ell\) be prime, \(n\ge1\), \(\mathfrak f=\ell^n\mathcal O_F\), all values of \(\varepsilon\) \(\ell\)-integral, \(\mathfrak c\) prime to \(\ell\), \(k\ge1\). Then \(L(1-k,\varepsilon)-N\mathfrak c^{\,k}L(1-k,\varepsilon_{\mathfrak c})\in\mathbb Z_{(\ell)}\), where \(\varepsilon_{\mathfrak c}(\mathfrak a)=\varepsilon(\mathfrak c\mathfrak a)\) | through L18 | special case | {{status:classical}} |
| L18 Siegel–Klingen and Deligne–Ribet | Siegel–Klingen: for every \(\mathfrak f\neq0\), \(L(s,\varepsilon)\) continues holomorphically to \(\mathbb C\setminus\{1\}\), and \(L(1-k,\varepsilon)\in\mathbb Q\) for \(k\ge1\); in conjunction with L17 | through L19 | faithful | {{status:classical}} |
| L19 the five-part CM statement | a conjunction of five of the route's own propositions: a toric denominator bound for class \(\zeta\)-values, transport of lattice norms, twisted transport, denominators of \(\zeta\)-value ideals, a reflection property | B4 | bespoke | {{status:unverified}} |

### Differences from the original statements

The Siegel–Klingen part of L18 agrees with the original theorem. L17 is stated only for ray class functions of modulus a power of \(\ell\); the theorem of Deligne and Ribet holds for every locally constant function of modulus \(\mathfrak f\ell^\infty\), so this is a special case (\(\mathfrak f=1\)).

L19 has no published counterpart. Its name comes from its proof: the code deduces it from five literature theorems, the main theorem of complex multiplication for elliptic curves (L25), the Hilbert class field and \(j\) (L1), L18, the functional equation of partial \(\zeta\)-functions (L16) and the Hecke–Tate functional equation (L15). Its five conjuncts are statements used in the construction of the master hypothesis list, and this page does not unfold their mathematics; that they follow from these five classical theorems holds only in the code's proof, with no written argument {{status:code-review}}.

## Example

Take \(F=\mathbb Q\), \(\ell=5\), \(n=1\), \(\varepsilon\equiv1\) (on the ideals prime to \(5\)) and \(\mathfrak c=(2)\). Then \(L(s,\varepsilon)=(1-5^{-s})\zeta(s)\), \(\varepsilon_{\mathfrak c}=\varepsilon\), and the quantity in the congruence is
\[
(1-2^k)(1-5^{k-1})\zeta(1-k),\qquad \zeta(1-k)=-\frac{B_k}k .
\]
For \(k=2\): \(\zeta(-1)=-\tfrac1{12}\) and the quantity is \((-3)(-4)(-\tfrac1{12})=-1\). For \(k=4\): \(\zeta(-3)=\tfrac1{120}\) and the quantity is \((-15)(-124)/120=\tfrac{31}2\), a \(5\)-adic unit. Without the factor \(1-2^k\), \(k=4\) gives \(-\tfrac{124}{120}=-\tfrac{31}{30}\), which is not \(5\)-integral: it is precisely this factor coming from \(\mathfrak c\) that cancels the \(5\) in the denominator.

## Role in this problem

L19 is a field of the non-endoscopic bundle B4 and, together with the Hecke–Tate functional equation L15, it is read by the construction of the definite side of the master hypothesis list: the assembly of test vectors, the fit of Fourier coefficients and the evaluation grid all use these two fields ([[master-hypothesis-list]]). L17 and L18 serve only to prove L19 and enter no bundle directly. All three are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}. The \(\ell\)-adic properties of Bernoulli numbers have other uses on the Galois side of the route ([[bernoulli-numbers]]).

## Sources

- Siegel 1969, Klingen 1962 (rationality of partial \(\zeta\)-values); Deligne–Ribet 1980 (\(\ell\)-adic congruences and \(p\)-adic \(L\)-functions); Cassou-Noguès 1979; Washington 1997 (Kummer congruences over \(\mathbb Q\) and the Bernoulli numbers of the example).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L17 `deligne_ribet_of_literature`; `GlobalTheory.Published.DeligneRibet` (`src/Development/AbelianVarietyTheory/PublishedTheorems/Divisors₂/SiegelKlingenDeligneRibet.lean`, modulus `powMod F l n`).
  - L18 `siegel_klingen_deligne_ribet_of_literature`, combining `PositivityTheory.Prw.siegelKlingen_holds` with L17; `GlobalTheory.Published.SiegelKlingenDeligneRibet := SiegelKlingen ∧ DeligneRibet` (same file).
  - L19 `join_out_of_literature`, proof `GlobalTheory.JoinFun.joinOut_of_five` (L25, L1, L18, L16, L15); `GlobalTheory.Mem.LiteralAutomorphy.JoinOut` (`…/Definitions/Divisors/HypothesisBundleConversions.lean`). In B4 it and L15 are read by `UpperTheory.Lit.nonempty_hyps_definite_side_of_closed_bound` (`C.join`, `C.fe`).
