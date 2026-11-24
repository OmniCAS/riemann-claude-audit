## Definition

The [[host-field-existence|host field]] depends only on \(\psi\), \(e\) and the pair of primes \((q,d)\). At a scale \(x\) of a window the accounting also needs the remaining data matched to the scale: tops, a thick set, primes for the levels, and a few analytic conditions. A host carrying these data is called a good host.

A scale is given by \(x>1\), \(0<\varepsilon<\tfrac1{52}\) and \(J\ge1\), and we put
\[
b=e^{x^\varepsilon},\qquad a=xb,\qquad X'=\exp\bigl(x^{\varepsilon/3}\bigr),\qquad b'=\frac a{X'},\qquad \delta_1=x^{-\varepsilon/8}.
\]
The ranks \(n,m,k,r,t\) satisfy [[rank-scale-relation|the relation between scale and ranks]]: \(x^{2+8\varepsilon}\le n\le2x^{2+8\varepsilon}\), \(\sqrt{x\delta_1}\le m\le2\sqrt{x\delta_1}\), \(x^{9/2+10\varepsilon}\le k\le2x^{9/2+10\varepsilon}\), \(r=k+m-1\), \(t\le x^{400}\). The host field \(E\) has Galois group \(\mathcal G=(\mathbb Z/2)^2\times H\) with \(|H|=n\), \(A_0\le H\) is a cyclic subgroup of index \(o\), \(n_0=n/o\), \(Q_S\) is the conductor of the \(H\)-component, and \(K_0=\mathbb Q(\sqrt{-d})\). For integers \(g\ge2\) and \(N\ge1\), let \(B_N(g)\) consist of \(g\) and of the primes \(l\) such that \(l^{4v}>g^c\) for some \(1\le c\le N\), where \(l^v\Vert g^c-1\).

Definition (good host). Let \(C_8\ge1\) and \(C_5,c_6,C_b,C_{T_2}>0\) (\(C_{T_2}\) is the constant in the size of the thick set in (G6)). A host together with the following data is a **good host** at the scale \(x\) if:

(G1) The pair. There is \(Y\) with \(x^{1/J}\le Y\le x\) such that \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\), \(\tfrac12Y^{\varepsilon/5}<\log q\le Y^{\varepsilon/5}\), \(\tfrac12Y^{\varepsilon/5}\log^2Y<\log d\le Y^{\varepsilon/5}\log^2Y\), \((-d/q)=1\), \((-d/p)=1\) for primes \(p\le Y^{\varepsilon/5}\), and \(\log(Q_Sqd)\le2Y^{\varepsilon/5}\log^2Y\).

(G2) Values of three quadratic characters at \(x\). For the primitive characters \(\chi\) inducing \((\tfrac{-q}\cdot)\), \((\tfrac{-d}\cdot)\) and their product, \(|\widehat G_\chi(x)|\le x^{1/2+\varepsilon}\) and \(|\tfrac{L'}L(1,\chi)|\le C_5\log x\); and \(|\operatorname{Re}\tfrac{L'}L(1,(\tfrac\cdot d))|\le x^\varepsilon\).

(G3) Boxes. Every real character of \(E\) whose conductor is divisible by \(q\) or \(d\) has a zero-free box ([[good-pair-of-primes]]).

(G4) Thin scale. For the primitive character \(\chi\) induced by every character of \(\operatorname{Gal}(E/\mathbb Q)\) and every \(y\ge X'/3\), \(|\widehat G_\chi(y)|\le y\exp(-c_6x^{\varepsilon/8})\) ([[real-box-thin-scale]]).

(G5) Tops. A set \(T\subseteq H\) with \(\tfrac12\delta_1n\le|T|\le2\delta_1n\) that has the [[host-conditions|expected shares]] up to an error \(x^{-1+\varepsilon}\): the proportion of \(T\) in \(A_0\) is \(\tfrac4{3o+1}\), and in each other coset \(\tfrac3{3o+1}\); and the condition (Bad): for the primes \(p<X'\) of a certain class whose Frobenius element in \(H\) has order at least \(x^{\varepsilon/4}\), the number of \(\tau\in T\) that fail a local condition of distribution along the Frobenius orbit, averaged with the weights \(\log p/p\), is at most \(4C_bx^{-2}\delta_1n\).

(G6) Thick set. A set \(T_2\) of non-negative integers with \(4L_ws<n_0\) for \(s\in T_2\) (\(L_w\) an integer of the order of \(\log x\)), without distinct \(s_1,s_2,s_3\in T_2\) and integers \(i\ne j\), \(0<|i|,|j|\le L_w\), with \(j(s_2-s_1)=i(s_3-s_1)\), and with \(|T_2|\ge\frac{n_0}{L_w}\exp\bigl(-C_{T_2}\sqrt{\log n_0\log L_w}\bigr)\) and \(|T_2|\ge x^{-\varepsilon}n\). The thick places are \(s\,a_0+u_0\), with \(a_0\) a generator of \(A_0\).

(G7) Primes for the levels. Two primes \(g_0\ne g_1\) with \((kb)^8\le g_i\le2(kb)^8\), \(g_i=\pi_i\bar\pi_i\), \(\pi_i\in\mathcal O_{K_0}\), \(\pi_i\equiv1\pmod{Q_Sqd}\), and \(B_r(g_0)\cap B_r(g_1)=\varnothing\); two primes \(p_e\ne p_e'\equiv1\pmod{\operatorname{lcm}(15,Q_Sqd)}\) and a prime \(q_0\equiv1\pmod{Q_Sqd}\), \(q_0\ne p_e,p_e'\), all three at most \((Q_Sqd)^{C_8}\). The primes for the levels are these five, \(g_0,g_1,p_e,p_e',q_0\); they are pairwise distinct (in particular \(p_e,p_e'\ne g_i\)), prime to \(Q_S\), and split in \(K_0\).

(G8) Constants. \(J\le C_8\), \(o\le C_8\), \(Q_S\le C_8n\); the splitting bound of (F4) is at least \(\lfloor x^{\varepsilon/(5J)}\rfloor\); the auxiliary ideal of \(K_0\) is the unit ideal.

## Statement

Proposition (existence of good hosts). For \(0<\varepsilon<\tfrac1{52}\) and \(C_0\ge1\) there are constants \(C_{T_2}\), \(C_8\ge C_0\), \(c_6,C_b>0\) and \(x_0\) such that: if \(x\ge x_0\), the ranks satisfy the relation with the scale and are admissible, \(J,o,M\le C_0\), \(Q_S\le C_0n\), \(Q_S\mid\operatorname{lcm}(2^{e+2},M)\), \(x^{1/J}\le Y\le x\), \((q,d)\) is a [[good-pair-of-primes|good pair of primes]] for \((M,\varepsilon,Y,x)\), and the field satisfies (F1)–(F4) of [[host-field-existence]] with the bound \(\lfloor Y^{\varepsilon/5}\rfloor\), then the host extends to a good host with \(C_5=4\) whose tops have the expected shares up to an error \(x^{-1+\varepsilon}\).

The proof uses three elementary lemmas.

Lemma 1 (a set without short relations). For integers \(n_0\ge1\) and \(L\ge2\) there is a set \(T_2\) of non-negative integers with \(4Ls<n_0\) for \(s\in T_2\), without distinct \(s_1,s_2,s_3\in T_2\) and \(i\ne j\), \(0<|i|,|j|\le L\), with \(j(s_2-s_1)=i(s_3-s_1)\), and with \(|T_2|\ge\frac{n_0}L\exp\bigl(-36\sqrt{\log n_0\log L}\bigr)\).

Lemma 2 (three primes from Linnik's theorem). If there is \(A\ge1\) such that every \(M\ge2\) has a prime \(p\equiv1\pmod M\) with \(p\le M^A\), then every \(M\ge2\) has three distinct primes \(p_i\equiv1\pmod M\) with \(p_i\le M^{A(1+A)^2}\).

Lemma 3 (disjoint exceptional sets). Let \(Y\ge2\), \(N\ge1\), and let \(\mathcal P\) be a finite set of primes in \([Y,2Y]\) with \(|\mathcal P|>(3N+1)\bigl(1+2N^2(Y^{3/4}+1)\bigr)\). Then for every \(g_1\in\mathcal P\) there is \(g_0\in\mathcal P\) with \(B_N(g_0)\cap B_N(g_1)=\varnothing\), and \(g_0\ne g_1\).

## Proof

Lemma 1 (Behrend's construction, [[behrend-construction]]). Put \(N=n_0/(4L)\) and \(\lambda=\log(8L)\). If \(n_0<L\) or \(\log N\le8\lambda\), the right side is at most \(1\); take \(T_2=\{0\}\). Otherwise let \(D=\lfloor\sqrt{2\log N/\lambda}\rfloor\ge4\), \(B=\lfloor N^{1/D}\rfloor\) and \(g=\lfloor B/(2L)\rfloor\), so that \(B^D\le N\) and \(g\ge N^{1/D}/(8L)\). For digit vectors \(v\) with \(0\le v_\nu<g\) put \(s(v)=\sum_{\nu<D}v_\nu B^\nu\); it is injective, and \(4Ls(v)<4LB^D\le n_0\). The number \(\sum_\nu v_\nu^2\) takes at most \(Dg^2\) values, so some sphere \(\sum_\nu v_\nu^2=\varrho\) contains at least \(g^{D-2}/D\) vectors; let \(T_2\) be their images. If \(j(s_2-s_1)=i(s_3-s_1)\), the integers \(c_\nu=j(v^{(2)}_\nu-v^{(1)}_\nu)-i(v^{(3)}_\nu-v^{(1)}_\nu)\) satisfy \(|c_\nu|\le2L(g-1)<B\) and \(\sum_\nu c_\nu B^\nu=0\), and induction on \(\nu\) gives \(c_\nu=0\) for all \(\nu\); so the three vectors are collinear, while a line meets a sphere in at most two points. Size: \(g^{D-2}/D\ge N\exp(-\tfrac2D\log N-D\lambda-\log D)\); by the choice of \(D\) the exponent is at least \(-5\sqrt{\lambda\log N}\ge-10\sqrt{\log n_0\log L}\), and \(\sqrt{\log n_0\log L}\ge\log2\) absorbs the factor \(\tfrac14\).

Lemma 2. Take \(p_1\equiv1\pmod M\) with \(p_1\le M^A\); then \(p_2\equiv1\pmod{Mp_1}\) with \(p_2\le(Mp_1)^A\le M^{A(1+A)}\); then \(p_3\equiv1\pmod{Mp_1p_2}\) with \(p_3\le M^{A(1+A)^2}\). Since \(p_2>Mp_1\) and \(p_3>Mp_1p_2\), the three are distinct.

Lemma 3. Fix \(g\) and \(c\). If four distinct primes \(l_i\) satisfied \(l_i^{4v_i}>g^c\), then \(\prod l_i^{v_i}>g^c\) would divide \(g^c-1\), a contradiction; so each \(c\) contributes at most three primes and \(|B_N(g)|\le3N+1\). Fix a prime \(l\) and \(c\), and let \(w\) be the least integer with \(l^w>Y^{c/4}\). If \(g\in[Y,2Y]\) has \(l\in B_N(g)\) through \(c\), then \(g^c\equiv1\pmod{l^w}\); the unit group modulo \(l^w\) is cyclic (for \(l=2\), a group of order at most \(2\) times a cyclic group), so \(y^c\equiv1\) has at most \(2c\) solutions, and each residue class contains at most \(Y/l^w+1<Y^{3/4}+1\) integers of \([Y,2Y]\). Summing over \(c\le N\) and allowing \(g=l\), the prime \(l\) lies in at most \(1+2N^2(Y^{3/4}+1)\) of the sets \(B_N(g)\). So at most \((3N+1)(1+2N^2(Y^{3/4}+1))<|\mathcal P|\) of the sets \(B_N(g)\) meet \(B_N(g_1)\); and \(g_0\ne g_1\) because \(g_1\in B_N(g_1)\).

Proposition. The data are built item by item.

(G1)–(G3) are properties of a good pair of primes ([the auxiliary pair of primes](#/book/h-primes)); the bound for \(\log(Q_Sqd)\) follows from \(Q_S\le C_0n\) and \(\log d\le Y^{\varepsilon/5}\log^2Y\), and \(q\ne3\) from \(\log q>\tfrac12Y^{\varepsilon/5}\).

(G4) follows from the classical zero-free region and the boxes of (G3): \(\exp(-c_6x^{\varepsilon/8})\) is far larger than the relative error that the zero-free region gives at \(y\ge\exp(x^{\varepsilon/3})/3\), and the boxes exclude exceptional zeros of the real characters whose conductor is divisible by \(q\) or \(d\) ([[real-box-thin-scale]]). The other real characters are harmless: the characters of the host are defined modulo \(Q_Sqd\), and a real primitive character whose conductor is divisible by neither \(q\) nor \(d\) has conductor dividing \(Q_S\), with \(2\)-part \(1\), \(4\) or \(8\) and squarefree odd part dividing \(M\), so its conductor divides \(8M\le8C_0\). There are finitely many such characters, independent of \(x\), and their L-functions have no zeros in some interval \([1-\delta_0,1]\) depending only on \(C_0\); a possible real zero \(\beta\le1-\delta_0\) contributes at most \(y^{1-\delta_0}\), and for \(y\ge X'/3\), \(\delta_0\log y\ge\delta_0(x^{\varepsilon/3}-\log3)\) is far larger than \(c_6x^{\varepsilon/8}\), so this contribution is below \(\theta y\).

(G6) Take Lemma 1 with \(n_0=n/o\) and \(L=L_w\). Since \(o\le C_0\) and \(L_w\asymp\log x\), \(\sqrt{\log n_0\log L_w}=O(\sqrt{\log x\log\log x})\), so \(|T_2|\ge x^{-\varepsilon}n\) for large \(x\). The map \(s\mapsto s\,a_0\) is injective on \(T_2\), because the elements of \(T_2\) are smaller than the order \(n_0\) of \(a_0\).

(G7) Put \(Y_g=(kb)^8\). By the prime ideal theorem for a ray class of an imaginary quadratic field (uniform while the logarithm of the conductor is at most a constant times \(\sqrt{\log Y_g}\), with a possible exceptional zero kept in the main term), \([Y_g,2Y_g]\) contains at least \(Y_g^{9/10}\) primes of the form \(\pi\bar\pi\) with \(\pi\equiv1\pmod{Q_Sqd}\); here \(\log(Q_Sqd)\le2x^{\varepsilon/5}\log^2x\) while \(\sqrt{\log Y_g}\ge2x^{\varepsilon/2}\). \(r\) is a power of \(x\), while \(Y_g^{9/10-3/4}\ge\exp(x^\varepsilon)\), so Lemma 3 applies with \(N=r\) and gives \(g_0,g_1\). Lemma 2 with the modulus \(\operatorname{lcm}(15,Q_Sqd)\le(Q_Sqd)^2\) and Linnik's theorem ([[linnik-theorem]]) gives three primes, two of them for \(p_e,p_e'\) and one for \(q_0\). They are \(1\) modulo \(Q_Sqd\), so they split completely in \(\mathbb Q(\zeta_{Q_Sqd})\supseteq E\); they are \(1\) modulo \(d\), so by quadratic reciprocity they split in \(K_0\). The remaining two conditions hold automatically: \(\log\bigl((Q_Sqd)^{C_8}\bigr)\le2C_8x^{\varepsilon/5}\log^2x<8x^\varepsilon\le\log g_i\), so these three primes are smaller than \(g_0,g_1\); and all five primes are \(1\) modulo \(Q_Sqd\), hence prime to \(Q_S\).

(G5) A set with the expected shares is easy to build: each coset has \(n_0\) elements, and one takes \(\lfloor\lambda_\gamma\delta_1n\rfloor\) of them in the proportions required. The difficulty is (Bad): it asks \(T\) to be distributed along every long Frobenius orbit as a random set of density \(\delta_1\) would be. The existence of such a set is proved in the formalization, where it is reduced to a combinatorial statement about subsets of a cyclic group of order \(2^e\); it has no written proof yet {{status:unverified}}.

(G8) \(Q_S\le C_0n\le C_8n\) is a hypothesis; the splitting bound comes from (F4) (with bound \(\lfloor Y^{\varepsilon/5}\rfloor\)) and \(Y\ge x^{1/J}\); the auxiliary ideal is taken to be the unit ideal, and its conditions hold automatically.

## Examples

Exceptional sets. For \(N=3\): \(B_3(101)=\{2,5,17,101,10303\}\), \(B_3(103)=\{2,13,17,103,3571\}\) and \(B_3(107)=\{3,53,107,127\}\). So \(101\) and \(103\) cannot serve together as \(g_0,g_1\) (they share \(2\) and \(17\)), while \(101\) and \(107\) can. For \(g=101\): at \(c=1\), \(100=2^2\cdot5^2\) and \(2^8>101\), \(5^8>101\); at \(c=2\), \(101^2-1=2^3\cdot3\cdot5^2\cdot17\), and only \(5\) and \(17\) satisfy \(l^{4v}>101^2\); at \(c=3\), \(101^3-1=2^2\cdot5^2\cdot10303\), and only \(10303\). Each \(c\) gives at most three primes, as in the proof of Lemma 3.

Three primes. For \(M=7\): \(p_1=29\), \(p_2=2437\equiv1\pmod{203}\), \(p_3=989423\equiv1\pmod{7\cdot29\cdot2437}\).

Norm primes. For the host of \(\zeta\), \(Q_Sqd=16\cdot3\cdot23=1104\), \(K_0=\mathbb Q(\sqrt{-23})\) and \(\omega=\tfrac{1+\sqrt{-23}}2\). The least prime of the form \(\pi\bar\pi\) with \(\pi\equiv1\pmod{1104}\) is \(N(1105+1104\,\omega)=9753841\).

## Role in this problem

Good hosts are what the supply of hosts delivers at every scale ([[supply-theorem]]). The conditions serve as follows: (G1)–(G3) control the three quadratic twists and the bounded characters ([[kept-and-bounded-characters]]); (G4) is the thin-scale condition needed for the thin nodes in the core inequality ([[core-inequality]], [[weight-cost-conditions]]); the shares of (G5) give the weight \(\tfrac1{3o+1}\), and (Bad) is used on the side of the lattices; the thick set of (G6) gives the thick places of the average over translates, its size \(|T_2|\ge x^{-\varepsilon}n\) enters the error bracket ([[three-error-shapes]]), and the absence of short relations is used on the side of the lattices; the primes of (G7) are used for the levels of the lattices.

Apart from (Bad), the proof of the proposition is elementary or classical: Lemmas 1–3 are proved here in full, (G7) uses Linnik's theorem and the prime ideal theorem for ray classes, and (G1)–(G4) come from the chapter on the auxiliary primes. (Bad) is a combinatorial statement that is proved in the formalization and not yet reconstructed in writing.

## Sources

- paper-adriazola-route §9.1 (the scale), §9.3 (the list of host data; item 4 states (Bad) in full), §9.4 Proposition 9.3 (Lemma 1), Lemma 9.4 (Lemma 2), Lemma 9.7 (Lemma 3), and the remarks on the count of \(g_0,g_1\) and the range of Landau and Page.
- paper-jaswal-zenodo §3.8 (the construction of the thick set and its place in the host).
- paper-rubinstein-zeta §III.3 (the formalization uses Mathlib's Behrend construction), §I.9.
- Behrend 1946; Linnik 1944; Page 1935.
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/ThinScalesIffHostBound.lean` (`HostGood`, `BadOK`, `ThinOK`, `BoxW`, `BoxH`, `dlogH`); `Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean` (`HostVal`, `HostArith`, `PairRow`, `PairWin`, `HostConst`, `RankVal`); `Formalism/SharpRestriction/InertJacobiLevels/AsmIface.lean` (`QDq`, `Boxq`); `Formalism/LocalRingCardinality/DataHost.lean` (`Host`, `secondSet_card_lower_bound`); `Development/AutomorphicArithmetic/ShortNorms/hostOfFieldOf.lean` (`UpperTheory.T3.hostOfFieldOf`); `Development/AutomorphicArithmetic/ShortNorms/ShortNorm.lean` (`ShortNorm`, `SmallOne`); `Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/ThickExists.lean` (`hostThickExists`); `Development/AutomorphicArithmetic/ThickFrames/topsChoiceH.lean` (the choice of the tops).
