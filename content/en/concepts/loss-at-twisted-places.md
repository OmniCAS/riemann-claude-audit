## Statement

The notation is that of [[seven-inequalities]] and [[divisibility-link-condition]]: a member of a family of lattice data at scale \(x\); the coefficient field \(\mathbb L\); for a finite place \(w\), the weight \(\ell_w=\log N(w)/[\mathbb L:\mathbb Q]\) and the ramification index \(e_w\); the chain length \(m\), the parameter \(f\), \(b=e^{x^\varepsilon}\), the scale parameter \(L=x^\varepsilon\), the size parameter \(N_c\), and \(B_0=f\,m\,b\,x^\varepsilon\). A place \(w\) is **twisted** if the local type of the forms at \(w\) differs from the base type. At a twisted place the divisibility at finite places does not apply, and the \(j\)-th lift has a non-negative integer **loss** \(\eta_j(w)\); in the existing reconstructions it is the length of a congruence module. Write the weighted loss
\[
\bar\eta_j=\sum_{w\ \text{twisted}}\ell_w\,e_w\,\eta_j(w).
\]

The \(\text{Ш}\) terms. Let \(E\) be the host field of the member and \(t\) the rank parameter of the chain ([[rank-scale-relation]]), which is also the upper limit of the twists; the relation between ranks and scale gives \(t\le x^{400}\), so these twists lie in the range \(1\le i<\lfloor x^{401}\rfloor\) of the \(\text{Ш}\) window bound (V) ([[sha-budget]]). For a prime \(\ell\) and \(1\le i<t\), \(\text{Ш}_\ell(E,i)\) is the Tate–Shafarevich group of the Tate twist \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) over \(E\) ([[sha-of-tate-twist]]). Put
\[
vv(\ell)=\log\ell\sum_{1\le i<t}\operatorname{len}_{\mathbb Z_\ell}\text{Ш}_\ell(E,i),\qquad V=\sum_\ell vv(\ell).
\]
The **finiteness condition** (SF) asks that these groups be finite for all primes \(\ell\) and \(1\le i<t\).

Definition (the link condition (LN)). A family satisfies **(LN)** if there are constants \(C,x_0\) such that for every \(x\ge x_0\), every member at scale \(x\) satisfying (SF), and every lift \(j\): if the series \(V\) converges, then
\[
\bar\eta_j\le d_{Z_0}(j)\Bigl(C\bigl(f\,m\,b\,L^2+N_c(\log x)^2\bigr)+V\Bigr),
\]
where \(d_{Z_0}(j)\) is a rank at step \(j\). A family satisfies the **defect bound** (DB) if there are constants \(C',x_0\) with \(\bar\eta_j\le D_0\,C'x^\varepsilon(B_0+N_c)\) in the same range, \(D_0\) being the rank at level \(0\). (HV) is the \(\text{Ш}\) window bound in the form used on families: (SF) holds and \(V\le\sqrt b\) ([[sha-window-bound-v]]).

Proposition 1 (the defect bound from (HV)). Let \(\varepsilon>0\) and let the family satisfy (HV), (LN) with constant \(C\), and \(d_{Z_0}(j)=D_0\) for every lift. Then the family satisfies (DB) with constant \(|C|+1\).

Theorem (the loss at the twisted places, as the route claims it). The families constructed by the route satisfy (LN); more precisely, (LN) is closed on the design class, and it is the component \(N_{\mathrm{LN}}\) of the master hypothesis list ([[master-hypothesis-list]]). This is a theorem in the code, traced here only to its statement and the structure of its proof {{status:unverified}}.

## Proof

Proof of Proposition 1. By (HV), (SF) holds, \(V\) converges, and \(V\le\sqrt b\le b\), since \(b=e^{x^\varepsilon}\ge1\). Take \(x\) so large that \((\log x)^2\le x^\varepsilon\), and write \(y=x^\varepsilon\). Then \(f\,m\,b\,L^2=y\,B_0\) and \(N_c(\log x)^2\le y\,N_c\); the bracket is non-negative, so
\[
C\bigl(f\,m\,b\,L^2+N_c(\log x)^2\bigr)\le|C|\,y\,(B_0+N_c).
\]
Also \(f\,m\,y\ge1\), so \(V\le b\le B_0\le y(B_0+N_c)\). Substituting in (LN) and using \(d_{Z_0}(j)=D_0\) gives \(\bar\eta_j\le D_0(|C|+1)\,x^\varepsilon(B_0+N_c)\). ∎

### Mechanism

Here is the mechanism the existing reconstructions give, step by step. First, the loss at a twisted place is the length of a congruence module: the projection of the lattice of integral forms onto a Hecke summand, modulo the integral forms lying in that summand. Second, in the manner of Wiles and Lenstra, the congruence ideal is controlled by lengths of Selmer groups, and these lengths are exactly the \(\text{Ш}\) of Tate twists that (V) bounds. Third, a universal cocycle is lifted to integral crystalline lattices described by Wach modules ([[wach-modules]]); three estimates give the exponents: the torsion of crystalline extensions with trivial quotient, with a constant logarithmic in the Hodge weights (the inputs being theorems of Tate, Sen, Fontaine, Wach, Berger and Bloch–Kato); Berger's description of the Wach lattice by filtration conditions at \(\zeta_{\ell^{s+1}}-1\); and the descent along a generator \(\gamma\) of the cyclotomic Galois group, whose cost is given by the lemma below. Fourth, two local lifting theorems treat Wach modules whose Hodge jumps alternate between large and small at consecutive embeddings (“thick” and “thin” letters), each giving an explicit bound in powers of \(\ell\); the constants and the meaning of the quantities in them are in the reconstruction cited in the sources. Fifth, the primes \(\ell=2,3\) are treated separately.

Lemma 2 (the cost of the descent along \(\gamma\)). Let \(\ell\) be an odd prime, \(u\in\mathbb Z_\ell^\times\) a topological generator, \(H\ge1\) and \(M=\lfloor H/(\ell-1)\rfloor\). Then
\[
\sum_{k=1}^Hv_\ell(u^k-1)=M+v_\ell(M!)\le\frac{M\ell}{\ell-1}\le\frac{H\ell}{(\ell-1)^2}.
\]

Proof. \(u\) generates \(\mathbb F_\ell^\times\) modulo \(\ell\), so for \((\ell-1)\nmid k\), \(u^k\not\equiv1\pmod\ell\) and the valuation is \(0\). Put \(w=u^{\ell-1}\); it generates \(1+\ell\mathbb Z_\ell\), so \(w=1+\ell a\) with \(\ell\nmid a\). If \(j=\ell^sj'\) with \(\ell\nmid j'\), then \(w^{j'}\equiv1+j'\ell a\pmod{\ell^2}\) has valuation exactly \(1\); and for \(z=1+\ell^rc\) (\(r\ge1\), \(\ell\nmid c\)) the binomial expansion gives \(z^\ell=1+\ell^{r+1}c+(\text{terms of valuation}\ge r+2)\), because \(\ell\) is odd. Hence \(v_\ell(w^j-1)=1+v_\ell(j)\). Summing over \(k=(\ell-1)j\), \(j=1,\dots,M\), gives \(M+\sum_{j\le M}v_\ell(j)=M+v_\ell(M!)\). By Legendre's formula \(v_\ell(M!)=(M-s_\ell(M))/(\ell-1)\le M/(\ell-1)\), and both inequalities follow. ∎

On a Wach module, \(\gamma-1\) acts on \(\pi^kN/\pi^{k+1}N\) by \(\chi(\gamma)^k-1\), so removing \(\pi^H\) costs at most the power \(H\ell/(\ell-1)^2\) of \(\ell\): this is the main term of the exponent. The bound is asymptotically sharp: for \(H=(\ell-1)\ell^r\) the ratio of the two sides tends to \(1\).

### Place in the route

The defect bound (DB) enters the conditional form of the divisibility link condition: if (DB) and a covering condition on the twisted places hold, then \((L_{\mathrm{DIV}})\) holds ([[divisibility-link-condition]]), which supports (A3) and (A4) of the accounting ([[seven-inequalities]]). Proposition 1 is one of the two places where the \(\text{Ш}\) window bound enters the family argument; the other is the supply of hosts ([[sha-budget]]). (LN) itself is a component of the master hypothesis list, which requires it to be closed on the design class ([[master-hypothesis-list]]). On the final route it is derived from a set of “Galois preconditions” of each member, facts of the family, and a separate bound at \(\ell=2,3\); the literature inputs of this proof are Fontaine's basic properties of \(B_{\mathrm{cris}}\), global Artin reciprocity, the local Bloch–Kato theory, local Tate duality, the local Euler characteristic, local finiteness, and the Bhatt–Scholze theorem on crystalline lattices ([[de-rham-crystalline-semistable]], [[lit-de-rham-pst]]). This half of the final theorem is also where the open literature statements \(O\) are used, two of whose components are the weak local–global statement (LG) ([[weak-local-global-lg]]).

### How far it has been traced

We read the definitions of (LN), (DB), (SF), the weighted loss and the \(\text{Ш}\) terms, and the statements above are their content; the proof of Proposition 1 in the code follows the proof above step by step. For the theorem that the constructed families satisfy (LN), the reconstructions give the mechanism down to the shared layer of Wach-module computations, the internal package PC-3 ([[package-pc3-wach-modules]]), whose proofs nobody has read to the end; the reconstructions found no published source for the bound. One question is open: among the declarations the final theorem depends on, none identifies \(\eta_j(w)\) with a defect of an index of lattices; declarations that would do so exist, but the final theorem does not depend on them {{status:unverified}}.

## Examples

The cost of the descent in numbers. \(\ell=11\), \(u=2\) (\(2\) generates \((\mathbb Z/121)^\times\)), \(H=1100\): \(M=110\), cost \(110+v_{11}(110!)=110+10=120\), bound \(1100\cdot11/100=121\). \(\ell=3\), \(u=2\), \(H=1458=2\cdot3^6\): \(M=729\), \(v_3(729!)=(729-1)/2=364\), cost \(1093\), bound \(1458\cdot3/4=1093.5\), almost attained. All cases for eight odd primes, four generators each and \(H\le3000\) are in [the computations](#/computations?at=cyclotomic-descent).

How large the threshold is. Proposition 1 uses \((\log x)^2\le x^\varepsilon\). For \(\varepsilon=\tfrac1{100}\) this holds once \(\log x\ge1456.8\), that is \(x\ge10^{632.7}\). At \(x=10^{40}\), \(x^\varepsilon\approx2.51\), \(b\approx12.3\), \(\sqrt b\approx3.51\), while \((\log x)^2\approx8483\), and the inequality is far from true. “For all sufficiently large \(x\)” in (DB) refers to scales of this kind.

## Role in this problem

The loss at the twisted places is part of the “loss bounds” of the load-bearing point (B) ([[load-bearing-b-divisibility]]): the lifts do not preserve integral structures at the twisted places, the part that cannot be removed by twisting is measured by the \(\text{Ш}\) of Tate twists, the window bound (V) presses it down to \(\sqrt b\), and Proposition 1 absorbs it in the errors of the accounting. The mechanism of this page is where the route leans hardest on \(p\)-adic Hodge theory.

## Sources

- paper-adriazola-route §4.6 (the congruence module, the universal cocycle, the Wach realisation, the cost of the descent along \(\gamma\), \(\lfloor H/(\ell-1)\rfloor+v_\ell(\lfloor H/(\ell-1)\rfloor!)\le H\ell/(\ell-1)^2\), the two local lifting theorems and the constants \(40\,\mathrm{Sg}\), \(32\), \(31.108\)), §6 (the two bounds of the interface statement R4), §1.3 (the internal package PC-3).
- paper-jaswal-zenodo §5, Table 1 (no published source for the bound was found).
- paper-rubinstein-zeta §III.9 (equation (III.257); the identification of \(\eta_j(w)\) with a defect of lattice indices is not established in the declarations read).
- Congruence modules and Selmer groups: Wiles 1995; Lenstra 1995. Wach modules: Wach 1996; Berger 2004.
- alpoge-lean-archive: `src/Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`etaSum`, `vvTerm` (the sum over \(1\le i<t\), where \(t\) is the chain rank `Ranks.t` of the rank data), `ShaFinOdd`, `LinkN_at`, `LinkN`, `DIVinN_at`, `DIVinN`, `LinkEta`); `src/Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean` (`HypV`, `vvRecord`, `divinN_at`, `divinN_of_hypV`); `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkNFam.lean` (`linkN_of_twGood_galoisPreconditions`, `linkN_of_boundAtTwoThree_slot`); `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean` (`published_results_local`: the literature inputs of this proof); `src/Formalism/SharpRestriction/LevelLetterCocycles/LiftingTheory.lean` (`coreWA`).
