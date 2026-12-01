## Statement

\(p\)-adic Hodge theory has the following basic theorems: potential semistability of de Rham representations, lattices in crystalline representations and prismatic \(F\)-crystals, properties of Fontaine's period ring \(B_{\mathrm{cris}}\), and Dieudonné theory and the Hodge–Tate sequence for \(p\)-divisible groups over \(\mathcal O_C\) ([[de-rham-crystalline-semistable]]). Let \(K/\mathbb Q_p\) be finite, \(C=\widehat{\bar K}\), \(A_{\mathrm{inf}}=W(\mathcal O_{C^\flat})\), \(\theta\colon A_{\mathrm{inf}}\to\mathcal O_C\), and \(\xi\) a generator of \(\ker\theta\).

**Theorem 1** (Berger). Every de Rham representation of \(G_K\) is potentially semistable.

**Theorem 2** (Bhatt–Scholze). Every stable \(\mathbb Z_p\)-lattice \(T\) in a crystalline representation of \(G_K\) is realised by a prismatic \(F\)-crystal \(\mathcal E\) on \((\mathcal O_K)_{\Delta}\): \(\mathcal E(A_{\mathrm{inf}})\otimes W(C^\flat)\cong W(C^\flat)\otimes T\), compatibly with \(\varphi\) and \(G_K\); \(G_K\)-maps between lattices come uniquely from maps of \(F\)-crystals. The same holds for lattices with coefficients in the integers of a finite extension of \(\mathbb Q_p\).

**Theorem 3** (properties of \(B_{\mathrm{cris}}\)). The tensor map, \(\varphi\) and \(B_{\mathrm{cris}}\to B_{\mathrm{dR}}\) are injective; the fundamental sequence \(0\to\mathbb Q_p\to B_{\mathrm{cris}}^{\varphi=1}\to B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\to0\) is exact; \(\varphi-1\) is surjective on \(\operatorname{Fil}^0\); and \(B_{\mathrm{cris}}\) is \((\mathbb Q_p,G_K)\)-regular.

**Theorem 4** (Dieudonné theory of \(p\)-divisible groups). A \(p\)-divisible group \(G\) over \(\mathcal O_C\) has functorial \(M(G)\) (a free \(A_{\mathrm{inf}}\)-module of rank the height of \(G\), with a Frobenius and \(\varphi(\xi)M\subset\varphi(M)\)) and \(D(G)\): \(M\to D\) is \(\theta\)-linear and surjective with kernel \(\xi M\), and there is an exact sequence \(0\to\omega_G\to D(G)\to\operatorname{Lie}G^\vee\to0\). More strongly, \(G\mapsto M(G)\) is an equivalence from \(p\)-divisible groups to Breuil–Kisin–Fargues modules.

**Theorem 5** (Fargues). Let \(G\) be a \(p\)-divisible group over \(\mathcal O_C\) with its Weil pairing. An \(x\in T_pG\otimes\mathcal O_C\) vanishes under the Hodge–Tate map \(T_pG\otimes\mathcal O_C\to\omega_{G^\vee}\) exactly when \(x\) is orthogonal to the kernel of \(T_pG^\vee\otimes\mathcal O_C\to\omega_G\). This is an integral form of the exactness of the Hodge–Tate sequence over \(C\). The two are equivalent: both sides are saturated submodules of the free \(\mathcal O_C\)-module \(T_pG\otimes\mathcal O_C\) (kernels of maps to torsion-free modules and annihilators of arbitrary sets are saturated), and since \(\mathcal O_C\) is a valuation ring, two saturated submodules that agree after \(\otimes C\) are equal; the equality after \(\otimes C\) is exactly the exactness in the middle of the Hodge–Tate sequence.

### The form used

The basic objects of the main line are potentially crystalline representations, not de Rham or semistable ones; Theorems 1 and 4 are not used. Theorem 3 is used with Colmez's \(B_{\max}\) in place of \(B_{\mathrm{cris}}\), and the period \(t\) is built without logarithms; with \(B=B^+[1/\mu]\) (\(\mu=[\varepsilon]-1\)), what is used is the surjectivity of \((\varphi-1,\text{inclusion})\colon B\to B\times B_{\mathrm{dR}}/B_{\mathrm{dR}}^+\) in the fundamental exact sequence and part of Fontaine's regularity (the invariants of the fraction field of \(B\) already lie in \(B\)). Theorem 2 occurs only in a substitute form: for a Kummer chart (a map into \(A_{\mathrm{inf}}\) sending \(X\) to a Teichmüller lift and some \(X^eV+p\) to a generator of \(\ker\theta\)), a crystalline lattice has a Kisin module, built from a “frame” of a period matrix; neither the equivalence of categories nor \(E^nN\subseteq S\varphi N\) is stated. Theorem 5 does not occur for \(p\)-divisible groups; the main line uses the primitive comparison theorem and the Hodge–Tate map for proper smooth varieties ([[padic-comparison-in-lib]]). In addition, limits of crystalline representations with bounded weights are crystalline ([[trace-limit]]).

## Example

Take \(V=\mathbb Q_p(1)\) with basis \(e\), \(ge=\chi(g)e\), \(\chi\) the cyclotomic character. \(t=\log[\varepsilon]\in B_{\mathrm{cris}}^+\) satisfies \(g(t)=\chi(g)t\), \(\varphi(t)=pt\), and \(t\in\operatorname{Fil}^1B_{\mathrm{dR}}\setminus\operatorname{Fil}^2\). So \(t^{-1}\otimes e\) is \(G_K\)-invariant,
\[
D_{\mathrm{cris}}(V)=K_0\cdot t^{-1}\otimes e,\qquad \varphi(t^{-1}\otimes e)=p^{-1}\,t^{-1}\otimes e ,
\]
and the filtration jumps at \(-1\). Since \(\dim D_{\mathrm{cris}}=1=\dim V\), \(V\) is crystalline, hence de Rham and semistable (without extending the field), and Theorem 1 is trivial here. Weak admissibility: the Newton slope \(v_p(p^{-1})=-1\) equals the Hodge jump \(-1\).

An extreme case of Theorem 5: \(G=\mu_{p^\infty}\), \(G^\vee=\mathbb Q_p/\mathbb Z_p\) is étale, \(\omega_{G^\vee}=0\), so the Hodge–Tate map is zero and the left side is everything; on the right, \(T_pG^\vee\otimes C\to\omega_G\otimes C\) is an isomorphism, its kernel is zero and its annihilator is everything.

## Role in this problem

The main line uses these forms on the Galois side of Theorem C. Kisin modules on Kummer charts are used to lift crystalline extension classes in large weight and to bound cup products of crystalline classes and the number of low jumps ([[kummer-charts]], [[safe-moves]], [[few-low-jumps]], [[cup-product-bound]]); crystalline cocycles and period rings bound the local loss above \(\ell\) ([[local-loss]]). The Galois representations of eigenforms on definite unitary groups are built by \(\ell\)-adic limits, and crystallinity passes to them because limits of crystalline representations with bounded weights are crystalline ([[trace-limit]], [[galois-reps-definite-unitary]]).

## Sources

- Fontaine 1994 (Astérisque 223, period rings and \(p\)-adic representations); Colmez 1998 (Ann. of Math. 148, \(B_{\max}\), III.2–III.3); Berger 2002 (the \(p\)-adic monodromy theorem); Kisin 2006 (crystalline representations and \(F\)-crystals); Bhatt–Morrow–Scholze 2018 (Publ. IHÉS 128); Bhatt–Scholze 2023 (prismatic \(F\)-crystals and crystalline Galois representations); Scholze–Weinstein 2013 (classification of \(p\)-divisible groups); Fargues 2008 (the Hodge–Tate sequence); Brinon–Conrad 2009 (CMI notes).
- Lean (commit `72fead10`): `Lib/PadicHodge/PeriodRings/DeRhamPeriods.lean` (`New.Period.exists_tPeriod`, `New.Period.Bmax.fundamental_sequence_surjective`); `Lib/PadicHodge/Crystalline/Regularity.lean` (`New.Period.fontaine_regularity`); `Lib/PadicHodge/Kisin/FrameTheorem.lean` (`New.Lift.KummerChart.JumpLattice.frame_theorem`: Kisin modules on Kummer charts); `Lib/PadicHodge/Limit/TraceLimit.lean` (limits of crystalline representations with bounded weights).
- Liu, *The Rhythm of Primes*, Appendix B.25, Theorem B.40, p. 483; §42.1, p. 398.
