## Definition

The [[windowed-landau-criterion]] asks only for a bound on a sequence of windows, so the route does not need data at every scale; it needs a "family" with windows: a set of data at every scale of a window set, with the relevant constants independent of the scale. The scale \((x,\varepsilon,J)\) and the derived numbers \(L=x^\varepsilon\), \(b=e^L\), \(a=xb\) and so on are in [[rank-scale-relation]]; a set of data (ranks, host, lattices, record) is described in [[host]] and [[bookkeeping-lemma]].

Definition 1 (family core). Let \(\varepsilon>0\). A **family core** with parameter \(\varepsilon\) consists of:

- a threshold \(x_1>1\); for every real \(x\) an index set \(I_x\); an unbounded **window set** \(\mathcal W\subset\mathbb R\) with \(I_x\neq\varnothing\) for \(x\in\mathcal W\), and \(I_0\neq\varnothing\) (so that the common \(J\) can be read off from a member);
- for every \(x\) and \(i\in I_x\), a set of data \(D(x,i)\) and size data \(L(x,i)\) at the scale \((x,\varepsilon,J)\), with \(J\ge1\) the same for the whole family;
- uniformity across members: the members at one \(x\) have the same ranks, the same set of values of the tops, the same thick set, the same auxiliary primes \(q,d,g_0,g_1\) and the same other integer parameters of the host; their sets of words correspond to each other, and corresponding words have the same code ([[words-and-codes]]);
- uniform constants: \(C_o\) bounds the order \(o\) and \(Q_S/n\), the constants \(C_\Gamma,C_c,C_t\) of the records and the constants of the host are the same for the whole family, and the second top weights have a common upper bound;
- covering: for every \(x>x_1\), every member \(i_0\) at \(x\) and every \(u_0\in A\) (\(A\) the frame group) there is a member \(i\) at \(x\) whose base point is \(u_0\) and whose top weights are those of \(i_0\).

The definition itself puts no restriction on \(\varepsilon\); the families of the route all have \(0<\varepsilon<\tfrac1{52}\), which the lemmas of the construction generally require.

The covering condition says that the members at one scale are exactly the images of one configuration under all translations by \(A\). The balance identity has to be averaged over translations ([[balance-identity]]), and the map \(pt\colon A\to I_x\) of [[tied-chain-condition]] is taken from here.

Definition 2 (windows of a family). Let \(\lambda>1\). A family has **windows of exponent \(\lambda\)** if its window set \(\mathcal W\) has windows of exponent \(\lambda\) ([[windows-of-exponent]]): for every \(y\) there is \(Y\ge y\) with \([Y,Y^\lambda]\subset\mathcal W\).

Definition 3 (families of lattice data). A **family of lattice data** is a family core together with a list of well-formedness conditions on the data and size data of every member and four groups of constants (a preliminary constant and the outer, middle and last lists; see [[closed-conditions]]). The set of families of lattice data with parameter \(\varepsilon\) is written \(\mathcal F_\varepsilon\).

Definition 4 (family classes and host requirements). A **family class** is a predicate on families of lattice data of every parameter \(\varepsilon\). A **host requirement** \(G\) is a predicate on (scale, frame, host, set of tops, rank parameter \(t\)). For \(\lambda>1\), the family class \(C_G(\lambda)\) consists of the families of lattice data that have windows of exponent \(\lambda\) and satisfy \(G\) at every member for every \(x>x_1\). For a primitive character \(\psi\), the host requirement \(R_\psi\) is the conjunction of two conditions: the host conditions of the cyclotomic level \(\operatorname{cyc}\psi\) hold with constant \(4\) ([[host-conditions]]), and the host field \(E\) satisfies the Tate–Shafarevich size condition with parameters \(t\) and \(\sqrt b\) ([[sha-window-bound-v]]).

Definition 5 (the Tate–Shafarevich hypothesis of a family). A family satisfies **(HV)** if there is \(x_0\) such that for every member at every \(x\ge x_0\) the host field satisfies the size condition \(\mathrm{SZ}(E,t,\sqrt b)\): for every prime \(l\) and \(1\le i<t\) the group \(\text{Ш}_l(E,i)\) is finite, and
\[
\sum_l\log l\sum_{1\le i<t}\operatorname{length}\text{Ш}_l(E,i)\le\sqrt b=\exp\bigl(\tfrac12x^{\varepsilon}\bigr).
\]

Definition 6 (host conditions on a family). Let \(\Lambda\) be a [[level]]. A family satisfies the host conditions of \(\Lambda\) if there are \(C\) and \(x_0\) such that for every member at every \(x\ge x_0\) the host conditions hold with constant \(C\).

Definition 7 (containing tied families). A family class \(\mathcal E\) **contains tied families**, written \(\mathrm{Conn}(\mathcal E)\), if there are real numbers \(e_D,e_L\) and \(\varepsilon_1>0\) such that for every \(0<\varepsilon<\varepsilon_1\) there are a family \(\mathcal F\in\mathcal E\) with parameter \(\varepsilon\) and constants \(K,c_{HH},e_K,C_L,x_0\) such that \(\mathcal F\) satisfies (TC) with these constants at every \(x\ge x_0\) with \(x\in\mathcal W(\mathcal F)\).

Proposition. (a) For every family core and every \(y\) there is \(x\ge y\) with \(x>x_1\), \(x\in\mathcal W\) and \(I_x\neq\varnothing\). (b) Let \(\mathcal F\in C_{R_\psi}(\lambda)\). Then \(\mathcal F\) has windows of exponent \(\lambda\), satisfies (HV), and satisfies the host conditions of \(\operatorname{cyc}\psi\) (constant \(4\)).

## Proof

(a) Since \(\mathcal W\) is unbounded, take \(x\in\mathcal W\) with \(x\ge\max(y,x_1+1)\); by Definition 1, \(I_x\neq\varnothing\).

(b) Membership in the class has two parts: windows of exponent \(\lambda\), and \(R_\psi\) at every member for every \(x>x_1\). Take \(x_0=x_1+1\): for \(x\ge x_0\) the second component of \(R_\psi\) is \(\mathrm{SZ}(E,t,\sqrt b)\), which is (HV); the first component is the host conditions with constant \(4\), because the scale data of a member have \(x\)-coordinate \(x\) and parameter \(\varepsilon\), and this is Definition 6. ∎

Part (b) says that in \(C_{R_\psi}(\lambda)\) both (HV) and the host conditions are automatic; for a general requirement \(G\), (HV) is an extra hypothesis ([[top-condition]]).

## Example

An example of a window set: \(\mathcal W=\bigcup_{k\ge1}[2^{4^k},2^{1.5\cdot4^k}]\) consists of the windows \([Y,Y^{3/2}]\) with \(Y=2^{4^k}\); it has windows of exponent \(\tfrac32\) but contains no half-line \([x_0,\infty)\).

The bound in (HV) is tight at small scales and loose at large ones. Take \(\varepsilon=\tfrac1{100}\) and \(x=2^{64}\): \(L=x^\varepsilon=1.558\), \(b=4.751\), \(\sqrt b=2.180\), so at this scale the weighted sum of the lengths of Tate–Shafarevich groups may not exceed \(2.18\); when \(x^\varepsilon=100\), \(\sqrt b=e^{50}\).

The smallest example of the covering condition: the frame group is \(A=\mathbb Z/4\mathbb Z\), and at one scale there are four members with base points \(0,1,2,3\) and the same top weights. The map \(pt\) of [[tied-chain-condition]] sends \(u_0\) to the member with base point \(u_0\).

## Role in this problem

Families of lattice data are the basic objects of [the assembly](#/book/part-assembly). [[window-inequality-on-families]] is a statement about one family (the conditional form (I)), and [[top-condition]] asserts that the classes \(C_G(\lambda)\) contain tied families (the supply (II)). The two must concern the same family and the same window set: two statements that hold on windows can have disjoint windows (property (iv) of [[windows-of-exponent]]), so the window set is part of the family.

More generally one can speak of the window inequality for any "tie predicate": a level \(\Lambda\) satisfies the window inequality for a tie predicate if every family that satisfies the host conditions of \(\Lambda\) and the predicate at the large scales of its windows has \(G_\Lambda(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}\) at the large scales of its windows. The route takes (TC) as the predicate. The formal statements contain two variants: ties at all large scales (then the windows have every exponent, and the criterion without windows applies, [[non-windowed-criterion]]), and a form that does not mention windows; neither is on the final route.

## Sources

- paper-jaswal-zenodo §3.8, §3.9 (host requirements, family classes, (HV) and FamilyClassConnected).
- paper-adriazola-route §9 (R5: the windows and the data at every scale).
- alpoge-lean-archive: `Formalism/SharpRestriction/FamCore.lean` (`FamCore`, `FamCore.exists_pt`, `FamCore.Windows`, `FamCore.coverS_carry`, `DFamCore`); `Formalism/SharpRestriction/ParConsts.lean` (`FamP`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/TopDefs.lean` (`EFamC`, `ChebyshevInequalityForFamily`, `ChebyshevInequalityEventual`); `TopWin.lean` (`ChebyshevInequalityOnWindows`, `ChebyshevInequalityOnFamilyWindows`, `ChebyshevInequalityAtWindowScale`, `TiedAll`, `WinAll`); `Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean` (`FReq`, `FReq.cls`, `GChi`); `DivinNOfHypV.lean` (`HypV`, `FamilyClassConnected`); `ZeroFreeAllOfTopG.lean` (`hypV_of_cls`, `eFamC_of_cls`).
- Numbers: \(b=\exp(x^\varepsilon)\) at \(x=2^{64}\), computed directly.
