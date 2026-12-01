## Content

This page is about integral lattices in crystalline representations: how to describe a \(G_K\)-stable \(\mathbb Z_p\)-lattice by linear-algebra data. There are three classical descriptions: Wach modules over an unramified base, Breuil–Kisin modules and prismatic \(F\)-crystals over any finite extension, and the Dieudonné theory of \(p\)-divisible groups. The rational theory (period rings, crystalline representations, weakly admissible modules) is in [[de-rham-crystalline-semistable]]; Hodge–Tate weights here follow the same convention, the cyclotomic character having weight \(-1\).

### Wach modules

Take \(K=\mathbb Q_p\) (the same holds over unramified extensions of \(\mathbb Q_p\)). Let \(\Gamma=\operatorname{Gal}(\mathbb Q_p(\mu_{p^\infty})/\mathbb Q_p)\), with the cyclotomic character \(\chi\colon\Gamma\cong\mathbb Z_p^\times\). On \(A^+=\mathbb Z_p\llbracket \pi\rrbracket \) put
\[
\varphi(\pi)=(1+\pi)^p-1,\qquad\gamma(\pi)=(1+\pi)^{\chi(\gamma)}-1\quad(\gamma\in\Gamma),\qquad q=\varphi(\pi)/\pi ;
\]
\(\pi\) corresponds to \([\varepsilon]-1\), and \(q\) is the Eisenstein polynomial of \(\zeta_p-1\). A **Wach module** of height at most \(h\) is a finite free \(A^+\)-module \(N\) with a semilinear \(\varphi\) and a commuting semilinear action of \(\Gamma\) such that \(\Gamma\) acts trivially on \(N/\pi N\), \(\varphi(N)\subset N\), and \(N/A^+\varphi(N)\) is killed by \(q^h\).

Theorem (Wach, Berger). \(T\mapsto N(T)\) is an equivalence between the category of \(\mathbb Z_p\)-lattices in crystalline representations of \(G_{\mathbb Q_p}\) with Hodge–Tate weights in \([0,h]\) and the category of Wach modules of height at most \(h\). Modulo \(\pi\), \(N(T)\otimes\mathbb Q_p\) is \(D_{\mathrm{cris}}(T\otimes\mathbb Q_p)\), with the filtration induced by \(\{x:\varphi(x)\in q^jN\}\).

The example is the Tate twists. \(\mathbb Z_p(k)\) has Hodge–Tate weight \(-k\); with basis \(e_k\), its Wach module is
\[
N\bigl(\mathbb Z_p(k)\bigr)=A^+\cdot\pi^{-k}e_k,\qquad\varphi(\pi^{-k}e_k)=q^{-k}\,\pi^{-k}e_k,\qquad\gamma(\pi^{-k}e_k)=\Bigl(\frac{\chi(\gamma)\pi}{\gamma(\pi)}\Bigr)^{k}\pi^{-k}e_k .
\]
Since \(\gamma(\pi)=\chi(\gamma)\pi+O(\pi^2)\), \(\Gamma\) acts trivially on \(N/\pi N\); for \(k\le0\), \(\varphi(N)\subset N\) with cokernel killed by \(q^{-k}\), so the height is \(-k\). The Hodge jump has become a divisibility by \(q\), which is why Wach modules are useful for integrality computations. The same computation shows that \(\gamma\) acts on \(\pi^jN/\pi^{j+1}N\) by multiplication by \(\chi(\gamma)^j\), so \(\gamma-1\) acts there by \(\chi(\gamma)^j-1\).

For Hodge–Tate weights in \([0,p-2]\) there is the older theory of Fontaine–Laffaille, which describes the same objects by strongly divisible lattices. Both theories need a base field unramified at \(p\).

### Breuil–Kisin modules and prismatic \(F\)-crystals

Let \(K/\mathbb Q_p\) be a finite extension with residue field \(k\), \(W=W(k)\), \(\varpi\) a uniformiser and \(E(u)\in W[u]\) its Eisenstein polynomial. Let \(\mathfrak S=W\llbracket u\rrbracket\), with \(\varphi\) the Frobenius on \(W\) and \(\varphi(u)=u^p\). A **Breuil–Kisin module** of height at most \(h\) is a finite free \(\mathfrak S\)-module \(\mathfrak M\) with a \(\varphi\)-semilinear map \(\varphi_{\mathfrak M}\colon\mathfrak M\to\mathfrak M\) whose linearisation \(1\otimes\varphi_{\mathfrak M}\colon\varphi^*\mathfrak M\to\mathfrak M\) has cokernel killed by \(E(u)^h\). Choose compatible \(p\)-power roots of \(\varpi\) and put \(K_\infty=K(\varpi^{1/p^\infty})\); the map \(u\mapsto[\varpi^\flat]\) embeds \(\mathfrak S\) into \(A_{\inf}\), compatibly with the action of \(G_{K_\infty}\).

Theorem (Kisin). Let \(p>2\). There is a fully faithful functor \(T\mapsto\mathfrak M(T)\) from \(G_K\)-stable \(\mathbb Z_p\)-lattices in crystalline representations with Hodge–Tate weights in \([0,h]\) (the convention used above for Wach modules) to Breuil–Kisin modules of height at most \(h\); after base change along \(\mathfrak S\to A_{\inf}\), \(\mathfrak M(T)\) gives back the restriction of \(T\) to \(G_{K_\infty}\).

Breuil–Kisin modules require neither \(K\) unramified nor weights below \(p-1\). Bhatt–Morrow–Scholze place them over \(A_{\inf}\): \(\mathfrak M(T)\otimes_{\mathfrak S}A_{\inf}\) and \(A_{\inf}\otimes T\) agree after a power of \(\mu=[\varepsilon]-1\) is inverted.

More generally, for any finite extension \(K/\mathbb Q_p\), Bhatt and Scholze consider **prismatic \(F\)-crystals** on the absolute prismatic site \((\mathcal O_K)_\Delta\): vector bundles \(\mathcal E\) with a Frobenius isomorphism \(\varphi^*\mathcal E[1/I]\cong\mathcal E[1/I]\) away from the Hodge–Tate divisor.

Theorem (Bhatt–Scholze). The étale realisation is an equivalence between prismatic \(F\)-crystals in vector bundles on \((\mathcal O_K)_\Delta\) and crystalline \(\mathbb Z_p\)-lattices of \(G_K\). Evaluation at the Breuil–Kisin prism recovers Kisin's Breuil–Kisin modules.

This theorem requires neither \(K\) unramified nor a bound on the Hodge–Tate weights, so over ramified local fields it takes the place of Wach modules and Fontaine–Laffaille modules.

### \(p\)-divisible groups

A **\(p\)-divisible group** of height \(h\) is a sequence of finite flat group schemes \(G_n\) of order \(p^{nh}\) with exact sequences \(0\to G_n\to G_{n+1}\xrightarrow{p^n}G_{n+1}\). Examples are \(\mu_{p^\infty}\) (height \(1\)), \(\mathbb Q_p/\mathbb Z_p\) (height \(1\)) and \(E[p^\infty]\) of an elliptic curve (height \(2\)). Over a perfect field \(k\), Dieudonné theory is an anti-equivalence between \(p\)-divisible groups and Dieudonné modules: free \(W(k)\)-modules of rank \(h\) with a semilinear \(F\) and an antisemilinear \(V\), \(FV=VF=p\). Over \(\mathcal O_K\), \(V_pG=T_pG\otimes\mathbb Q_p\) is a crystalline representation with Hodge–Tate weights only \(0\) and \(-1\), and Tate's Hodge–Tate decomposition is
\[
T_pG\otimes C_K\cong\bigl(\operatorname{Lie}G\otimes C_K(1)\bigr)\oplus\bigl(\omega_{G^\vee}\otimes C_K\bigr);
\]
\(p\)-divisible groups over \(\mathcal O_K\) are classified by Breuil–Kisin modules (Kisin's theorem for \(p>2\)) or by prismatic Dieudonné modules. A connected \(p\)-divisible group is the same as a formal group of height \(h\).

## Examples

A supersingular elliptic curve. Let \(E/\mathbb F_p\) have Frobenius trace \(a_p=0\), for instance the reduction of a CM curve at an inert prime \(p\ge5\). The Dieudonné module of \(E[p^\infty]\) has rank \(2\) and \(F\) satisfies \(F^2-a_pF+p=0\), that is \(F^2=-p\); so both slopes of \(F\) are \(\tfrac12\), \(E[p^\infty]\) is connected, and the formal group has height \(2\) ([[formal-groups-height]]).

## Role in this problem

The main line uses Breuil–Kisin modules for the local loss above \(\ell\), in a substitute form written for what is needed; Wach modules and \(p\)-divisible groups are not used. Let \(G_K\) be an open subgroup of \(\operatorname{Gal}(\bar{\mathbb Q}_p/\mathbb Q_p)\). A **Kummer chart** is a \(\Lambda\)-algebra map \(\Lambda\llbracket X\rrbracket\to A_{\inf}\), \(\Lambda=W(\mathbb F_{p^f})\), sending \(X\) to a non-unit Teichmüller lift \(z\) and some \(X^eV+p\) (\(V\) a unit) to a generator \(E\) of \(\ker\theta\); such a chart exists for every \(G_K\), with \(ef=[K:\mathbb Q_p]\). For a crystalline lattice \(L\) the main line cuts out its Kisin module \(\mathcal N\) by the crystalline forms with values in \(B_{\mathrm{dR}}\), and proves a frame theorem: if the jumps of \(L\) lie in \([-h,h]\) and \(\tau=\varphi^{-1}([\varepsilon]-1)\), then \(\tau^h\) maps the \(A_{\inf}\)-span of \(\mathcal N\) into \(A_{\inf}\otimes L\) and back; \(E^h\varphi\) preserves \(\mathcal N\); and \(\mathcal N\) is spanned by \(\operatorname{rk}L\) vectors that are linearly independent over \(A_{\inf}\). The finite height inclusion \(E^n\mathcal N\subseteq\mathfrak S\varphi\mathcal N\) and the equivalence of categories are not stated. With these modules the main line estimates the power of \(p\) after which crystalline classes cup to zero with those of congruent dual lattices ([[kummer-charts]], [[cup-product-bound]], [[few-low-jumps]]). The result: over unramified fields with \(p\ge5\), crystalline classes modulo those cupping to zero have length \(O(1+\text{large weight}/p)\) per low weight plus \(O\bigl(\text{rank}\times(\text{width of the weight intervals}+1)\bigr)\), times the residue degree and the length of \(\mathcal O/p\), and length zero when there are no small negative weights. This bounds the loss above \(\ell\) in the Selmer bound ([[local-loss]]). The supersingular example above has another counterpart in the main line: the formal group of a CM curve at an inert prime has height \(2\) ([[formal-groups-height]]).

## Sources

- Wach modules: Wach 1996; Berger 2004 (Compositio; limits of crystalline representations; Wach modules and \(D_{\mathrm{cris}}\)); Berger 2002. Fontaine–Laffaille: Fontaine–Laffaille 1982.
- Breuil–Kisin modules: Kisin 2006 (Progr. Math. 253); the form over \(A_{\inf}\): Bhatt–Morrow–Scholze 2018 (Publ. IHÉS 128, 4.26–4.34); Cais–Liu 2016. Prismatic \(F\)-crystals: Bhatt–Scholze 2023 (Camb. J. Math.).
- \(p\)-divisible groups and the Hodge–Tate decomposition: Tate 1967; Dieudonné theory: Demazure 1972; prismatic Dieudonné theory: Anschütz–Le Bras 2023.
- Lean (commit `72fead10`): `Lib/PadicHodge/Kisin/KummerChartExistence.lean` (`New.Lift.exists_kummerChart`: existence of Kummer charts); `Lib/PadicHodge/Kisin/Modules.lean` (`New.Lift.KummerChart.JumpLattice.kisinModule`); `Lib/PadicHodge/Kisin/FrameTheorem.lean` (`New.Lift.KummerChart.JumpLattice.frame_theorem`, `New.Lift.KummerChart.JumpLattice.valueFieldPoints_frobKisinAinf_eq_span`: the frame theorem); `New/Congruences/Lifting/CupOrthogonalityBounds.lean` (`New.Lift.KummerChart.dualDefect_eq_zero_and_dualDefect_le`: the bound for the defect).
- Liu, *The Rhythm of Primes*, Appendix B.25, Theorem B.40, p. 483; §42, p. 398.
