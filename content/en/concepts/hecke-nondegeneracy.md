## Statement

The divisibility at an inert prime does not hold on the whole base lattice, only on a sublattice of it ([[valuation-estimate-inert]], [[divisibility-link-condition]]). If that sublattice had large colength, the index would eat up the gain. The statement of this page controls the colength. It says that a Hecke operator is "almost invertible" on a Frobenius orbit, and it has nothing to do with divisibility: the gain is not derived from it, it only decides on how large a lattice the divisibility holds.

### The local setting

Let \(w\) be a place of the coefficient field \(\mathbb L\) above an inert prime \(p\ge5\), and \(o\) a Frobenius orbit at \(p\) of length \(n'\), with positions \(s\in\mathbb Z/n'\). When \(n'\) is even, the local data on the orbit are: the unramified extension \(W\) of \(\mathbb Z_p\) of degree \(n'\) with its Frobenius \(\sigma\); a complete discrete valuation ring \(\mathcal O\) containing \(W\), with a uniformiser \(\varpi\) such that \(\varpi^2=p\); and a dominant weight \(\lambda_s\) of \(\mathrm{GL}_k\) at each position. At the even positions \(\lambda_s\) itself is used, at the odd positions its dual \(\lambda_s^\vee=(-\lambda_{s,k},\dots,-\lambda_{s,1})\); write \(\lambda_s^\ast\) for the weight used. Let \(V_\lambda=\bigotimes_sV_{\lambda_s^\ast}\), where \(V_\mu\) is the dual of the Weyl module of highest weight \(\mu\). A \(W\)-lattice \(L\subset W[\tfrac1p]^k\), twisted by \(\sigma^s\) at the position \(s\) and tensored over the positions, gives an \(\mathcal O\)-lattice \(H(L)\) in \(V_\lambda\).

Let \(r\ge1\). A **Hecke edge of rank \(r\)** is a pair of \(W\)-lattices \(L''\subset L\) with \(pL\subset L''\) and \(L/L''\cong(W/pW)^r\). The sum over the edges of rank \(1\) out of \(L\) is the Hecke operator \(y_o\) at \(p\) ([[hecke-operators]]). Each edge \(e\) gives a lattice \(H_e\) in \(V_\lambda\) and the pairing \(\beta_r(F,G)=G(p^{A_r}F)\) (\(F\in V_\lambda\), \(G\in V_\lambda^\vee\)), where \(A_r\) is the sum of the first \(r\) coordinates of the weights \(\lambda_s^\ast\) at the positions.

Definition 1 (non-degeneracy). Let \(r\ge1\), let \(D,c_*\) be integers with \(4(D+1)\le c_*\), and \(0\le\kappa\le1\). The weight \(\lambda\) is **\((D,\kappa)\)-non-degenerate in rank \(r\)** if for every \(W\)-lattice \(L\) there are edges \(e_1,\dots,e_M\) of rank \(r\) with target \(L\) and vectors \(F_i\in H_{e_i}\) such that:

1. for every other edge \(e'\neq e_i\) of rank \(r\) with the same source, \(F_i\in\varpi^{c_*}H_{e'}\), that is, \(F_i\) separates the edge \(e_i\) from the other edges with the same source;
2. the functionals \(G\mapsto\beta_r(F_i,G)\) on the dual lattice of the target side have a left inverse up to \(p^D\) on a free submodule of rank \(n\ge(1-\kappa)\dim V_\lambda\): there are an injection \(u\colon\mathcal O^n\to H(L)^\vee\) and a matrix \(A\in M_{n\times M}(\mathcal O)\) with
\[
\sum_{i=1}^MA_{ji}\,\beta_r\bigl(F_i,u(x)\bigr)=p^D\,x_j\qquad(x\in\mathcal O^n,\ 1\le j\le n).
\]

(In the route the lattices on both sides are also scaled by \(\varpi^{-t}\) for a level \(t\) and intersected with the lattices given by the edges.) With \(\kappa=1\), \(n=0\) and \(M=0\) the condition holds trivially.

### The defect

The weights on an orbit are determined by the top weights \((a_\tau,c_\tau)\) ([[words-and-codes]]): at the position \(s\) of a top \(\tau\) the first and last coordinates of \(\lambda_s\) are \(a_\tau\) and \(-c_\tau\), and the other coordinates are bounded. The route fixes an explicit threshold \(p_0\) at \(p\) (a power of \(k\) and \(x\)), and defines the **defect** \(\kappa_o\in[0,1]\) of an orbit \(o\) in two cases according to the size of \(p\).

- \(p\ge p_0\): \(\kappa_o\) is the infimum of the \(\kappa\) for which \(\lambda\) is \((D_p,\kappa)\)-non-degenerate in rank \(1\), where \(D_p\) and a level \(t_o\) are given explicitly by the data of the orbit and \(c_*=8(D_p+1)\). Since \(\kappa=1\) always qualifies, the infimum makes sense, and it is attained. A small \(\kappa_o\) means that \(y_o\) is invertible up to \(p^{D_p}\) on most of the rank. If the length \(n'\) of the orbit is odd, the local setting the definition needs (it requires \(n'\) even) does not exist, the condition holds vacuously, and \(\kappa_o=0\).
- \(p<p_0\): the defect is not given by Definition 1 but by the closed formula
\[
\kappa_o=\min\bigl(1,\ K_{II}\,N_o\,r_G^2\,k\,x^{-26}\bigr),
\]
where \(K_{II}\) is a constant, \(N_o\) is the number of tops on the orbit, and \(r_G\) depends only on \(\varepsilon\).

A prime \(p\) is a **candidate** if it is in the inert class, \(p<X'=\exp(x^{\varepsilon/3})\), the order of the orbit is at least \(x^{\varepsilon/4}\), and, when \(p\ge p_0\), no power of \(p\) falls in a narrow band around \(X'\). For a candidate put \(\Sigma(p)=m\sum_o\kappa_o\), the sum over the good orbits at \(p\) (the orbits on which the distribution of the tops satisfies a counting condition); if \(\Sigma(p)\le x^{-\varepsilon}\), all good orbits at \(p\) are **served**.

Theorem (non-degeneracy on average, as the route claims). For every candidate prime \(p\) and every good orbit \(o\) at \(p\), the mean of the defect over the windows of top weights satisfies
\[
\operatorname*{mean}_{(a,b)}\kappa_o(a,b)\le N_o\,x^{-12},
\]
the mean being over the two windows of weights given with the record; for \(p<p_0\) the bound holds for every \((a,b)\). The second half is automatic for large \(x\): \(k\) is about \(x^{9/2+10\varepsilon}\), so \(K_{II}r_G^2k\le x^{14}\) and the closed formula gives \(\kappa_o\le N_ox^{-12}\). The content is in the case \(p\ge p_0\).

### The colength

At \(w\), let \(\mathcal V_p\) be the set of served orbits, \(S_o\) (\(o\in\mathcal V_p\)) the ceiling of the surplus of gain on the orbit \(o\) ([[link-condition-lg]]), \(M_u\) the local lattice at \(w\) of the base lattice of the word \(u\), \(V_u^{\mathrm{ram}}\) the subspace of its ramified part, and \(M_u^{\mathrm{ram}}=M_u\cap V_u^{\mathrm{ram}}\), of rank \(d_u\). The two local terms are
\[
\omega(w)=\epsilon_p+\sum_{o\in\mathcal V_p}m\bigl(\lceil t_o\rceil+D_p+1\bigr),\qquad \iota(w)=2\,\Sigma(p)\max_{o\in\mathcal V_p}S_o ,
\]
where \(\epsilon_p\) is an integer depending only on \(p\) and the global parameters; \(\omega(w)\) is the colength term in the gain \(\Gamma\) ([[seven-inequalities]]). The served sublattice is
\[
\Lambda_u=\Bigl(\sum_{\mathcal V'\subseteq\mathcal V_p}\Bigl(\prod_{o\in\mathcal V'}y_o^m\Bigr)\bigl(p^{\sum_{o\in\mathcal V_p\setminus\mathcal V'}S_o}M_u\bigr)\Bigr)\cap p^{\lceil\omega(w)\rceil}M_u\cap V_u^{\mathrm{ram}} :
\]
for each subset \(\mathcal V'\) of the served orbits, apply \(y_o^m\) at the orbits in \(\mathcal V'\) and multiply by \(p^{S_o}\) at the other served orbits, take the sum of all these images, and intersect with \(p^{\lceil\omega(w)\rceil}M_u\) and with the ramified subspace.

The colength clause (the first clause of the link condition for the gains in the formal statements).
\[
\frac1{e_w}\operatorname{length}_{\mathcal O_w}\bigl(M_u^{\mathrm{ram}}/\Lambda_u\bigr)\le d_u\bigl(\omega(w)+\iota(w)\bigr);
\]
if no orbit at \(p\) is served, then \(\Lambda_u=M_u^{\mathrm{ram}}\) and \(\omega(w)=\iota(w)=0\). In the formal statements this clause is not a corollary of the theorem above but a separate clause of \((L_G)\), proved together with the other clauses of \((L_G)\) ([[link-condition-lg]]).

## Proof

The colength bound comes from the following elementary lemma.

Lemma. Let \(\mathcal O\) be a discrete valuation ring with valuation \(v\) and uniformiser \(\pi\), \(\Lambda\cong\mathcal O^d\), and \(y\colon\Lambda\to\Lambda\) an \(\mathcal O\)-linear map. If there is \(M\colon\Lambda\to\Lambda\) with \(My=\pi^D\), then for every \(m\ge1\)
\[
\operatorname{length}_{\mathcal O}\bigl(\Lambda/y^m\Lambda\bigr)=m\,v(\det y)\le m\,d\,D .
\]

Proof. From \(My=\pi^D\) we get \(\det M\cdot\det y=\pi^{dD}\), so \(y\) is injective and \(v(\det y)=dD-v(\det M)\le dD\). By the elementary divisor theorem there are two bases of \(\Lambda\) in which \(y^m\) is \(\operatorname{diag}(\pi^{c_1},\dots,\pi^{c_d})\), so \(\Lambda/y^m\Lambda\cong\bigoplus_i\mathcal O/\pi^{c_i}\) has length \(\sum_ic_i=v(\det y^m)=m\,v(\det y)\). ∎

The following explanation is heuristic. If at a served orbit \(y_o\) itself had a left inverse up to \(p^{D_p}\) on the share \(1-\kappa_o\) of the rank, the lemma would give a colength of the image of \(y_o^m\) of at most about \(mD_p\) per unit of rank on that part; with the scaling by the level \(t_o\) this is the shape of the term \(m(\lceil t_o\rceil+D_p+1)\) of \(\omega(w)\), and the remaining share \(\kappa_o\), on which there is no control, is paid for in \(\iota(w)\), which is proportional to \(\Sigma(p)\). But Definition 1 gives a left inverse of the pairings \(\beta_1(F_i,\cdot)\), not of \(y_o\); the passage from the former to the colength clause has not been written as an argument. In the formal statements the colength clause is obtained separately, in the proof of \((L_G)\), by a computation of lengths of lattices.

The proof of the theorem itself, as reconstructed, has three steps. First, the \(F_i\) are highest weight vectors for the branching from the group at level \(j+1\) to the group at level \(j\); standard monomial theory, the Pieri rule and the branching rule give integral bases adapted to the edges. Second, the extremal projector of the Lie algebra separates the edges with the same source, which gives condition 1; the inequality \(4(D+1)\le c_*\) makes the separation survive reduction modulo \(p^D\). Third, a count over the windows of weights gives the bound on the mean defect. In the formal statements of the route the mean bound is a clause of the link condition \((L_G)\) for the gains ([[link-condition-lg]]), and it is derived in the proof of \((L_G)\) from two theorems on counting subspaces and a statement on the extremal projector, and the colength clause is proved there as well; the stability of non-degeneracy under finite extensions of the coefficient ring is also proved. These proofs have not been read line by line, and the explicit constants of the extremal projector have not been compared with printed sources.

## Examples

Take \(p=5\), \(d=2\), \(\Lambda=\mathbb Z_5^2\) and \(y=\operatorname{diag}(1,5)\), the shape of a Hecke operator with eigenvalues a unit and \(p\).

- \(\kappa=\tfrac12\), \(D=0\): on the free submodule \(\mathbb Z_5e_1\) of rank \(1\), \(y\) is the identity, and the left inverse costs no power of \(5\).
- \(\kappa=0\), \(D=1\): \(M=\operatorname{diag}(5,1)\) satisfies \(My=5\cdot\mathrm{Id}\), so \(y\) is invertible on the whole lattice up to \(5^1\).

Here \(y^m\Lambda=\mathbb Z_5\oplus5^m\mathbb Z_5\) has colength \(m\), against the bound \(m\,d\,D=2m\) of the lemma. So \(\kappa\) and \(D\) can be traded: asking for less rank costs fewer powers of \(p\).

Conversely, take \(y'=\operatorname{diag}(1,0)\). It is non-degenerate with \(D=0\) on the share \(\tfrac12\), but \(y'^m\Lambda=\mathbb Z_5\oplus0\) is not of full rank, and its colength is infinite. So the defective part has to be paid for separately, which is the term \(\iota(w)\) of the colength clause; it also explains why only primes whose defects are of order below \(x^{-\varepsilon}/m\) are served.

At the scales of the route \(N_ox^{-12}\) is tiny: for \(\varepsilon=\tfrac1{100}\) and \(x=10^{900}\) it is at most \(N_o\cdot10^{-10800}\), while the threshold for serving is \(\Sigma(p)\le x^{-\varepsilon}=10^{-9}\).

## Role in this problem

Non-degeneracy controls the loss, not the gain. It controls the colength of the sublattice \(\Lambda_u\), hence the slope of the divided lattice \(N_u\), and so it enters the inequality (A2) of the accounting and its error term ([[seven-inequalities]]; (H7) and (H8b) of [[bookkeeping-lemma]]). In the formal statements the colength bound and the bound on the mean defect are two clauses of the link condition \((L_G)\) for the gains ([[link-condition-lg]]); the mean bound also decides, through the small-share argument, which primes are served. The divisibility itself holds on \(\Lambda_u\), and it enters the accounting only through the integrality \(B_u(N_u)\subset R^\vee\) of the period pairing ([[divisibility-link-condition]], [[load-bearing-b-divisibility]]). The whole [chapter on the loss](#/book/i-loss) rests on this statement.

## Sources

- paper-adriazola-route §4.5 (the colength bound (4.11); the paragraph on the non-degeneracy of Hecke operators: it is not a divisibility statement, and the gain is not derived from it; last paragraph: standard monomial theory, Pieri and branching rules, the extremal projector, constants not yet compared with the literature).
- paper-jaswal-zenodo §4.1 (the clauses of LinkG).
- Asherova–Smirnov–Tolstoy 1971 (the extremal projector); Goodman–Wallach 2009 (Weyl modules, the Pieri rule and branching rules); Lang 2002 (elementary divisors over a principal ideal domain).
- alpoge-lean-archive: `Formalism/SharpRestriction/GrowthBounds/UnramifiedQuadraticSetting.lean` (`HidaSetting`, `UnramifiedQuadraticSetting`, `IsEdge`, `lamAt`, `Ar`, `GoodRankK`, `LPprimeAt`, `LPprime`, `LPBaseChange`); `Formalism/SharpRestriction/GrowthBounds/DefsInst.lean` (`kapISet`, `one_mem_kapISet`, `KapIDef`, `sInf_mem_kapISet`, `EpDef`); `Formalism/SharpRestriction/GrowthBounds/IsResidueClassZero.lean` (`Cand`, `Sig`, `VV`, `ServedOrbitsContained`, `served_orbits_in_set`, `MeanKappaBound`, `tauP`, `ioP`, `gainP`, `kapLoc`, `kapIIf`, `NP`, `LatticeLengthsAtPlace`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (the first and last clauses of `LinkG_at`); `Formalism/SharpRestriction/GrowthBounds/PlaneCountTheoremWithConstants.lean` (`ExtremalProjectorTools`, `FirstTheoremAtFamily`, `SecondTheoremAtFamily`, `family_kappa_bound`).
