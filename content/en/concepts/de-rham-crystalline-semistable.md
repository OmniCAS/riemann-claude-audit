## Definition

Let \(K/\mathbb Q_p\) be a finite extension, \(K_0\) its maximal unramified subfield, \(C_K\) the completion of \(\bar K\) and \(G_K=\operatorname{Gal}(\bar K/K)\). A **\(p\)-adic representation** is a finite-dimensional \(\mathbb Q_p\)-space \(V\) with a continuous linear action of \(G_K\).

### Period rings

Let \(\mathcal O_{C_K}^\flat=\varprojlim_{x\mapsto x^p}\mathcal O_{C_K}/p\) and \(A_{\inf}=W(\mathcal O_{C_K}^\flat)\). There is a \(G_K\)-equivariant surjection \(\theta\colon A_{\inf}\to\mathcal O_{C_K}\) with principal kernel. \(B_{\mathrm{dR}}^+\) is the completion of \(A_{\inf}[1/p]\) along \(\ker\theta\), a complete discrete valuation ring with residue field \(C_K\); with \(\varepsilon=(1,\zeta_p,\zeta_{p^2},\dots)\in\mathcal O_{C_K}^\flat\), \(t=\log[\varepsilon]\) is a uniformiser and \(g(t)=\chi_p(g)\,t\) (\(\chi_p\) the cyclotomic character). \(B_{\mathrm{dR}}=B_{\mathrm{dR}}^+[1/t]\) with filtration \(\operatorname{Fil}^iB_{\mathrm{dR}}=t^iB_{\mathrm{dR}}^+\). \(A_{\mathrm{cris}}\) is the \(p\)-adic completion of the divided-power envelope of \(A_{\inf}\) with respect to \(\ker\theta\), \(B_{\mathrm{cris}}=A_{\mathrm{cris}}[1/p,1/t]\) with Frobenius \(\varphi\), \(\varphi(t)=pt\); and \(B_{\mathrm{st}}=B_{\mathrm{cris}}[u]\), \(u=\log[p^\flat]\), with the monodromy operator \(N=-d/du\). Three basic properties of these rings: \(K\otimes_{K_0}B_{\mathrm{cris}}\to B_{\mathrm{dR}}\) is injective; \((B_{\mathrm{dR}})^{G_K}=K\) and \((B_{\mathrm{cris}})^{G_K}=K_0\); and the fundamental exact sequence
\[
0\to\mathbb Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0 .
\]

### Three classes of representations

For \(B\in\{B_{\mathrm{dR}},B_{\mathrm{st}},B_{\mathrm{cris}}\}\) put \(D_B(V)=(B\otimes_{\mathbb Q_p}V)^{G_K}\); always \(\dim D_B(V)\le\dim_{\mathbb Q_p}V\) (dimension over \(B^{G_K}\)). When equality holds, \(V\) is called **de Rham**, **semistable** or **crystalline** respectively. The inclusions are
\[
\text{crystalline}\subset\text{semistable}\subset\text{de Rham}\subset\text{Hodge–Tate}.
\]
\(V\) is **potentially semistable** if it is semistable over some finite extension of \(K\). \(D_{\mathrm{dR}}(V)\) is a filtered \(K\)-vector space; the positions of the jumps of the filtration, separately for each embedding \(\tau\colon K\to\bar{\mathbb Q}_p\), are the **Hodge–Tate weights**. The convention of this book: if \(V\otimes C_K\cong\bigoplus_iC_K(-i)^{h_i}\), then \(i\) is a Hodge–Tate weight with multiplicity \(h_i\); so the cyclotomic character has Hodge–Tate weight \(-1\). The opposite sign is also common in the literature.

\(D_{\mathrm{cris}}(V)\) is a **filtered \(\varphi\)-module**: a finite-dimensional \(K_0\)-space with a bijective semilinear \(\varphi\) and a filtration on \(K\otimes_{K_0}D_{\mathrm{cris}}(V)=D_{\mathrm{dR}}(V)\). For potentially semistable \(V\), \(D_{\mathrm{pst}}(V)=\varinjlim_L(B_{\mathrm{st}}\otimes V)^{G_L}\) carries \(\varphi\), \(N\) and a discrete action of \(G_K\); after linearising \(\varphi\), Fontaine obtains a Weil–Deligne representation, which takes the place of Grothendieck's monodromy theorem when \(\ell=p\) ([[weil-deligne-representations]]).

For a filtered \(\varphi\)-module \(D\) put \(t_N(D)=v_p(\det\varphi)\) and \(t_H(D)=\sum_ii\dim\operatorname{gr}^iD_K\). \(D\) is **weakly admissible** if \(t_H(D)=t_N(D)\) and \(t_H(D')\le t_N(D')\) for every \(\varphi\)-stable subspace \(D'\) with the induced filtration. For a one-dimensional object weak admissibility is just \(t_H=t_N\); for every weakly admissible module the Newton polygon lies above the Hodge polygon with the same endpoints (Mazur's inequality).

Theorem. (a) (Colmez–Fontaine) \(V\mapsto D_{\mathrm{cris}}(V)\) is an equivalence between the category of crystalline representations and that of weakly admissible filtered \(\varphi\)-modules; the same holds for semistable representations and \((\varphi,N)\)-modules. (b) (Berger, the \(p\)-adic monodromy theorem) Every de Rham representation is potentially semistable.

## Examples

\(\mathbb Q_p(1)\). With basis \(e\), \(g\) acts on \(t^{-1}\otimes e\) by \(\chi_p(g)^{-1}\chi_p(g)=1\), so \(D_{\mathrm{cris}}=K_0\,t^{-1}\otimes e\) with \(\varphi=p^{-1}\), and the filtration jumps at \(-1\). \(t_N=v_p(p^{-1})=-1=t_H\): weakly admissible; \(\mathbb Q_p(1)\) is crystalline with Hodge–Tate weight \(-1\).

Characters of finite order. Unramified characters are crystalline; a ramified character of finite order is not crystalline but becomes so over the finite extension that kills it, so it is potentially crystalline, in particular potentially semistable.

Elliptic curves with good reduction. If \(E/\mathbb Q_p\) has good reduction, \(V=H^1_{\mathrm{et}}(E_{\bar{\mathbb Q}_p},\mathbb Q_p)\) is crystalline, \(D_{\mathrm{cris}}(V)\) is the crystalline cohomology \(H^1_{\mathrm{cris}}\otimes\mathbb Q_p\) of the reduction, \(\varphi\) has characteristic polynomial \(X^2-a_pX+p\), and the Hodge filtration jumps at \(0\) and \(1\), so the Hodge–Tate weights are \(0,1\). \(t_H=1=v_p(p)=t_N\). If \(E\) has complex multiplication and \(p\ge5\) is inert in the CM field, then \(a_p=0\) and both slopes of \(\varphi\) are \(\tfrac12\): the reduction is supersingular and the formal group has height \(2\) ([[formal-groups-height]]).

## Role in this problem

The conditions of the weak local–global statement (LG) at the places \(w\mid\ell\) are all concepts of this page: where \(\pi_w\) is spherical, \(r|_{G_{E_w}}\) is crystalline and de Rham with Hodge–Tate jumps given by the infinitesimal character of \(\pi\); in the abelian and tame cases it is de Rham and potentially semistable, and the Weil–Deligne representation of \(D_{\mathrm{pst}}\) is weakly compatible with the local parameter ([[weak-local-global-lg]]). These conditions are quantified over all abstract period-ring models tied to the concrete period rings. In the stages of the construction of (LG), the crystalline Frobenius is given by Satake parameters, and the closedness statement (Cl) asserts that, for crystalline representations with a fixed multiset of Hodge–Tate jumps, the crystalline Frobenius is continuous under limits ([[limit-statement-lim]]); its classical counterpart is Berger's theorem on limits of crystalline representations, which is related to the weak admissibility of (a). The proof of the loss bound at the twisted places takes Fontaine's basic properties of \(B_{\mathrm{cris}}\) and the local Bloch–Kato theory as literature inputs ([[loss-at-twisted-places]]); the proof of (V) uses the Bloch–Kato Selmer groups \(H^1_f\), whose local condition is exactly “crystalline above \(\ell\)” ([[selmer-groups]]). One component of \(P\) is (b) ([[unitary-group-hypotheses]]).

## Sources

- Period rings and the three classes: Fontaine 1994 (the two papers in Astérisque 223); Brinon–Conrad 2009 (CMI summer school notes); Fontaine–Ouyang (draft textbook).
- Weakly admissible implies admissible: Colmez–Fontaine 2000. The \(p\)-adic monodromy theorem: Berger 2002. Limits of crystalline representations: Berger 2004.
- The crystalline comparison for abelian varieties with good reduction: Fontaine 1982; Faltings 1989. Supersingular reduction and complex multiplication: Silverman 1994 (advanced topics).
- alpoge-lean-archive: `src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/OneSubPhiOntoOfFilZero.lean` (`FontaineBcris`: injectivity, the fundamental exact sequence, regularity and other basic properties of \(B_{\mathrm{cris}}\), as a literature statement); `src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean` (`LocPrime`: abstract period-ring models); `src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/JointApproxOfMem.lean` (`ClosedPhi`).
