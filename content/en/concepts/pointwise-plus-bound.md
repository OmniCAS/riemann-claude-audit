## Statement

Notation as on [[plus-part-to-characters]] and [[case-split]]. \(E\) is the \(\chi\)-field of host data \(h\), and \(T=N_ht\).

### Counting statements

For a case \(\mathrm X\in\{\mathrm Z,\mathrm{II},\mathrm{III},\mathrm V\}\), the count \((\mathrm{CX})\) says: for every primitive \(\psi\) there is a constant \(C\) such that for \(t\)-large host data, an odd prime \(\ell\), \(0<i<t\) and \((\ell,i,\eta)\) in Case X, \(V(i,\eta)\) is finite and \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^C\). Case V has two branches: \((\mathrm{CV})\) treats the characters with \(R_1(\ell,\eta)\le2^{c_2(\eta)}\) and \((\mathrm C'\mathrm V)\) the others. Here \(c_2(\eta)\) is the exponent of \(2\) in the conductor of the \(2\)-component of \(\eta\), \(R_1(\ell,\eta)=16\,o\,(\ell M)^2\,4^{n_0}\), \(n_0=v_2(\ell^f-1)\), \(f\) is the order of \(\ell\) modulo \(\operatorname{lcm}(4,\operatorname{ord}\theta')\), and \(\theta'\) is \(\theta_\ell\) with its \(2\)-component removed. The count (CI) is summed over a set of primes; see [[one-character-congruence-oc]].

The layer bound. For \(\ell\in B_\psi\), \(j\ge0\), \(t\ge1\) and \(B\ge0\), \(\mathrm{LB}_\psi(\ell,j,t,B)\) means: for every number field \(L_0\) isomorphic to \(\mathbb Q(\zeta_{\ell M})\) and every layer \(L_1\) of degree \(\ell^j\) over it ([[window-theorem-w]]), \(h_\ell(L_1,i)\) is finite for \(0<i<t\) and \(\sum_{0<i<t}h_\ell(L_1,i)\le B\).

### Five propositions

Proposition 1 (CIV). For \(\ell\in B_\psi\) and \(j\), let \(C=\ell M\ell^j+3\). If \(t\ge2\), the host data are \(t\)-large and \(\mathrm{LB}_\psi(\ell,j,t,B)\) holds, then for every \(\eta\) whose kernel contains \(H_h\) and with \(\eta^\circ_\ell\) of odd order, \(V(i,\eta)\) is finite for \(0<i<t\) and \(\sum_{0<i<t}V(i,\eta)\le B+T^C\).

Proposition 2 \((\mathrm C'\mathrm V)\). \((\mathrm C'\mathrm V)\) follows from Poitou–Tate duality and effective finiteness (K) ([[effective-finiteness-k]]).

Proposition 3 (the outer sum). (CI), (CZ), (CII) and (CIII) imply: for every \(\psi\) there are \(C\) and primes \(r_1,r_2\) such that for \(t\ge2\), \(t\)-large host data with \(r_1,r_2<\min(q,d)\), and every finite set \(S\) of primes containing neither \(2\) nor a prime of \(B_\psi\),
\[
\sum_{\ell\in S}\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le T^C .
\]

Proposition 4 (the inner sum). (CII), (CV), \((\mathrm C'\mathrm V)\) and (CIV) imply: for \(\ell\in B_\psi\) and \(j\) there is \(C\) such that for \(t\ge2\), \(t\)-large host data and \(B\ge0\) with \(\mathrm{LB}_\psi(\ell,j,t,B)\), \(\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le T^C+CB\).

Proposition 5 (the pointwise plus-part bound (Ppt)). The outer and inner sums imply: for every \(\psi\) and every \(j\colon B_\psi\to\mathbb N\) there are \(C\) and primes \(r_1,r_2\) such that, under the conditions of Proposition 3, if \(\mathrm{LB}_\psi(\ell,j(\ell),t,B)\) holds for every \(\ell\in B_\psi\), then
\[
\sum_{\ell\ \text{odd}}\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le T^C+CB .
\]
On the windows given by the window theorem \((\mathrm{Win})\), (Ppt) implies the plus-part bound (P) ([[plus-part-bound-p]]).

## Proof

Throughout, \(T=N_ht\ge2t\) and \(N_h\ge16\).

Lemma (the kernel of restriction). Let \(L/\mathbb Q\) be a finite abelian extension, \(\eta\) a Dirichlet character modulo \(N\) that is trivial on \(G_L\), \(\ell\) odd and \(i\ge1\). Put \(\nu=\max(v_\ell(N),1)+v_\ell(i)\) if \(\ell\mid N\) or \((\ell-1)\mid i\), and \(\nu=0\) otherwise; so \(\nu\le2Ni\). Then \(H^0(G_{\mathbb Q},\rho_{i,\eta})\) has normalised length at most \(\nu\), and the kernel of restriction \(H^1(G_{\mathbb Q},\rho_{i,\eta})\to H^1(G_L,\rho_{i,\eta})\) has normalised length at most \([L:\mathbb Q]\cdot\nu\).

Proof. For \(\sigma\in G_{\mathbb Q(\mu_N)}\), \(\eta(\sigma)=1\), so \(H^0(G_{\mathbb Q},\rho_{i,\eta})\) is killed by \(\chi_{\mathrm{cyc}}(\sigma)^i-1\). \(\chi_{\mathrm{cyc}}(G_{\mathbb Q(\mu_N)})\) is \(\mathbb Z_\ell^\times\) if \(\ell\nmid N\), and \(1+\ell^a\mathbb Z_\ell\) if \(\ell^a\parallel N\) with \(a\ge1\). If \(\ell\nmid N\) and \((\ell-1)\nmid i\), some \(u\) has \(u^i\not\equiv1\pmod\ell\), and \(H^0=0\); otherwise a topological generator \(u\) of this group has \(v_\ell(u^i-1)=\nu\), and \(H^0\subseteq\mathcal D[\ell^\nu]\), of normalised length \(\nu\). The kernel: by inflation–restriction it is \(H^1(\Gamma,A)\) with \(\Gamma=\operatorname{Gal}(L/\mathbb Q)\) and \(A=\rho_{i,\eta}^{G_L}\). \(G_L\) acts through \(\chi_{\mathrm{cyc}}^{-i}\), which is non-trivial on the open subgroup \(G_L\), so \(A\) is a finite cyclic \(\mathcal O\)-module, \(\Gamma\) acts on \(A\) through a character \(\varphi\), and \(A^\Gamma=H^0(G_{\mathbb Q},\rho_{i,\eta})\). Choose \(\gamma_0\) such that \(u=\varphi(\gamma_0)-1\) has the least valuation in \(\operatorname{End}A\); then \(A^\Gamma=A[u]\) and every \(\varphi(\gamma)-1=r_\gamma u\). As \(\Gamma\) is abelian, \(c(\gamma\gamma_0)=c(\gamma_0\gamma)\) gives \(u\,c(\gamma)=(\varphi(\gamma)-1)c(\gamma_0)\), so \(c(\gamma)-r_\gamma c(\gamma_0)\in A[u]\). The map \(c\mapsto\bigl(c(\gamma_0)\bmod uA,\ (c(\gamma)-r_\gamma c(\gamma_0))_{\gamma\ne\gamma_0}\bigr)\) has exactly the coboundaries as kernel: if \(c(\gamma_0)=ua\), then \(c(\gamma)=(\varphi(\gamma)-1)a\). Since \(A\) is cyclic, \(A/uA\) and \(A[u]\) have the same length; so the length of \(H^1(\Gamma,A)\) is at most \(|\Gamma|\) times that of \(A^\Gamma\). (If \(u=0\), \(H^1=\operatorname{Hom}(\Gamma,A)\) and the same bound holds.) ∎

Proposition 1. First, the conductor of \(\eta\) divides \(M\). The components of \(\eta\) at \(2\), \(q\) and \(d\) have order a power of \(2\) (by the definition of \(H_h\)). \(\ell\in B_\psi\) is odd and smaller than \(\min(q,d)\), so \(\ell\ne2,q,d\); the components of \(\kappa_\ell\) at these three primes have order both a power of \(\ell\) and a power of \(2\), hence \(1\); so \(\eta\), \(\theta_\ell\) and \(\eta^\circ_\ell\) have the same components there, and as \(\eta^\circ_\ell\) has odd order these components are trivial. The remaining components sit at the primes of \(M\), so the conductor divides \(M\). Take \(L_0=\mathbb Q(\zeta_{\ell M})\) and \(L_1\) the layer of degree \(\ell^j\) over it; \([L_1:\mathbb Q]\le\ell M\ell^j\), and \(\eta\) is trivial on \(G_{L_1}\). As a \(G_{L_1}\)-module, \(\rho_{i,\eta}\) is \(\mathcal D(\chi_{\mathrm{cyc}}^{-i})\); classes unramified everywhere and locally trivial at \(\ell\) restrict to classes unramified at every place of \(L_1\) and locally trivial above \(\ell\), so restriction maps \(\mathrm{Sel}(i,\eta)\) into \(\text{Ш}^1_\ell(L_1,i)\otimes\mathcal O\). By the lemma (with \(N=N_h\)), its kernel has normalised length at most \([L_1:\mathbb Q]\,\nu\le\ell M\ell^j\cdot2N_h i\). Hence
\[
\sum_{0<i<t}V(i,\eta)\le\sum_{0<i<t}h_\ell(L_1,i)+\ell M\ell^j\cdot2N_ht^2\le B+T^{\ell M\ell^j+3}.
\]

Proposition 2. The condition \(2^{c_2(\eta)}<R_1(\ell,\eta)\) bounds the conductor of the \(2\)-component of \(\eta\), hence its order; the components of \(\eta\) at the primes of \(M\) have order dividing \(o\), and those at \(q\), \(d\) order dividing \(2\); and \(R_1(\ell,\eta)\) depends only on \(\psi\) and \(\ell\in B_\psi\) (\(f\) divides the Euler function of \(\operatorname{lcm}(4,2o)\)). So \(\eta\) factors through an abelian field \(L\supseteq\mathbb Q(\mu_\ell)\) with \([L:\mathbb Q]\le(\ell-1)\operatorname{ord}\eta\) bounded by some \(m_\psi\) depending only on \(\psi\); \(L\) is totally complex with conductor dividing \(\ell N_h\), so \(\log|d_L|\le[L:\mathbb Q]\log(\ell N_h)\). By the lemma, \(V(1,\eta)\le h_\ell(L,1)+m_\psi\nu\); the length of \(\text{Ш}\) is at most that of \(H^2(G_{L,S_\ell},\mathbb Z_\ell(2))\) (Poitou–Tate, [[sha-of-tate-twist]]); and (K) with \(i=1\) gives \(\log\#H^2\le(2|d_L|)^{(2m_\psi)^{C_K}}\le(\ell N_h)^{C}\). The estimates are elementary; the deep input is (K).

Proposition 3. Fix \(0<i<t\). By (a) of [[plus-part-to-characters]], \(h^+_\ell(E,i)\le\sum_{\eta\in X_i}V(i,\eta)\) for \(\ell\in S\). Split \(S\) into \(S_{\mathrm I}=\{\ell:(\ell-1)\nmid2i\}\) and the rest \(S'\). The primes of \(S_{\mathrm I}\) are in Case I, and (CI) gives \(\sum_{\ell\in S_{\mathrm I}}\log\ell\sum_\eta V(i,\eta)\le T^{C_{\mathrm I}}\). In \(S'\), \(\ell\le2i+1\le2t\), so \(S'\) has at most \(2t\) elements; by the case-split lemma every \(\eta\in X_i\) is in Case Z, II or III, so \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^K\le T^{3K}\), \(K\) the largest of the three constants; and \(|X_i|\le N_h\). So \(S'\) contributes at most \(2t\cdot N_h\cdot T^{3K}=2T^{3K+1}\). Summing over \(i\), the total is at most \(t\,(T^{C_{\mathrm I}}+2T^{3K+1})\le T^{C_{\mathrm I}+3K+4}\).

Proposition 4. By (b) of [[plus-part-to-characters]] (which is read only from the code, so the deduction here is relative to (b) {{status:code-review}}), \(h^+_\ell(E,i)\le\sum_{\eta\in X_i}(V(i,\eta)+\lambda)\) with \(\lambda\le(N_h i)^6\le T^6\). By the case-split lemma every \((\ell,i,\eta)\) is in Case II, IV or V. Cases II and V (both branches) give \(\log\ell\cdot V(i,\eta)\le(\ell N_h i)^{C_m}\le T^{2C_m}\) (as \(\ell<\min(q,d)\le N_h\)). The characters in Case IV have conductor dividing \(M\) (proof of Proposition 1), so there are at most \(M\) of them, each with sum over \(i\) at most \(B+T^{C_4}\). All characters lie in the character group of \((\mathbb Z/N_h)^\times/H_h\), at most \(N_h\) of them. Together,
\[
\log\ell\sum_{0<i<t}h^+_\ell(E,i)\le tN_hT^{2C_m}+\ell M\,(B+T^{C_4})+\ell\,tN_hT^6\le T^{C}+CB,\qquad C=C_4+2C_m+9+\ell M .
\]

Proposition 5. Split the odd primes into those outside and those inside \(B_\psi\). The outside part is at most \(T^{C_0}\) by Proposition 3; the inside part has at most \(K=|B_\psi|\) primes, each contributing at most \(T^D+DB\), \(D\) the largest constant of Proposition 4. So the total is at most \(T^{C_0}+K(T^D+DB)\le T^{C'}+C'B\) with \(C'=C_0+D+K+KD\).

(Ppt) implies (P). On a window \([Y,Y^2]\) of the window theorem \((\mathrm{Win})\), for every \(x\) and \(\ell\in B_\psi\) the layer bound \(\mathrm{LB}_\psi(\ell,j_0(\ell),t(x),\exp(x^{4\varepsilon/5}))\) holds (\((\mathrm{WinB})\) of [[window-theorem-w]]). If \(q,d>2X^{401}+1\) and exceed \(M,o,p_K,h^\ast,p_1,r_1,r_2\), then, since \(t(x)\le x^{401}\le X^{401}\), the host data \((\psi,e(x),q,d)\) are \(t(x)\)-large; and \(N_h\) is the conductor of \(E\). Proposition 5 gives the inequality of (P), with the same constant. ∎

## Examples

A small host. \(\psi=1\), \(e=2\), \(q=11\equiv3\pmod8\), \(d=23\equiv7\pmod{16}\): \(N_h=16\cdot11\cdot23=4048\), \(\operatorname{Gal}(E/\mathbb Q)\cong\mathbb Z/4\times\mathbb Z/2\times\mathbb Z/2\) and \([E:\mathbb Q]=16\). \(t\)-largeness asks \(2t+1<11\); take \(t=4\), so the twists are \(i=1,2,3\). Outside \(B_\psi=\{3,7\}\) the only odd prime with \((\ell-1)\mid2i\) is \(\ell=5\) with \(i=2\); every other \((\ell,i)\) is in Case I. At \((5,2)\), \(X_2\) has \(8\) even characters: \(\eta=1\) is in Case Z and contributes zero ([[case-z-trivial]]); the other \(7\) have order \(2\) or \(4\) and are in Case II. At \(\ell\in\{3,7\}\), \(i=1\) is Case V; for \(i=2\) the character \(\eta=1\) is in Case IV and the other even characters in Case II; for \(i=3\), \(X_3\) consists of \(8\) odd characters of order \(2\) or \(4\), all in Case II. So the outer sum rests almost entirely on (CI), the inner sum on (CII), (CV) and (CIV).

Sizes. On the windows \(\log(N_ht)\le2x^{\varepsilon/4}\) ([[joint-window-statement]]), so \(T^C\le\exp(2Cx^{\varepsilon/4})\), while the second term is \(C\exp(x^{4\varepsilon/5})\). Both are far below \(\exp(\tfrac12x^\varepsilon)\), but the threshold depends on \(C\), for which the code gives no value.

## Role in this problem

This is the assembly of the plus-part bound (P) ([[plus-part-bound-p]]): the counts of the cases are combined here into one bound over all odd primes. All deductions on this page are written out: the outer sum, (CIV) and \((\mathrm C'\mathrm V)\) are complete (the last two use only the layer bound, Poitou–Tate duality and (K)), while the inner sum and (Ppt) are relative to (b) of [[plus-part-to-characters]], whose loss estimate is read only from the code. The real depth is in (CI), (CII), (CIII) and (CV) ([[one-character-congruence-oc]], [[gsp4-automorphy-sp4]], [[r-equals-t-rt3]]), and the layer bounds come from Iwasawa theory in the window theorem \((\mathrm{Win})\) ([[window-theorem-w]]).

## Sources

- paper-jaswal-zenodo §5.2 (the shapes of the cases: at most \((\ell Ni)^C\) per character in Cases II, III, V; Count IV gives \(B+(Nt)^C\) at the primes of \(B_\psi\); assembled, \((\operatorname{cond}(E)t)^C+C\exp(x^{4\varepsilon/5})\)).
- paper-rubinstein-zeta §III.9.4 (SumIn and SumOut in the table of the decomposition; they are listed among the statements without a published counterpart).
- alpoge-lean-archive, all under `src/Development/AutomorphicArithmetic/AutomorphicVarieties/`: `HeightAndVanishing/Counts.lean` (`CountShape`, `CountII`, `CountIII`, `CountV`, `CountVs`, `CountZ`); `HeightAndVanishing/LayerLe.lean` (`LayerLe`, `CountIV`, `PlusLe`, `SumIn`, `SumOut`, `PointHV`); `HeightAndVanishing/CountIV.lean` (`countIV`); `HeightAndVanishing/CountVs.lean` (`countVs`); `HeightAndVanishing/SumOut.lean` (`sumOut`); `HeightAndVanishing/FinalLe.lean` (`sumIn`); `HeightAndVanishing/PointArith.lean` (`point`); `HeightAndVanishing/ThmHV.lean` (`thmHV`); `HeightAndVanishing/HostOdd.lean` (`hostOdd`); `HeightAndVanishing/HostCond.lean` (`hostCond`: \(N_h\) is the conductor of \(E\)); `CharacterLevelBounds/LiftGens.lean` (`Chr.upV`).
