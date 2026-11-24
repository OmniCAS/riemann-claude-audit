## Content

This page is about integral lattices in crystalline representations: how to describe a \(G_K\)-stable \(\mathbb Z_p\)-lattice by linear-algebra data. The route uses three such descriptions: Wach modules over an unramified base, prismatic \(F\)-crystals over any finite extension, and the Dieudonné theory of \(p\)-divisible groups. The rational theory (period rings, crystalline representations, weakly admissible modules) is in [[de-rham-crystalline-semistable]]; Hodge–Tate weights here follow the same convention, the cyclotomic character having weight \(-1\).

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

### Prismatic \(F\)-crystals

For any finite extension \(K/\mathbb Q_p\), Bhatt and Scholze consider **prismatic \(F\)-crystals** on the absolute prismatic site \((\mathcal O_K)_\Delta\): vector bundles \(\mathcal E\) with a Frobenius isomorphism \(\varphi^*\mathcal E[1/I]\cong\mathcal E[1/I]\) away from the Hodge–Tate divisor.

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

The cost of descending along \(\gamma\). If \(N\subset N'\) are two Wach modules with \(\pi^HN'\subset N\), removing the powers of \(\pi\) one at a time costs \(\chi(\gamma)^k-1\) at the \(k\)-th step. For \(\ell=11\) and \(\chi(\gamma)=2\) (\(2\) generates \((\mathbb Z/121)^\times\)), the sum of \(v_{11}(2^k-1)\) over \(k\le1100\) is \(120=110+v_{11}(110!)\), while the bound \(H\ell/(\ell-1)^2\) is \(121\). The general formula and its proof are on [[loss-at-twisted-places]]; the range checked is in [the computations](#/computations?at=cyclotomic-descent).

## Role in this problem

The loss bound at the twisted places is the main user of this page: the route lifts a universal cocycle to integral crystalline lattices described by Wach modules, the main term of the descent is the factor \(\chi(\gamma)^k-1\) above, and two local lifting theorems with alternating Hodge jumps are also carried out on Wach modules ([[loss-at-twisted-places]]). This layer of computation is the internal package PC-3, which has not been read to the end ([[package-pc3-wach-modules]]). The primes \(2\) and \(3\) are treated separately; the completions of the host field above \(2\) have unbounded ramification index, so neither Wach modules nor Fontaine–Laffaille modules apply, and the literature inputs of this half of the proof do include the Bhatt–Scholze theorem for crystalline lattices over arbitrary finite extensions ([[lit-bhatt-scholze-integral]]); from the statements alone one cannot tell whether it is needed there. The classical counterpart of the closedness statement (Cl), that crystalline representations with bounded weights stay crystalline in the limit, is proved by Berger with Wach modules ([[limit-statement-lim]]). \(p\)-divisible groups appear in two places: the height-two formal groups of CM elliptic curves at inert primes ([divisibility at finite places](#/book/part-inert)), and the Dieudonné lattices and Grothendieck–Messing deformations in the covolume bound on the archimedean side ([[covolume-bound-shimura]], [[abelian-varieties]], [[package-pc1-local-hodge-tate]], [[lit-prismatic-dieudonne]]).

## Sources

- Wach modules: Wach 1996; Berger 2004 (Compositio, limits of crystalline representations; Wach modules and \(D_{\mathrm{cris}}\)); Berger 2002. Fontaine–Laffaille: Fontaine–Laffaille 1982.
- Prismatic \(F\)-crystals: Bhatt–Scholze 2023 (Camb. J. Math.); Breuil–Kisin modules: Kisin 2006.
- \(p\)-divisible groups and the Hodge–Tate decomposition: Tate 1967; Dieudonné theory: Demazure 1972; prismatic Dieudonné theory: Anschütz–Le Bras 2023.
- paper-adriazola-route §4.6 (the universal cocycle, the Wach realisation and the cost of the descent along \(\gamma\)), §1.3 (the internal package PC-3); paper-rubinstein-zeta §III.9 (the Bhatt–Scholze statement belongs to the half that proves (LN); the degree of the completions above \(2\) is unbounded).
- alpoge-lean-archive: `src/Development/AbelianVarietyTheory/PublishedTheorems/GaloisCohomology₂/BhattScholzeIntegral.lean` (`BhattScholzeIntegral`); `src/Formalism/SharpRestriction/LevelLetterCocycles/LiftingTheory.lean` (`coreWA`).
