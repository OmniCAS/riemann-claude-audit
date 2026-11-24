## Statement

The load-bearing point (C) is the identification between the lattice data and the sum over primes. Taken abstractly, [[seven-inequalities]] and [[bookkeeping-lemma]] are about real numbers in a record; they say something about primes only when these numbers are lattice invariants of a chain and the sum in the record is the sum over the inert primes of the host. Below we say where this is assumed, where it is used, where the route claims to discharge it, and what has not yet been read.

What is assumed. In [[window-inequality-on-families]], (TC) ([[tied-chain-condition]]) is a hypothesis, and three of its parts together make up the identification:

1. the local ties: the rank, level, slopes, height and local terms of every word in the record, together with \(\mu(R^\vee)\), the gain \(\Gamma\), the sum \(\Phi\) over finite places and the defect \(\delta\), are invariants of the actual lattices \(N_u,M_u,R\) of the member;
2. the identification of nodes: the node of the record at the place of the coefficient field with code \(g\in\{\pm1\}^2\times A\) equals the node \(w_{u_0,j}\) of the member \(pt(u_0)\) at the same code, which identifies the places with elements of the Galois group of the host;
3. the identification (Id) ([[gap-bound-top-inequality]]): the top weights and nodes of the record are the \(a\) and \(w\) of the arithmetic ties, \(\gamma_{\mathcal D}=\gamma\), \(\lambda_1=\operatorname{Re}\ell(\chi_C)\), and for every translate \(u_0\)
\[
\mathrm{ASK}_{\mathcal D}(u_0)=\sum_{\tau\in T}\sum_{j=1}^m\mathrm{ASK}\bigl(a_\tau,\tau,w_{u_0,j}\bigr).
\]

In addition, the arithmetic ties say that \(T\) is the set of tops of the host, that \(T_2\) consists of "digits" in \(A_0\), and that \(\ell(\psi)=\tfrac{L'}L(1,\chi)\); these are not part of the identification, but (Id) uses them through \(T\) and \(\ell\).

Proposition (where the identification is used). The proof of (I) drops the local ties, the identification of nodes, the point ties, the global ties, the integer weights and the values at \(x\); it keeps the above description of \(T\), \(T_2\) and \(\ell\), (Id) and the remaining conditions on the numbers (the lemma of [[window-inequality-on-families]]). (Id) is used in exactly one step: the bookkeeping lemma gives \(\mathrm{ASK}_{\mathcal D}(u_0)\le\mathrm{Main}_{\mathcal D}(u_0)+\mathcal R\), and (Id) replaces the left side by the sum over the inert primes of the host and \(\mathrm{Main}_{\mathcal D}\) by the arithmetic main term, so that by [[balance-identity]] the difference of the two sides is the gap \(\sum_{\tau,j}\operatorname{Re}\mathrm{De}(a_\tau,\tau,w_{u_0,j})\) ([[gap-bound-top-inequality]]). After this step only the arithmetic of the host is used.

Proof: in the window inequality at a point, the bookkeeping lemma involves only the numbers of the record and the balance identity only the numbers of the host; what connects them is (Id), together with the agreement of the \(T\) and \(\ell\) it uses with those of the host. Neither the local ties nor the identification of nodes appears here. ∎

Neither half can be dropped. Without (Id), the bookkeeping lemma bounds a number that has nothing to do with primes. With (Id) but without the local ties, data completion shows that a record satisfying all eleven hypotheses exists as soon as the sum over inert primes satisfies \(\mathrm{ASK}\le\mathrm{Main}+\)errors, so the hypothesis of (I) is as strong as its conclusion {{status:code-review}}. The content of the argument is that both hold at once: the numbers that satisfy the eleven hypotheses are invariants of actual lattices, and the sum in the record is the actual sum over primes.

Where the route claims to discharge it. The route builds the witness of (TC) in [[global-link-proof]]: the record takes the base member's own lattices and the numbers of its host, so the local ties hold by construction; the sum in the record is taken to be the sum of the local quadratic parts at the inert places, and the archive proves, for every family, that this equals the sum over the inert primes of the host; the arithmetic ties come from the codes of the frame of the host. The identification really does its work in the loss (A1): it compares the sum in the record with the gain \(\Gamma\) of the lattices, and this needs the gains to dominate the local von Mangoldt class sums at every inert place, which is the link condition \((L_G)\) together with the small-share loss argument ([[link-condition-lg]]).

## Example

The quadratic case: take the host \(\mathbb Q(\sqrt{-7})\), \(a=10\) and the node \(w=1\). By the example of [[inert-prime-identity]], the left side (the inert primes, together with the term at the ramified prime \(7\)) is \(S=9.1797\), the main term is \(7.4101\), and their difference is \(1.7696=w\,(G-G_\chi)(10)\). If a record wrote its own sum as \(S_{\mathcal D}=7.4101\), the conclusion \(S_{\mathcal D}\le\mathrm{Main}+\mathcal R\) of the bookkeeping lemma would hold for every \(\mathcal R\ge0\) and say nothing. (Id) forces \(S_{\mathcal D}=9.1797\), and the conclusion becomes \(w\,(G-G_\chi)(a/w)\le\mathcal R\): an inequality about primes, whose left side is \(1.7696\) in this example. In the route there are many nodes and tops, and the same mechanism bounds a weighted sum of the values of \(G-G_\chi\) at many points \(a_\tau/w\).

## Evidence and scope

What has been checked: the definition of (TC), and which ties the proof of (I) drops and in which step it uses (Id); the data completion theorem, which shows that the abstract hypotheses are equivalent to the conclusion; and that another way of building records, which never satisfies the global ties, is indeed excluded ([[tied-chain-condition]]).

Three things have not been read to the end. First, the construction of the witness of (TC) has been read at the level of its statements and structure, not traced condition by condition to the six groups. Second, whether the two hypotheses of the divisibility package saying that the lattices are tied and cut up, and its component saying that the local form factors through periods, are discharged on the route of the final theorem has not been determined. Third, the meaning of the twisting defect \(\eta_j(w)\) in the record: it should be the length of a quotient of two lattices at a twisted place, but the statement that connects this component of the record with the lattice length has not been found, and the two declarations cited for it earlier are not in the dependency set of the final theorem. The reconstructions also describe the identification differently: one reads it as the arithmetic tie that identifies places with elements of the Galois group, another reports that the second and third points above are still open.

Questions that a future check has to answer:

1. Starting from the family conditions, does the witness of (TC) satisfy the six groups one by one; in particular, is the sum in the record the sum over the inert primes of the actual host, with weights \(2\log p\) at odd powers and \(\log d\) at the ramified prime?
2. What discharges the tie hypotheses of the divisibility package on the final route?
3. Where is the equality between \(\eta_j(w)\) and the lattice length at twisted places proved, and does the final theorem depend on it?
4. Are the nodes used in (A1) the same as those in (Id)?

## Role in this problem

The identification is the only bridge between the lattices and the primes: the inequalities of the earlier parts are about lattices, the [[balance-identity]] and the averaging over characters are about primes, and (Id) joins the two. Together with the square-root bounds for the twisted characters, the divisibility and loss bounds, and the plus part of the Tate–Shafarevich window bound, it is one of the load-bearing points of the argument ([[load-bearing-a-twisted-bounds]], [[load-bearing-b-divisibility]], [[load-bearing-d-sha-plus]]). In the sense of the Lean kernel the whole dependency closure has been checked by others; "not traced" here means that there is not yet a readable complete proof that the actually constructed data satisfy the identification.

## Sources

- paper-adriazola-route §5 (the sum over inert primes), §6 (the interface statements), §9.2 (TieArith identifies the nodes at places with elements of the Galois group; thick places and codes).
- paper-rubinstein-zeta §III.6 (whether `Tied`, `CutUp` and `l1b` are discharged on the final route was not determined), §III.9 (the meaning of \(\eta_j(w)\) is not established; `TieEta` and `etaN_eq_etaJ` are not in the dependency set of the final theorem).
- paper-jaswal-zenodo §4.1 (`ch_top` derives the inequality \((\star)\) from `SizeData₂`, the error windows, `BNBoundsU` and `IdentU`).
- alpoge-lean-archive: `Formalism/SizeWindowBrackets/SChain.lean` (`Ident`, `DataCompletion`, `ChainCoreOfTop`); `Formalism/SharpRestriction/GlobalSchurBounds/TieGlobal.lean` (`TieLocal`, `TieArith`, `ChainTied`); `Formalism/SharpRestriction/GlobalSchurBounds/FrameCodeOfAdditive.lean` (`AskIsF`, `askIsF`, `losses_family_of_division_side`); `Formalism/SharpRestriction/GlobalSchurBounds/LinkMin.lean` (`linkGLOBAL7_min`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`etaSum`, `LinkN`).
- Numbers: the example of [[inert-prime-identity]] (\(d=7\), \(a=10\), \(w=1\)).
