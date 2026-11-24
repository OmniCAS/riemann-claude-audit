## Definition

The first inequality (A1) of the accounting asks that the gains dominate the local excess at the inert places, and the second, (A2), asks that the slope of a divided lattice exceed that of the base lattice by the gains ([[seven-inequalities]]). In the formal statements both are supplied by one link condition, which writes the gains as explicit numbers and compares them with the local excess and with colengths. This page states the condition, proves how it gives (A1) and (A2), and explains how it is proved on the route. The notation is that of [[seven-inequalities]], [[bookkeeping-lemma]] and [[hecke-nondegeneracy]].

### Gains and local terms

Fix a member of a family of lattice data at the scale \(x\), and put \(X'=\exp(x^{\varepsilon/3})\) and \(X''=xnX'\). The primes fall into several classes, and the gains can be non-zero only at two of them (the "signal" class and the inert class). For a place \(w\mid p\) of \(\mathbb L\) and the \(j\)-th lift, the **gain** \(\operatorname{gain}_j(w)\) is a number defined by a closed formula:
\[
\operatorname{gain}_j(p)=\sum_{o\ \text{served}}\max\bigl(\operatorname{impr}_j-\operatorname{price}_j,\ \operatorname{base}_j^+\bigr)+\sum_{o\ \text{not served}}\operatorname{base}_j^+ ,
\]
where \(\operatorname{base}_j(p,o)\) is the right side of the valuation estimate on the orbit \(o\), \(\operatorname{impr}_j\) the improved bound at a served orbit, and \(\operatorname{price}_j\) the price of moving a Hecke operator from the target to the source, all written in terms of the top weights and the nodes ([[valuation-estimate-inert]]); the gain is zero for \(p>X''\), and also at primes of the inert class whose Frobenius has trivial image in the frame group. The terms \(\omega(w)\) and \(\iota(w)\) are the two colength terms of [[hecke-nondegeneracy]].

At \(p\), the **local credit** of the top \(\tau\) and the \(j\)-th lift is the truncated ramp sum
\[
V(j,\tau,p)=\sum_{\substack{i\ \text{odd},\ i<\lfloor\log_pa_\tau\rfloor+2}}\max\Bigl(0,\ \frac{a_\tau}{p^i}-w_{j,\tau,p,i}\Bigr),
\]
with real numbers \(w_{j,\tau,p,i}\ge1\) given with the record. It is at most \(\sum_{i\ \text{odd}}a_\tau/p^i=a_\tau p/(p^2-1)\), the credit of an inert prime ([[balance-identity]]). The two explicit logarithmic losses are
\[
\mathrm{fl}(p)=Cf\,N_m^2\log_pa+Cf(\log_pa)^2,\qquad \mathrm{lo}(p)=C(S_c+k+\eta)\log_p(2a)+\mathrm{pr}(p)+\mathrm{or}(p),
\]
where the last two terms are non-zero only at primes of the inert class, and are given in three cases according to the position of \(p\) relative to a threshold \(p_0\) and to \(X'\).

### The condition

Definition (the link condition \((L_G)\) for the gains). A family \(\mathcal F\) of lattice data satisfies **\((L_G)\)** if there are a constant \(C\), a threshold \(x_0\) and a function \(\delta(x)\to0\) such that for every \(x\ge x_0\) and every member at the scale \(x\) the following four clauses hold; one case of \(\mathrm{pr}(p)\) contains the extra term \(b^{\delta(x)}\).

1. The lattice clause: for every word \(u\) and every place \(w\) not above the level prime \(T_u\) of \(u\), the sublattice \(\Lambda_u\) is locally at \(w\) contained in \(\mathfrak p_w^{\lfloor e_w\omega(w)\rfloor}M_u^{\mathrm{ram}}\), and its colength satisfies \(\operatorname{length}_w(M_u^{\mathrm{ram}}/\Lambda_u)\le e_wd_u\bigl(\omega(w)+\iota(w)\bigr)\); if no orbit at \(p\) is served, all three vanish.
2. The orbit clause: the surplus of gain at each served orbit \(o\) is at most \(2mN_oa/p\).
3. The gain clause: at every place \(w\) above a prime \(p\le X''\) of the inert or the signal class, \(0\le\operatorname{gain}_j(w)\le4|T|a/p\), and
\[
\sum_{j=1}^m\sum_{\tau\in T_w}\bigl(V(j,\tau,p)-\mathrm{lo}(p)\bigr)-m\,\mathrm{fl}(p)\le\sum_{j=1}^m\operatorname{gain}_j(w)-\omega(w),
\]
where \(T_w\subset T\) is the set of tops counted at \(w\) (all of \(T\) when \(p\) is in the signal class or \(p\ge X'\)).
4. The defect clause: the set of served orbits is as defined, and the bound on the mean defect holds (the theorem of [[hecke-nondegeneracy]]).

Its companion is the slope relation **\((L\mu)\)**: there is a constant \(C\) such that, for the reference lattice \(N_u^H\) (which is \(\Lambda_u\), placed in the space of \(N_u\)),
\[
\Bigl|\mu(N_u)-\mu(N_u^H)-\sum_w\sigma\bigl(w,s_u(w)\bigr)\Bigr|\le C\,X'',\qquad s_u(w)=\sum_{j=1}^m\bigl(\operatorname{gain}_j+F_j-E_{u,j}\bigr)(w),
\]
with the gain set to zero at a set of dropped primes. The divided lattice is defined as \(N_u=\prod_w\mathfrak p_w^{-\lfloor e_ws_u(w)\rfloor}\Lambda_u\), so the gains enter the slope of \(N_u\) by definition; by the lemma on modifications at finite places, the left side of \((L\mu)\) comes only from the integer parts.

\((L_G)\) is not the weak local–global statement (LG) of [the Galois side](#/book/part-galois) ([[weak-local-global-lg]]): the former is a condition on families of lattice data, the latter a statement about Galois representations, and the two have nothing to do with each other.

## Proof

We explain in turn how \((L_G)\) is proved on the route, how it gives (A2), and how it gives (A1).

### All kernel maps set to zero

Proposition 1 (the proof of \((L_G)\) on the route). On the final route, \((L_G)\) holds for the family classes of the construction, and the proof uses the chain with all kernel maps set to zero {{status:code-review}}. Hence neither the lower bound for the gains needed in (A1) nor the colength bound in (A2) uses the valuation estimate.

The reason is the following. \((L_G)\) is derived from an "admissibility" statement whose clauses are of two kinds: numerical inequalities between gains, colength terms and local credits, and statements that the composite of the chain at \(w\) maps a lattice into \(p^{s}\) times the target lattice. The second kind holds trivially for the zero map, because \(0\) lies in every lattice. The proof applies the general statement to the chain whose kernel maps are all zero. So \((L_G)\) consists of inequalities between the numbers \(\operatorname{gain}_j(w)\), \(\omega(w)\), \(\iota(w)\) defined by closed formulas, together with the colength bound for \(\Lambda_u\); it does not say that these numbers are valuations of any theta kernel. What gives the gains their meaning is something else: after \(N_u\) has been enlarged by the gains, the period pairing still satisfies the integrality \(B_u(N_u)\subset R^\vee\). Only this integrality uses the divisibility of the lifts, that is, the valuation estimate ([[divisibility-link-condition]], [[load-bearing-b-divisibility]]).

### (A2) from the lattice clause

Proposition 2. Suppose \(\operatorname{rk}N_u=d_u\) and the lattice clause holds. Then
\[
\mu(N_u)\ge\mu\bigl(M_u^{\mathrm{ram}}\bigr)+\Gamma+\Phi-E_u-\sum_w\sigma\bigl(w,\iota(w)\bigr)-\sum_w2\ell_w ,
\]
where \(\Gamma=\sum_w\sigma\bigl(w,\sum_j\operatorname{gain}_j(w)-\omega(w)\bigr)\), \(\Phi=\sum_w\sigma\bigl(w,\sum_jF_j(w)\bigr)\), \(E_u=\sum_w\sigma\bigl(w,\sum_jE_{u,j}(w)\bigr)\), and the sums run over the finitely many places given with the record.

Proof. For a sublattice of full rank \(\Lambda\subset M\), the Arakelov degree drops by \(\log\#(M/\Lambda)=\sum_w\operatorname{length}_w(M/\Lambda)\log N(w)\), so \(\mu(\Lambda)=\mu(M)-\sum_w2\ell_w\operatorname{length}_w(M/\Lambda)/\operatorname{rk}\Lambda\); by the lemma on modifications at finite places (Lemma 1 of [[seven-inequalities]]), \(\mu(\mathfrak p_w^{-k}\Lambda)=\mu(\Lambda)+2k\ell_w\). Together,
\[
\mu(N_u)=\mu\bigl(M_u^{\mathrm{ram}}\bigr)+\sum_w\sigma\Bigl(w,\ \frac{\lfloor e_ws_u(w)\rfloor}{e_w}-\frac{\operatorname{length}_w(M_u^{\mathrm{ram}}/\Lambda_u)}{e_w\,d_u}\Bigr).
\]
By the lattice clause the second term is at most \(\omega(w)+\iota(w)\); moreover \(\lfloor e_ws\rfloor/e_w\ge s-1/e_w\) and \(\sigma(w,1/e_w)=2\ell_w\). Since \(\sigma(w,\cdot)\) is linear, inserting the definition of \(s_u(w)\) gives the claim. ∎

This has the shape of (A2): the terms in \(\iota\), the integer parts and the places above the level prime go into the error \(e_2\) ((H7b) of [[bookkeeping-lemma]] and the slope loss \(\mathcal L_u\)). But \(\mu^M_u\) in (A2) is the slope of the base lattice \(M_u\) of the word \(u\) at level \(0\), whereas Proposition 2 uses its pullback \(M_u^{\mathrm{ram}}\) to the space of \(N_u\); the passage from \(\mu(M_u^{\mathrm{ram}})\) to \(\mu^M_u\) belongs to the step of the formal statements that derives (H7) from \((L_G)\) and \((L\mu)\), and has not been traced here. Together with \((L\mu)\) one also gets the upper bound (H7a) for the maximal slope of \(N_u\).

### (A1) from the gain clause

(A1) has the form: for every translate \(u_0\),
\[
S(u_0)-\Gamma\le c\,|T|\,m\,b\,x^{e_L\varepsilon},
\]
where \(S(u_0)\) is the sum over inert primes (the sum of the local excesses), and \(e_L=0\) on the route ([[global-link-proof]]). The structure of the argument is: multiply the gain clause by \(2\ell_we_w\) and sum over the places above primes \(p\le X''\); the main term on the left is the sum of the local credits at these places, the right side is \(\Gamma\); the sums of the logarithmic losses \(\mathrm{lo},\mathrm{fl}\), with the three cases of \(\mathrm{pr},\mathrm{or}\), are absorbed in \(c|T|mb\); there is no gain at \(p>X''\), and the local excess there is estimated separately; the candidate primes that are not served are controlled by the small-share lemma below. As reconstructed, this step comes down to a splitting of a prime sum and bounds for eleven loss sums, which have not been checked one by one {{status:unverified}}. The purely elementary step in it is this.

Lemma (small shares). Let \(\Omega\) be a non-empty finite set, \(P\) a finite set of primes, and \(S_p\colon\Omega\to[0,\infty)\) (\(p\in P\)) with \(\frac1{|\Omega|}\sum_{o\in\Omega}S_p(o)\le s_0\), and let \(\theta>0\). Then there is \(o\in\Omega\) with
\[
\sum_{p\in P}\frac{\log p}p\Bigl(2\cdot\mathbf 1[S_p(o)>\theta]+4S_p(o)\Bigr)\le\Bigl(\frac2\theta+4\Bigr)s_0\sum_{p\in P}\frac{\log p}p .
\]

Proof. \(\mathbf 1[S>\theta]\le S/\theta\) for \(S\ge0\), so the bracket is at most \((2/\theta+4)S_p(o)\). Averaging over \(o\), the mean of the left side is at most the right side; and some member of a finite family of reals is at most their mean. ∎

In the route, \(\Omega\) is the window of top weights, \(S_p=\Sigma(p)\) and \(\theta=x^{-\varepsilon}\). The bound on the mean defect gives \(s_0=m|T|x^{-12}\), and by Mertens' estimate ([[mertens-estimates]]) \(\sum_{p\le X'}\log p/p\le\log X'+2\le2x^{\varepsilon/3}\). So there are top weights for which the candidate primes that are not served have total weight, measured by \(\log p/p\), at most \((x^\varepsilon+2)\,m|T|\,x^{-12}\cdot2x^{\varepsilon/3}\). The record takes such weights.

## Examples

The local credit and its truncation. For \(a=1000\) and \(p=5\) the full credit is \(1000\cdot5/24=208.333\); truncated to the odd \(i<\lfloor\log_51000\rfloor+2=6\), that is \(i\in\{1,3,5\}\), it is \(200+8+0.32=208.32\). With \(w_{j,\tau,p,i}=1\) the ramp sum is \(199+7+0=206\). The upper bound \(4|T|a/p\) for a single lift is \(800\) for one top, far above the credit of one top; a single lift is bounded only by this coarse bound, and the lower bound concerns the \(m\) lifts together. For \(a=1000\) and \(p=7\) the full credit is \(145.833\) and the truncation (\(i\in\{1,3\}\)) gives \(145.773\).

A toy case of the small-share lemma. Let \(\Omega=\{o_1,o_2,o_3,o_4\}\), \(P=\{5,7\}\), \(S_5=(0,0,0.8,0)\), \(S_7=(0.3,0,0,0)\); both means are at most \(s_0=0.2\), and take \(\theta=0.5\). For \(o_2\) and \(o_4\) the left side is \(0\); for \(o_3\) it is \(\tfrac{\log5}5(2+3.2)=1.674\); for \(o_1\) it is \(\tfrac{\log7}7\cdot4\cdot0.3=0.334\). The right side is \((4+4)\cdot0.2\cdot(\tfrac{\log5}5+\tfrac{\log7}7)=1.6\cdot0.5999=0.960\): \(o_1,o_2,o_4\) satisfy the inequality, \(o_3\) does not.

The scales of the route. Take \(\varepsilon=\tfrac1{100}\), \(m\le x^{1/2+\varepsilon/2}\) and \(|T|\le n\approx x^{2+8\varepsilon}\) ([[rank-scale-relation]]). The total weight of the candidate primes that are not served is at most about \(6x^{-9.39}\), whereas \(\sum_{p\le X'}\log p/p\approx x^{\varepsilon/3}\). At \(x=10^{900}\) the first is below \(10^{-8450}\) and the second is about \(10^3\).

## Role in this problem

\((L_G)\) is one of the five inputs of the [[global-link-proof|global link condition]]; it gives (H8), that is (A1), and (H7), that is (A2) together with \((L\mu)\), in the [[bookkeeping-lemma|bookkeeping lemma]]. On the route neither (A1) nor (A2) uses the valuation estimate: \((L_G)\) is proved with all kernel maps set to zero, and the gains are here just numbers defined by closed formulas. The divisibility of the lifts enters the accounting only through the integrality \(B_u(N_u)\subset R^\vee\), which together with the inequality (A4) is the content of the divisibility link condition ([[divisibility-link-condition]], [the gain at inert primes](#/book/i-gain)). So the claim that the gains really come from the divisibility of theta kernels rests, in the formal statements, on the integrality and not on \((L_G)\).

## Common pitfalls

- Thinking that \((L_G)\) is empty because it is proved with zero kernels. The numerical clauses (inequalities between gains and local credits, losses and colengths) and the colength bound for the lattices have content; only the clause about the chain maps is trivial.
- Thinking that \((L_G)\) says that the gains are valuations of theta kernels. It does not; what links the gains to valuations is the integrality \(B_u(N_u)\subset R^\vee\), where \(N_u\) is exactly the lattice enlarged by the gains.
- Reading the bound \(0\le\operatorname{gain}_j(w)\le4|T|a/p\) for a single lift as a lower bound for the gain. The lower bound holds only for the sum over the \(m\) lifts, minus the colength term \(\omega(w)\).

## Sources

- paper-adriazola-route §4.5 ((4.11), (4.13)–(4.15); the proof of LinkG uses zero maps and so does not depend on the valuation estimate; a second proof is not on the final route), §6 (R1).
- paper-jaswal-zenodo §4.1 (the clauses of LinkG and LinkMu), §4.4 (the proof of LinkG sets every kernel chain map to zero).
- paper-rubinstein-zeta §III.5 (the gain clause is an inequality between defined numbers; identifying the gains with valuations takes other hypotheses), §III.6.
- Mertens 1874 (\(|\sum_{p\le x}\log p/p-\log x|<2\)).
- alpoge-lean-archive: `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`flG`, `loG`, `LinkG_at`, `LinkG`, `NprimeMuR`, `LinkMu`, `GlobalTheoremInputs`); `Formalism/LocalRingCardinality/DataParams₂.lean` (`NuH`); `Formalism/LocalRingCardinality/DataDIVDefs.lean` (`LocLe`, `lenLoc`, `NprimeDef`, `NuDef`); `Formalism/LocalToGlobal/GroupLattices/AdmissibleFamilyNoKernel.lean` (`zeroCh`, `chainK_zero`, `vKge_zero`, `admissible_family_no_kernel`, `linkG_without_kernels`, `linkG_fam_noKer`, `link_of_local_closed`); `Formalism/LocalToGlobal/GroupLattices/LinkGConcreteNoKer.lean` (`linkG_concrete_noKer`, `linkG_concrete5`); `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkG.lean` (`GlobalTheory.Top.link_g`); `Formalism/LocalToGlobal/GlobalTheory/LossRequirementsOfSmallShares.lean` (`exists_le_of_sum`, `term_le`, `chosenW_of`, `losses_of_small_share_weight`, `stLoss7`); `Formalism/SharpRestriction/GrowthBounds/PlaneCountTheoremWithConstants.lean` (`linkG_of`, not on the final route); `Formalism/SizeWindowBrackets/QuotientSlopeBoundsWith.lean` (`LossBounds`).
- Numerics: the credits, the truncated sums and the toy example are computed from the definitions.
