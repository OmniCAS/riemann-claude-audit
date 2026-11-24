## Statement

The [[window-inequality]] comes in two halves: the conditional form (I) and the supply (II). We state and prove (I). The notation is that of [[families-of-lattice-data]] and [[tied-chain-condition]].

Theorem (the window inequality on families, (I)). Let \(\Lambda\) be a [[level]], \(e_D,e_L\) real numbers, \(\varepsilon>0\), and \(\mathcal F\) a family of lattice data with parameter \(\varepsilon\). Suppose that

(a) \(\mathcal F\) satisfies the host conditions of \(\Lambda\): there are \(C\) and \(x_E\) such that for every member at every \(x\ge x_E\) the host conditions hold with constant \(C\);

(b) there are constants \(K,c_{HH},e_K,C_L\) and \(x_0\) such that \(\mathcal F\) satisfies (TC) with these constants at every \(x\ge x_0\) with \(x\in\mathcal W(\mathcal F)\).

Then there is \(x_1\) such that for all \(x\ge x_1\) with \(x\in\mathcal W(\mathcal F)\),
\[
G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]

The proof has two steps: forget the ties, then apply the window inequality at a point.

Lemma (forgetting the ties). If \(\mathcal F\) satisfies (TC) at \(x\) with constants \((K,c_{HH},e_K,C_L)\), then there is a member \(i_0\in I_x\) such that the **core condition** ([[window-inequality-at-point]]) holds on the host of \(i_0\) with the same \(e_D,e_L,K,c_{HH},e_K\): there are a record and a function \(\ell\) such that \(\ell(\psi)=\tfrac{L'}L(1,\chi)\) is compatible with the characters of the host; the record has scale \(x\) and parameter \(\varepsilon\), and its constants satisfy \(e_{\mathrm{Div}}\le e_D\), \(e_{\mathrm{Loss}}\le e_L\); the translates of the record run through \(A_0\); the identification (Id) holds; the eleven hypotheses of the bookkeeping lemma, the error windows, the bounds for \(B_0\) and \(N_c\), the node sizes, the thin scales, the cost windows and the remaining sizes hold; the set of tops is that of the host, and the thick set \(T_2\) lies in the cyclic subgroup \(A_0\). The core condition does not contain the values at \(x\); the host conditions supply them.

## Proof

The lemma. Take the base member \(i_0\) and the record of (TC), with all of \(A\) as translates, so that they run through \(A_0\). What is dropped: the point ties, the global ties and the local ties; from the arithmetic ties, the integer weights and the identification of nodes (the correspondence between places and elements of the Galois group); and from group 6, the values at \(x\), so that the constant \(C_L\) no longer appears. What is kept: three parts of the arithmetic ties, namely that \(T\) is the set of tops of the host, that the elements of \(T_2\) are "digits" in \(A_0\), and that \(\ell(\psi)=\tfrac{L'}L(1,\chi)\); the identification (Id); and the remaining conditions of group 6. This is the core condition. ∎

The theorem. By [[window-inequality-at-point]], for given \(\Lambda,e_D,e_L,K,c_{HH},e_K,C,\varepsilon\) there is \(x_1'\) such that for every \(x\ge x_1'\), every frame, every host satisfying the host axioms and every set of tops, if the host conditions hold with constant \(C\) and the core condition holds with \((e_D,e_L,K,c_{HH},e_K)\), then \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\). Put \(x_1=\max(x_1',x_0,x_E)\). Let \(x\ge x_1\) with \(x\in\mathcal W(\mathcal F)\). By (b), \(\mathcal F\) satisfies (TC) at \(x\); by the lemma there is a member \(i_0\) at which the core condition holds; by (a), the host of \(i_0\) satisfies the host conditions with constant \(C\). Hence \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\). ∎

The order of the quantifiers matters here. The threshold \(x_1'\) depends only on \(\Lambda\), \(\varepsilon\) and the constants, not on \(x\), the host or the member; so the constants in (b) must be chosen before "for all \(x\ge x_0\)". If the constants were allowed to vary with \(x\), the threshold \(x_1'\) at each scale could exceed that scale itself, and the conclusion would be empty. The base member \(i_0\) may vary with \(x\), because (a) gives the host conditions for all members.

## Example

Where the exponent comes from ([[three-error-shapes]]): the bookkeeping lemma and the size conditions bound the gap at each translate by \(x^{(e_D+e_L+3)\varepsilon}\) times the error bracket; after dividing by the weight \(N_Tmb\,\delta_2/2\) of the thick sample, the ratio of the error bracket to this weight is at most \(x^{1/2+3\varepsilon}\) (the \(\tfrac12\) comes from balancing \(x/m\) against \(m\) at \(m\approx\sqrt x\)), so the combination of kept characters is at most \(x^{1/2+(e_D+e_L+6)\varepsilon}\) plus the absolute values of the bounded characters; the bounded characters, at most \(4o\) of them, each at most \(x^{1/2+\varepsilon}\), are absorbed once \(x^\varepsilon\ge1+4o\), which adds \(\varepsilon\). In total \(\tfrac12+(e_D+e_L+7)\varepsilon\). In the route \(e_D=2\) and \(e_L=0\), so the exponent is \(\tfrac12+9\varepsilon\). With \(\varepsilon=\tfrac1{100}\) and \(x=10^{12}\), the right side is \(x^{0.59}\approx1.20\times10^7\), while \(\sqrt x=10^6\): a factor \(x^{0.09}\approx12\).

For \(\Lambda=\operatorname{cyc}\chi_{-4}\) the conclusion reads: at the large scales of the window set of the family, \(G(x)+\tfrac17G_{\chi_{-4}}(x)\le x^{1/2+9\varepsilon}\) (the example of [[level]] gives the values of this combination between \(10^4\) and \(2\cdot10^6\)).

## Role in this problem

This is the conditional form (I) of the window inequality. It turns "the family satisfies (TC)" into the one-sided bound that [[main-theorem-analytic]] needs; together with the families provided by [[top-condition]] it gives (ZF) ([[top-condition-implies-zf]]). The proof uses only the core condition, so (I) is a theorem about real numbers and the arithmetic of the host, with a complete written proof (the window inequality at a point and the balance identity, character averaging and size computations it rests on are in [the excess and the bound at a point](#/book/x-excess)). The ties are forgotten in the proof, so the relation with genuine theta lifts can only come from whether actual families satisfy (TC); see [[tied-chain-condition]] and [[load-bearing-c-identification]].

## Sources

- paper-jaswal-zenodo Proposition 3.4 (the window inequality on hosts) and §3.9.
- paper-adriazola-route §7.4 (the three statements, the arithmetic of the sizes and the exponent \(C+4\)).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean` (`tiedCore_of_chainTied`, `level_gm_le_on_family_scales`); `Development/AutomorphicArithmetic/PrimitiveCosets/WindowInequalityOfArtinInputs.lean` (`FamCoreConstantBounds`, `windowInequality_of_artinInputs`, which calls `core_gm`); `Formalism/SharpRestriction/GlobalSchurBounds/TieGlobal.lean` (`ChainTied.core_of`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopWin.lean` (`ChebyshevInequalityOnWindows`).
