## Definition

The analytic frame and the geometric core meet in a short list of statements: the frame uses them as hypotheses and the geometric core is to prove them. Below we write out the list and then the condition that turns it into mathematics. The notation is that of [[seven-inequalities]] and [[bookkeeping-lemma]]: at a scale \(x\) there is a host field ([[host]]) whose frame group \(A\) is a finite abelian group of order \(n\); there are a set of tops \(T\subset A\) (\(N_T=|T|\)) and a thick set \(T_2\); there is a chain of \(m\) lifts, and each word \(u\) carries a divided lattice \(N_u\), a base lattice \(M_u\), a period pairing \(B_u\colon N_u\to R^\vee\) and a height \(h_u\); \(L=x^\varepsilon\), \(L_a=\log(a\,\mathrm{rd}_E)\) (with \(\mathrm{rd}_E\) the root discriminant of the host field; the error windows require \(L_a\le2x^\varepsilon\)), and \(C,C'\) are constants.

Definition 1 (the interface statements R1–R7). Data at a scale \(x\) satisfy the following statements.

- R1 (slopes): for every word \(u\) there is a second lattice \(N_u^H\subset N_u\otimes\mathbb Q\) with
\[
\Bigl|\mu(N_u)-\mu(N_u^H)-\sum_w\sigma\Bigl(w,\sum_{j=1}^m\bigl(\operatorname{gain}_j+F_j-E_{u,j}\bigr)(w)\Bigr)\Bigr|\le C\,X'' .
\]
- R2 (divisibility and height): \(B_u(N_u)\subset R^\vee\), \(\operatorname{ht}(B_u)\le h_u\), the inequality (A4) holds with error \(C\,N_TaL_a+C\,m(B_0+N_c)x^{C'\varepsilon}\). These are clauses 1, 6 and 7 of the divisibility link condition \((L_{\mathrm{DIV}})\) ([[divisibility-link-condition]]); clauses 8 and 9 of the same link condition are two comparisons of indices, \(\bigl|\sum_w\sigma(w,E_{u,j}(w))-A\log(g_0g_1)\bigr|\le C B_0\) and \(\bigl|(h_u+A\log T_u)-(h_{u'}+A\log T_{u'})\bigr|\le C(N_TaL_a+mB_0)\), where \(A=\sum_\tau a_\tau\) and \(g_0,g_1\) are the two primes carried by the host; they are not part of R2.
- R3 (sizes): with one choice of \(m,k,T,T_2\),
\[
x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2},\quad xm\le k\le n^2x^{1/2-\varepsilon},\quad N_T\ge\tfrac12x^{-\varepsilon/8}n,\quad |T_2|\ge x^{-\varepsilon}n,\quad a\le2xb,
\]
and \(B_0\le2nmb\,x^{\varepsilon}\), \(N_c\le|T_2|\,kb\,x^{2\varepsilon}/n^2\) ([[rank-scale-relation]], [[three-error-shapes]]).
- R4 (the window bound): \(V:=\sum_l\log l\sum_{1\le i<t}\operatorname{length}\text{Ш}_l(E,i)\le\sqrt b\), and for every lift \(j\) the defect at the twisted places satisfies \(\sum_w\ell_we_w\eta_j(w)\le d_{Z_0}(j)\bigl(C(fmbL^2+N_c\log^2x)+V\bigr)\), where \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\), \(e_w\) is the ramification index and \(d_{Z_0}(j)\) is a dimension attached to the \(j\)-th lift ([[sha-window-bound-v]], [[loss-at-twisted-places]]).
- R5 (supply): such data exist at every scale of windows of exponent \(\tfrac32\) ([[supply-theorem]]).
- R6 (the window inequality): on these windows \(G_{\operatorname{cyc}\psi}(x)\le x^{1/2+C\varepsilon}\) ([[window-inequality]]). It follows from the other statements and is not an independent input.
- R7 (thin scales and values at \(x\)): \(|G_\chi(y)|\le\theta y\) for \(y\ge X'/3\); and the three characters of order two of the host, \(\chi_{-q},\chi_{-d},\chi_{qd}\), satisfy \(|G_\chi(x)|\le x^{1/2+\varepsilon}\) and \(|\tfrac{L'}L(1,\chi)|\le C\log x\).

Taken abstractly, R1–R4 and R7 are inequalities between real numbers. The next condition requires these real numbers to be the invariants of a member of an actual family of data.

Definition 2 (the tied-chain condition (TC)). Let \(\mathcal F\) be a [[families-of-lattice-data|family of lattice data]] with parameter \(\varepsilon\), let \(x\) be a scale and \(e_D,e_L\) real numbers. The family \(\mathcal F\) satisfies the **tied-chain condition** (TC) at \(x\) with constants \((K,c_{HH},e_K,C_L)\) if there exist a base member \(i_0\in I_x\), whose frame group we call \(A\); integers \(m,f\); a map \(pt\colon A\to I_x\) choosing a member for every translate \(u_0\in A\); integer top weights \(a,b\); a record \(\mathcal D\) (a set of accounting data as in [[bookkeeping-lemma]]) whose words are those of \(pt(u_0)\), with \(m\) lifts and \(f\) places per lift; and a system of constants \(\mathcal C\) with divisibility exponent \(e_{\mathrm{Div}}\le e_D\), loss exponent \(e_{\mathrm{Loss}}\le e_L\), and exponent of the height parameter (the \(c_F\) of \(H_F\le x^{c_F}b\) in (H10)) at most \(c_{HH}\), such that the following six groups of conditions hold together.

1. Point ties: every \(pt(u_0)\) has the same frame, \(m\), \(f\), \(q\), \(d\) as the base member; the base point of \(pt(u_0)\) is \(u_0\); its top weights are \(a,b\).
2. Global ties: the scalars of the record, \(a,b,b',k,L,L_a,B_0,N_c\), Euler's constant \(\gamma\), the value of \(\tfrac{L'}L(1,\cdot)\), \(v\), \(\log(g_0g_1)\), \(\log\Gamma\), and \(X''\), the node width \(\eta'\) and \(X'\), equal the corresponding quantities of every member \(pt(u_0)\).
3. Local ties: for every \(u_0\) and every word \(u\) of \(pt(u_0)\), the rank \(d_u\), the level \(T_u\), the slopes \(\mu^N_u,\mu^N_{\max,u}\), the height \(h_u\), the base slopes \(\mu^M_u,\mu^M_{\max,u}\) and the local terms \(E_{u,j}\) of the record, together with \(\mu_C=\mu(R^\vee)\), \(\mu_{\min,C}\), \(\Phi\), \(\Gamma\), the sums of colengths and local terms, and the defect \(\delta\), are invariants of the actual lattices \(N_u,M_u,R\) of the member \(pt(u_0)\).
4. Arithmetic ties: \(T\) and \(T_2\) are the set of tops and the thick set of the host; the top weights \(a(h)\) are given by the integer weights; the node of the record at the place of the coefficient field with code \(g\in\{\pm1\}^2\times A\) equals the node \(w_{u_0,j}\) of the member at the same code (the identification of places with elements of a Galois group); for every non-zero additive character \(\psi\), \(\ell(\psi)=\tfrac{L'}L(1,\chi)\) for the primitive character \(\chi\) whose values agree with \(\psi\).
5. The identification (Id): the top weights and nodes of the record are \(a\) and \(w\), \(\gamma_{\mathcal D}=\gamma\), \(\lambda_1=\operatorname{Re}\ell(\chi_C)\), and
\[
\mathrm{ASK}_{\mathcal D}(u_0)=\sum_{\tau\in T}\sum_{j=1}^m\mathrm{ASK}\bigl(a_\tau,\tau,w_{u_0,j}\bigr),
\]
where the right side is the sum over inert primes given by the class field theory data of the host ([[gap-bound-top-inequality]], [[balance-identity]]).
6. Conditions on the numbers: the record has scale \(x\) and parameter \(\varepsilon\); the eleven hypotheses (H1)–(H11) of the bookkeeping lemma hold with constants \(\mathcal C\); the error windows (parameters \(e_K,K\)); the bounds for \(B_0,N_c\); the node sizes, the thin scales and the values at \(x\) (R7, constant \(C_L\)); the cost windows \(2f(x+1)\theta\le1/x\), \(6f(x+1)(\eta'+1)\le b/x\); and the bounds of R3 on \(a,N_T,|T_2|,m,k\).

Groups 1–4 are called the **ties**, group 5 is the identification, and group 6 is the form of R1–R4 and R7 on the record.

## Example

A record that satisfies group 6 need not have anything to do with primes. Take the data of [[seven-inequalities]] for which all seven inequalities are equalities: \(m=f=N_T=1\), \(a=100\), node \(2\), \(v=\pi\), \(\lambda_1=0\), all \(e_i=0\), main term \(\mathrm{Main}=233.4807\), gain \(\Gamma=233.4807\). If the sum over inert primes is replaced by any \(S\le233.4807\), say \(S=200\), and nothing else is changed, the seven inequalities still hold: (A1) asks only for \(S\le\Gamma+e_1\). So the abstract inequalities say about \(S\) only that \(S\le\mathrm{Main}\) plus errors, which is as strong as the conclusion. Group 5 is what makes \(S\) the actual sum over primes; group 3 is what makes \(\Gamma\), \(\mu^N_u\), \(h_u\) the lattice invariants of a chain.

The windows fix the length of the chain. Take \(\varepsilon=\tfrac1{100}\): at \(x=10^{12}\), R3 asks for \(10^{5.88}\le m\le10^{6.06}\), and at \(x=10^{40}\) for \(10^{19.6}\le m\le10^{20.2}\); the relation between ranks and scale takes \(m\asymp x^{1/2-\varepsilon/16}\), about \(10^{5.99}\) and \(10^{19.98}\).

## Role in this problem

The tied-chain condition is the hypothesis of [[window-inequality-on-families]]: as soon as a family satisfies (TC) at the large scales of its windows, and the host conditions, \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\). The proof of this implication drops groups 1–3, the integer weights and the identification of nodes in group 4, and the values at \(x\) in group 6 (which the host conditions supply); it keeps that \(T\) is the set of tops of the host, that \(T_2\) lies in \(A_0\), that \(\ell(\psi)=\tfrac{L'}L(1,\chi)\), the identification and the remaining conditions on the numbers. So (I) itself is a theorem about real numbers and the arithmetic of the host, and all the depth lies in whether actually constructed families satisfy (TC): this is [[top-condition]], which [[assembly-theorem]] and [[global-link-proof]] reduce to link conditions, among which (Id) is the only bridge between the lattices and the primes ([[load-bearing-c-identification]]). Group 3 turns the eleven hypotheses into the seven inequalities for actual lattices, which the earlier parts supply: the gains and losses in [divisibility at finite places](#/book/part-inert), the frame theorem and the heights on [the archimedean side](#/book/part-archimedean), the defect at twisted places in [the window bound for Tate–Shafarevich groups](#/book/gal-sha). The route claims that all of these hold for the actual families.

## Common pitfalls

The eleven hypotheses have no content of their own. Every record with \(\mathrm{ASK}\le\mathrm{Main}+\)errors can be completed to a record satisfying (H1)–(H11), with the same visible quantities (scale, sizes, top weights, nodes, \(\mathrm{ASK}\)) {{status:code-review}}. Conversely, given the sizes, the core hypotheses are equivalent to this top inequality.

A few numbers of the record are not bound by the ties: the parameters \(\eta,e\) of the frame theorem and the height parameter \(H_F\), together with the upper bounds \(\bar\delta,\bar\eta,\bar e\). They are not arbitrary: (H11) asks for \(\eta\le\bar\eta\) and \(e\le\bar e\), and the error windows keep \((\bar\eta+4\sqrt{\bar e})x^{c_F}b\) at the size of the error bracket, so (H9) does not become trivial through a large \(\eta\); and \(\delta\) is tied to the actual defect by group 3.

The bookkeeping lemma allows any value of \(m\), but R3 forces \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\), so the chain has length about \(\sqrt x\); whether this can be realised belongs to the construction of the families, not to the accounting.

The formal statements contain several explicit model records, for instance a record with one word and all slopes zero, which check that the size conditions and the slope conditions can hold together. They are checks of satisfiability, not inputs of (TC) for actual families.

There is also a way to build records from abstract lattice families that sets \(\log\Gamma\) to \(0\). The global ties ask for \(\log\Gamma\) to equal \(\log\Gamma_L>0\) of the member, so such records never satisfy (TC), and the formal statements prove this {{status:code-review}}. No record that satisfies (TC) is built in this way.

## Sources

- paper-adriazola-route §6 (R1–R6 and their names in the archive), §7.4 (R7, and R6 derived from the others), §9 (R5 and the sizes of the ranks).
- paper-jaswal-zenodo §4.1 (the tied chain with TieLocal and the eleven conditions of SizeData2), §3.7 (the core hypotheses).
- paper-rubinstein-zeta §III.6, §III.9 (which parts of the ties are discharged on the final route has not been determined).
- alpoge-lean-archive: `Formalism/SharpRestriction/GlobalSchurBounds/TieGlobal.lean` (`TiePts`, `TieGlobal`, `TieLocal`, `TieArith`, `ChainTied`, `ChainTied.core_of`); `Formalism/SizeWindowBrackets/SChain.lean` (`SizeData₂`, `Ident`, `BNBounds`, `GrowthInequalitySizes`, `GrowthInequalityRemainingHyps`, `CostWindows`, `RestSize`, `ChainCore`, `DataCompletion`, `ChainCoreOfTop`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/PChain.lean` (`exists_data_completion`, `chain_reduction_of_top`); `Formalism/SizeWindowBrackets/ChainSlopeWindows/ErrorExponentBelowOnesFalse.lean` (the model record `sD`); `Formalism/SizeWindowBrackets/Chain2aCoreNoAnalytic.lean` (`mkData`, with `logGam := 0`); `Formalism/LocalToGlobal/GlobalTheory/FamRec.lean` (`GlobalFirstLayerFails`), `FamRecP.lean` (`global_first_layer_fails`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkMu`, `LinkDIV`, `LinkN`).
- Numbers: the example of [[seven-inequalities]]; the range of \(m\) computed from R3 and \(x^{1/2-\varepsilon/16}\).
