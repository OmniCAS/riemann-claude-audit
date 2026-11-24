## Definition

A single quadratic field controls only the difference \(G-G_\chi\) ([[inert-difference-bound]]). To reach the powers of an arbitrary primitive character \(\psi\), the route does the accounting of inert primes over an abelian CM field \(E\), called the **host**. The construction of host fields is in [[host-field-existence]]; this page gives what the accounting actually uses: a combinatorial model of the Galois group, and the inertia groups and Frobenius elements at every prime.

Definition 1 (frame). A **frame** consists of an integer \(e\ge0\), a finite abelian group \(H\) of order \(n\) (written additively), a surjective homomorphism \(h\colon H\to(\mathbb Z/2^{e+2})^\times/\{\pm1\}\) (the target is cyclic of order \(2^e\)), and an element \(a_0\in H\) such that \(h\) is injective on the cyclic subgroup \(A_0=\langle a_0\rangle\).

Definition 2 (group model). Let \(\mathcal G=(\mathbb Z/2)^2\times H\), with elements \(g=(e_1,e_2,h)\), and put
\[
\Phi=\{g:e_1=0\},\qquad f=|\Phi|=2n,\qquad c=(1,1,0),\qquad p_t(g)=g+c+(0,0,t)\quad(t\in H).
\]
\(c\) plays the role of complex conjugation; \(p_t\) is called the **partner map**. The places of the **tops** are \((0,0,\tau)\) with \(\tau\in T\); for a translate \(u_0\in A_0\) and a thick set \(T_2\subseteq A_0\), the **thick** places are \((0,1,s+u_0)\) with \(s\in T_2\).

Lemma 1 (the partner bijection). For every \(t\in H\), \(p_t\) is a bijection from \(\mathcal G\setminus\Phi\) onto \(\Phi\).

Definition 3 (arithmetic data and host facts). **Arithmetic data** consist of primes \(q,d\) and, for every prime \(p\), a subgroup \(I_p\le\mathcal G\) ("inertia") and an element \(\sigma_p\in\mathcal G\) ("Frobenius"). Let \(S\) be a finite set of primes. The arithmetic data satisfy the **host facts** \((\mathrm{HF})_S\) if

1. \(d\) is prime, \(2,q\in S\) and \(d\notin S\);
2. \(I_p=0\) for \(p\notin S\cup\{d\}\);
3. \(I_p\subseteq\Phi\) and \(\sigma_p\in\Phi\) for \(p\in S\);
4. \(I_d=\{0,(1,0,0)\}\).

A prime \(p\notin S\cup\{d\}\) is called **inert** (in the group-theoretic sense) if \(\sigma_p\notin\Phi\).

Proposition 2 (host fields satisfy the host facts). Let \(\psi\) be a Dirichlet character of conductor \(M\) and order \(o\), \(e\ge0\), and \(q\ne d\) primes not dividing \(M\) with \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\), such that \(-d\) is a square modulo every odd prime factor \(p\) of \(qM\). Let \(N_1=\operatorname{lcm}(2^{e+2},M)\), \(N=N_1qd\), \(U_1=\{a\bmod N_1:\ a\equiv\pm1\pmod{2^{e+2}},\ \psi(a)=1\}\) and \(H=(\mathbb Z/N_1)^\times/U_1\); let \(E\subset\mathbb Q(\zeta_N)\) be the host field of [[host-field-existence]], the fixed field of the \(\zeta_N\mapsto\zeta_N^a\) with \(a\bmod N_1\in U_1\) and \(a\) a square modulo \(q\) and modulo \(d\). Sending \(a\in(\mathbb Z/N)^\times\) to
\[
\Bigl(e_1,e_2,\bigl[(-1)^{e_2}a\bmod N_1\bigr]\Bigr),\qquad(-1)^{e_1}=\Bigl(\frac ad\Bigr),\qquad(-1)^{e_2}=\Bigl(\frac aq\Bigr),
\]
gives an isomorphism \(\operatorname{Gal}(E/\mathbb Q)\cong\mathcal G\), under which \(\Phi=\operatorname{Gal}(E/\mathbb Q(\sqrt{-d}))\), a CM type when viewed as a set of embeddings. Take \(I_p\) the inertia group, \(\sigma_p\) a Frobenius element (determined modulo \(I_p\)), and \(S=\{2,q\}\cup\{p:p\mid M\}\). Then

(i) the arithmetic data satisfy \((\mathrm{HF})_S\);

(ii) for \(p\notin S\cup\{d\}\), \(\sigma_p\notin\Phi\) if and only if \((p/d)=-1\), if and only if \(p\) is inert in \(\mathbb Q(\sqrt{-d})\).

So "inert" in the group-theoretic sense is inertness in \(\mathbb Q(\sqrt{-d})\); for an inert prime \(p\), the power \(p^i\) has \(i\sigma_p\notin\Phi\) if and only if \(i\) is odd, because \(\Phi\) has index \(2\).

## Proof

Lemma 1. \(p_t(e_1,e_2,h)=(e_1+1,e_2+1,h+t)\) is a bijection of \(\mathcal G\) (its inverse subtracts \(c+(0,0,t)\)), and it maps the elements with \(e_1=1\) to those with \(e_1=0\). Both sides have \(f\) elements.

Proposition 2. \(\mathbb Q(\sqrt{-d})\) is the quadratic subfield of \(\mathbb Q(\zeta_d)\) (\(d\equiv3\pmod4\)), and \(\zeta_N\mapsto\zeta_N^a\) acts on \(\sqrt{-d}\) by the sign \((a/d)\); likewise for \(q\). So \(\Phi=\{e_1=0\}\) is the subgroup fixing \(\sqrt{-d}\). Since \(a\mapsto(a/q)\,a\) is multiplicative, the map is a homomorphism with the same kernel as the untwisted map, so \(E\) is unchanged. Complex conjugation is \(a=-1\), and \((-1/d)=(-1/q)=-1\), so the third component is \([(-1)(-1)]=[1]\) and its image is \((1,1,0)=c\), which is not in \(\Phi\); since \(\Phi\) has index \(2\), \(g\in\Phi\) if and only if the sum of \(g\) and complex conjugation is not in \(\Phi\), that is, \(\Phi\) contains exactly one embedding from each pair of complex conjugates and is a CM type. Multiplying the third component by \((a/q)\) is exactly what makes complex conjugation equal to \(c\) for every \(\psi\): without this twist its image is \((1,1,[-1])\), which equals \(c\) only when \(\psi\) is even (\(-1\in U_1\)). So the partner map \(p_t\) is complex conjugation followed by the translation \((0,0,t)\).

(a) \(E\subset\mathbb Q(\zeta_N)\), so only the prime factors of \(N\) ramify; those of \(N_1\) are \(2\) and the prime factors of \(M\), all in \(S\). So \(I_p=0\) for \(p\notin S\cup\{d\}\).

(b) Let \(p\mid N\) with \(p^v\Vert N\). The inertia group is the image of \(\{a:a\equiv1\pmod{N/p^v}\}\), and a Frobenius element is the image of an \(a\) with \(a\equiv p\pmod{N/p^v}\) and \(a\equiv1\pmod{p^v}\). If \(p\in S\), then \(d\mid N/p^v\): the elements of the inertia group have \(a\equiv1\pmod d\), so \(e_1=0\) and \(I_p\subseteq\Phi\); the \(e_1\) of the Frobenius is given by \((p/d)\). For \(p=2\), \((2/d)=1\) because \(d\equiv7\pmod8\). For odd \(p\), quadratic reciprocity and \(d\equiv3\pmod4\) give \((p/d)=(-d/p)\) ([[quadratic-reciprocity]]), and \(-d\) is a square modulo \(p\), so \((p/d)=1\). Hence \(\sigma_p\in\Phi\).

(c) \(p=d\): the elements of the inertia group have \(a\equiv1\pmod{N/d}\), so \(e_2=0\) and \([a\bmod N_1]=0\), while \((a/d)\) takes both signs: \(I_d=\{0,(1,0,0)\}\). And \(d\notin S\) since \(d\ne q\) and \(d\nmid M\).

(d) \(p\nmid N\): \(\sigma_p\) is the image of \(a=p\), and \(\sigma_p\notin\Phi\) if and only if \((p/d)=-1\). Such a \(p\) is odd, so by the same reciprocity relation as in (b), \((p/d)=(-d/p)\), and \((-d/p)=-1\) is exactly the criterion for \(p\) to be inert in \(\mathbb Q(\sqrt{-d})\) ([[prime-splitting-ramification]]).

## Example

The host for \(\zeta\). Take \(\psi=1\), \(e=2\), \(q=3\), \(d=23\): \(3\equiv3\pmod8\), \(23\equiv7\pmod{16}\), \(3\mid24\). Then \(N_1=16\), \(U_1=\{\pm1\}\),
\[
H=(\mathbb Z/16)^\times/\{\pm1\}=\{[1],[3],[5],[7]\},
\]
generated by \([3]\) (here the elements of \(H\) are written by representatives and the operation is multiplication: \([3]^2=[9]=[7]\), \([3]^3=[27]=[11]=[5]\)), \(n=4\), \(f=8\), and \(E=\mathbb Q(\zeta_{16}+\zeta_{16}^{-1},\sqrt{-3},\sqrt{-23})\) of degree \(16\). \(S=\{2,3\}\): \((2/23)=1\) and \((3/23)=1\), so both Frobenius elements lie in \(\Phi\).

Some Frobenius elements. The squares modulo \(23\) are \(\{1,2,3,4,6,8,9,12,13,16,18\}\). \(p=7\): \((7/23)=-1\), \((7/3)=1\), \(\sigma_7=(1,0,[7])\), inert, with partner \(p_0(\sigma_7)=(0,1,[7])\). \(p=5\): \((5/23)=-1\), \((5/3)=-1\), \(\sigma_5=(1,1,[5])\), with partner \((0,0,[5])\). \(p=13\): \((13/23)=1\), split, \(\sigma_{13}\in\Phi\), absent from the accounting. Sorting the inert primes up to \(61\) and \(d=23\) by their partner \(p_0(\sigma_p)=(0,v,[c])\) gives a table with two rows and four columns:

| \(v\) \ column | \([1]\) | \([3]\) | \([5]\) | \([7]\) |
|---|---|---|---|---|
| \(0\) | \(17\) | — | \(5,11,53\) | \(23\) |
| \(1\) | — | \(19,61\) | \(37,43\) | \(7\) |

For \(d=23\), \(\sigma_{23}=(0,1,[7])\) (\((23/3)=-1\)); the element of the coset \(\sigma_{23}+I_{23}\) outside \(\Phi\) is \((1,1,[7])\), with partner \((0,0,[7])\).

For four further hosts (\(\psi=1\) with \((q,d)=(11,263),(3,71)\); \(\psi=(\tfrac\cdot5)\) with \((3,359)\); the character of order three modulo \(7\) with \((3,167)\)), the inertia groups and Frobenius elements of all \(p\le2000\) were computed directly from the cyclotomic description, and \((\mathrm{HF})_S\) and Proposition 2 (ii) hold ([the computations](#/computations?at=balance-identity)).

## Role in this problem

The group model is all the Galois information that [[balance-identity|the balance identity]] uses: the identity holds for any arithmetic data satisfying \((\mathrm{HF})_S\), and Proposition 2 says that the inertia groups and Frobenius elements of a host field satisfy it. The partner map is "the Frobenius of \(p^i\) followed by complex conjugation": an inert prime power \(p^i\) falls in the class \(i\sigma_p\) outside \(\Phi\), and its partner brings it back to a place of the CM type, whose node decides at which scale the prime power is tested ([[inert-prime-credit]]). The tops and thick places serve the averaging over translates and tops ([[core-inequality]], [[core-inequality]]); the characters of \(H\) trivial on \(A_0\) are exactly the powers of \(\psi\), so the shares of the tops ([[host-conditions]]) give the weights \(\tfrac1{3o+1}\) of the level function ([[level]]). The degree \(4n\) of the host grows with the scale, \(n\approx x^{2+8\varepsilon}\) ([[rank-scale-relation]]), and the existence of the data at every scale is the subject of the chapter on [host fields and the data at every scale of a window](#/book/h-hosts).

## Sources

- paper-adriazola-route §7.2 (the group \(\mathcal G\), \(\Phi\), \(p_t\), the thick classes), §9.2 (the codes \((s_1,s_2,h)\mapsto(e_1,e_2,h)\) of the places, the CM type, the tops and thick places), §9.4 Proposition 9.5 (the host field) and the remark after it on \(-d\) being a square.
- paper-rubinstein-zeta §I.5 ((I.24)–(I.27): the table for \(q=3\), \(d=23\), \(N=16\)).
- alpoge-lean-archive: `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ZsmulGeneratorEqZeroOfProjection.lean` (`Frame`); `Formalism/ThickAverageLoss/PartnersToFactorsAt.lean` (`E0`, `InPhi`, `cconj`, `topPl`, `thickPl`, `PhiSet`); `Formalism/SizeWindowBrackets/FirstPrimeNeSecondPrime.lean` (`ArithData`, `HostFacts`, `partner`, `IsInert`, `PartnerBij`, `DCosetSingle`); `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`HostFactsS`); `Development/AutomorphicArithmetic/PrimitiveCosets/hostFactsS.lean` (`hostFactsS`).
