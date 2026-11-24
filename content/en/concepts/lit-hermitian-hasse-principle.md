## Statement

This bundle is the local–global theory of Hermitian forms; all three items are classical theorems ([[hermitian-forms-local-global]]). Let \(E/F\) be a quadratic extension of number fields or of local fields, \(\bar{\ }\) its non-trivial automorphism, and \(G,G'\in M_r(E)\) non-degenerate Hermitian matrices (\(\bar G^{\mathsf T}=G\)). Write \(G\simeq G'\) if \(G'=P^{\mathsf T}G\bar P\) for some invertible \(P\).

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L6 Hasse principle for Hermitian forms | \(E/F\) a quadratic extension of number fields. If \(G\simeq G'\) at every finite and every infinite place of \(F\), then \(G\simeq G'\) over \(E\) | B8 | faithful | {{status:classical}} |
| L7 local–global classification | (a) \(K\) a non-archimedean local field of characteristic not \(2\), \(L/K\) a quadratic field extension: \(G\simeq G'\) if and only if \(\det G/\det G'\in N_{L/K}(L^\times)\). (b) \(E\) a CM field with totally real subfield \(E^+\): if \(G,G'\) are locally equivalent at every finite place of \(E^+\) and \(\tau(G)\), \(\tau(G')\) are Hermitian-equivalent over \(\mathbb C\) for every complex embedding \(\tau\), then they are globally equivalent | B8 | special case ((b) only for CM fields) | {{status:classical}} |
| L9 Landherr's theorem | \(E\) a CM field. If \(G\) and \(G'\) have the same signature under every complex embedding and \(\det G'=z\bar z\det G\) with \(z\in E\), then some \(\gamma\in\mathrm{GL}_r(E)\) carries \(G\) to \(G'\) | B9 | special case (CM fields) | {{status:classical}} |

### Differences from the original statements

L6 is the Hasse principle for Hermitian forms, stated for any quadratic extension of number fields. L7 (a) is the classification of local Hermitian forms in the case of a field extension: for equal rank, the discriminant modulo norms is a complete invariant. L7 (b) and L6 are the same Hasse principle, but (b) is stated only for CM fields, with the condition at infinity written as equivalence under the complex embeddings, that is, equal signatures; the Hasse principle holds for every quadratic extension, so L7 is a special case. L9 replaces the local conditions by a global condition on discriminants: if the ratio of the discriminants is a global norm and the signatures agree, the forms are locally equivalent everywhere (at finite places by L7 (a), at infinite places by the signatures), and the Hasse principle gives global equivalence. This classification holds for any quadratic extension of number fields, and L9 is stated only for CM fields, so it is a special case too.

## Example

Take \(E=\mathbb Q(i)\), \(F=\mathbb Q\).

Rank \(1\): \(\langle1\rangle\) and \(\langle3\rangle\) are not equivalent. In general \(\det(P^{\mathsf T}G\bar P)=N(\det P)\det G\), so the ratio of discriminants being a norm is necessary for equivalence (L9 gives sufficiency). If \(\langle3\rangle\simeq\langle1\rangle\), then \(3=z\bar z\) with \(z\in\mathbb Q(i)\), i.e. \(3\) is a sum of two rational squares, which is impossible; locally one sees it too: \(3\) has odd valuation in the unramified extension \(\mathbb Q_3(i)/\mathbb Q_3\), so it is not a norm, and L7 (a) gives non-equivalence at \(p=3\).

Rank \(2\): \(\langle1,1\rangle\simeq\langle3,3\rangle\). The ratio of discriminants \(9=3\cdot\bar3\) is a norm and both signatures are \((2,0)\), so L9 gives equivalence. Explicitly, take
\[
P=\begin{pmatrix}1+i&-1\\1&1-i\end{pmatrix},\qquad P^{\mathsf T}\bar P=\begin{pmatrix}3&0\\0&3\end{pmatrix},
\]
since the two columns \((1+i,1)\) and \((-1,1-i)\) both have Hermitian length \(2+1=3\) and inner product \((1+i)\cdot(-1)+1\cdot(1+i)=0\).

## Role in this problem

The Hermitian spaces of the route all live over CM fields; the Hasse principle and Landherr's theorem reduce their isomorphism classes to the discriminants at finite places and the signatures at infinite places, a basic tool for the definite spaces of the chain and for Hermitian lattices ([[hermitian-forms-local-global]], [[genus-and-class]], [[hermitian-lattices]]). L6 and L7 are fields of the theta local inputs B8; L9 is a field of the arithmetic-geometry bundle B9 and enters through the covolume bound. All three are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Landherr 1936 (classification of Hermitian forms); Jacobowitz 1962 (local Hermitian forms); Scharlau 1985 (the local–global principle for Hermitian forms).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L6 `hermitian_hasse_principle_of_literature`; `GlobalTheory.Published.HermitianHassePrinciple` (`src/Development/AbelianVarietyTheory/PublishedTheorems/GlobalTheta/HermitianHassePrincipleHolds.lean`).
  - L7 `hermitian_local_global_of_literature`; `GlobalTheory.Published.HermitianLocalGlobal` (`…/PublishedTheorems/TwistedTraceFormula/ExistsOrthonormalOfUnimodular.lean`).
  - L9 `landherr_st_of_literature`, given by the second part of `GlobalTheory.QNorm.landherr_and_landherrSt`; `GlobalTheory.Published.LandherrSt` (`…/PublishedTheorems/Landherr₂/LandherrStIffLandherr.lean`).
