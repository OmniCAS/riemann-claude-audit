## Statement

### Host data and t-largeness

Let \(\psi\) be a primitive Dirichlet character of conductor \(M\) and order \(o\). **Host data** \(h=(\psi,e,q,d)\) consist of an integer \(e\ge2\) and primes \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\) with \(qd\) prime to \(M\). The **level** and the subgroup are
\[
N_h=\operatorname{lcm}(2^{e+2},M)\,qd,\qquad H_h=\Bigl\{a\in(\mathbb Z/N_h)^\times:\ a\equiv\pm1\ (2^{e+2}),\ \psi(a)=1,\ \Bigl(\frac aq\Bigr)=\Bigl(\frac ad\Bigr)=1\Bigr\}.
\]
The fixed field of \(H_h\) in \(\mathbb Q(\zeta_{N_h})\) is the \(\chi\)-field \(E=E_{\psi,e,q,d}\) ([[sha-window-bound-v]]): a CM field with \(\operatorname{Gal}(E/\mathbb Q)\cong(\mathbb Z/N_h)^\times/H_h\), conductor \(N_h\) and degree \([E:\mathbb Q]=4c\,2^e\), \(c\mid o\). For an integer \(t\ge1\) the host data are **\(t\)-large** if \(2t+1<\min(q,d)\) and \(M\), \(o\) and the three auxiliary numbers \(p_K,h^\ast,p_1\) defined on [[case-split]] are all smaller than \(\min(q,d)\).

### Character-level Selmer lengths

Let \(\ell\) be an odd prime, \(\mathcal O\) a complete discrete valuation ring finite over \(\mathbb Z_\ell\), \(e_{\mathcal O}\) its absolute ramification index (the length of \(\mathcal O/\ell\mathcal O\)), and \(\mathcal D=\operatorname{Frac}(\mathcal O)/\mathcal O\). For a continuous character \(\eta\colon G_{\mathbb Q}\to\mathcal O^\times\) of finite order and \(i\ge1\), let \(\rho_{i,\eta}=\mathcal D(\eta^{-1}\chi_{\mathrm{cyc}}^{-i})\), the module \(\mathcal D\) on which \(\sigma\) acts by \(\eta(\sigma)^{-1}\chi_{\mathrm{cyc}}(\sigma)^{-i}\) ([[continuous-group-cohomology]]). Define
\[
\mathrm{Sel}(i,\eta)=\bigl\{c\in H^1(G_{\mathbb Q},\rho_{i,\eta}):\ c|_{I_p}=0\ \text{for every prime}\ p,\ c|_{G_{\mathbb Q_\ell}}=0\bigr\},\qquad V(i,\eta)=\frac{\operatorname{len}_{\mathcal O}\mathrm{Sel}(i,\eta)}{e_{\mathcal O}} .
\]
This is a Selmer group ([[selmer-groups]]): the classes unramified everywhere and locally trivial at \(\ell\). The denominator \(e_{\mathcal O}\) makes \(V(i,\eta)\) independent of the coefficient ring: passing to a larger \(\mathcal O'\) multiplies the length and \(e_{\mathcal O}\) by the same ramification index of \(\mathcal O'/\mathcal O\). A Dirichlet character \(\eta\colon(\mathbb Z/N)^\times\to\mathcal O^\times\) is viewed as a character of \(G_{\mathbb Q}\) through the cyclotomic character modulo \(N\).

### The proposition

Let \(E\) be the fixed field of a subgroup \(H\) in \(\mathbb Q(\zeta_N)\), assumed to be a CM field; let \(\ell\) be an odd prime, \(i\ge1\), and let \(\mathcal O\) contain the values of all characters of \((\mathbb Z/N)^\times/H\). Put
\[
X_i=\bigl\{\eta\colon(\mathbb Z/N)^\times\to\mathcal O^\times:\ H\subseteq\ker\eta,\ \eta(-1)=(-1)^i\bigr\},
\]
and let \(h^+_\ell(E,i)\) be the length of the plus part of \(\text{Ш}^1_\ell(E,i)\) ([[sign-decomposition]]).

(a) If \(\ell\nmid[E:\mathbb Q]\), then \(h^+_\ell(E,i)=\sum_{\eta\in X_i}V(i,\eta)\).

(b) In general \(h^+_\ell(E,i)\le\sum_{\eta\in X_i}\bigl(V(i,\eta)+\lambda\bigr)\), with an explicit integer loss \(\lambda=\lambda(\ell,N,[E:\mathbb Q],i)\), at most \((Ni)^6\) when \([E:\mathbb Q]\le N\).

For \(t\)-large host data and \(\ell\notin B_\psi\) ([[case-split]]), \(\ell\) does not divide \([E:\mathbb Q]=4c\,2^e\), because the odd prime factors of \(c\) divide \(o\) and so lie in \(B_\psi\). So (a) applies to all odd primes outside \(B_\psi\), and (b) is used only at the primes of \(B_\psi\).

## Proof

(a) Write \(G=G_{\mathbb Q}\), \(U=G_E\), \(\Delta=G/U=\operatorname{Gal}(E/\mathbb Q)\) and \(W=\mathcal D(\chi_{\mathrm{cyc}}^{-i})=(\mathbb Q_\ell/\mathbb Z_\ell)(-i)\otimes\mathcal O\).

Step 1, extending coefficients. \(\mathcal O\) is a free \(\mathbb Z_\ell\)-module, so \(\text{Ш}^1_\ell(E,i)\otimes\mathcal O\) is the group of classes in \(H^1(U,W)\) unramified outside \(\ell\) and trivial at the places above \(\ell\), and \(\operatorname{len}_{\mathcal O}(A\otimes\mathcal O)=e_{\mathcal O}\operatorname{len}_{\mathbb Z_\ell}A\). Local triviality above \(\ell\) implies unramifiedness there, so these classes are unramified everywhere.

Step 2, splitting by characters. \(\Delta\) acts on \(H^1(U,W)\) by conjugation and preserves these local conditions. \(|\Delta|\) is invertible in \(\mathcal O\), and the idempotents \(e_\eta=|\Delta|^{-1}\sum_\delta\eta(\delta)^{-1}\delta\) give \(\text{Ш}^1_\ell(E,i)\otimes\mathcal O=\bigoplus_\eta\text{Ш}(\eta)\), where \(\Delta\) acts on \(\text{Ш}(\eta)\) through \(\eta\). Complex conjugation is \(\sigma_{-1}\) and acts on \(\text{Ш}(\eta)\) by \(\eta(-1)\), so the plus part (eigenvalue \((-1)^i\)) tensored with \(\mathcal O\) is \(\bigoplus_{\eta\in X_i}\text{Ш}(\eta)\).

Step 3, inflation–restriction ([[continuous-group-cohomology]]). As a \(U\)-module, \(\rho_{i,\eta}=W\), and \(\Delta\) acts on \(H^1(U,\rho_{i,\eta})\) by its action on \(H^1(U,W)\) multiplied by \(\eta^{-1}\); so \(H^1(U,\rho_{i,\eta})^\Delta=H^1(U,W)(\eta)\). The kernel and cokernel of the restriction \(H^1(G,\rho_{i,\eta})\to H^1(U,\rho_{i,\eta})^\Delta\) lie in \(H^1(\Delta,\rho_{i,\eta}^U)\) and \(H^2(\Delta,\rho_{i,\eta}^U)\); these are killed by \(|\Delta|\) and are \(\ell\)-primary, hence zero. The restriction is an isomorphism.

Step 4, local conditions. Let \(v\) be a place of \(E\) above \(p\). \(I_v=I_p\cap U\) is normal in \(I_p\) of index dividing \(|\Delta|\), prime to \(\ell\); the same inflation–restriction argument shows that \(c|_{I_p}=0\) if and only if \(c|_{I_v}=0\). For \(v\mid\ell\) the index of \(G_{E_v}\) in \(G_{\mathbb Q_\ell}\) is also prime to \(\ell\), and restriction followed by corestriction is multiplication by this index, so \(c|_{G_{\mathbb Q_\ell}}=0\) if and only if \(c|_{G_{E_v}}=0\). Different decomposition groups are conjugate, so the conclusion does not depend on choices. Hence restriction maps \(\mathrm{Sel}(i,\eta)\) isomorphically onto \(\text{Ш}(\eta)\). Taking lengths and dividing by \(e_{\mathcal O}\) gives (a). ∎

The code proves the inequality “\(\le\)” of (a), the only direction the route uses. Its length also asks the classes to be locally trivial at the primes dividing \(N\); when \(\ell\nmid[E:\mathbb Q]\) the two agree, for the following reason. Let \(p\ne\ell\). If \(\eta\) is ramified at \(p\), the order of \(\eta|_{I_p}\) divides \([E:\mathbb Q]\) and is prime to \(\ell\), so \(\rho_{i,\eta}^{I_p}=0\) and unramified classes are locally trivial. If \(\eta\) is unramified at \(p\), Frobenius acts on \(\rho_{i,\eta}\) by \(u=\eta(p)^{-1}p^{-i}\neq1\), and \(\mathcal D\) is divisible, so \((u-1)\mathcal D=\mathcal D\) and the group \(\rho_{i,\eta}/(u-1)\rho_{i,\eta}\) of unramified classes is zero.

(b) has no readable written proof. The loss has two sources: when \(\ell\mid|\Delta|\), the cohomology of \(\Delta\) and of the inertia quotients in Steps 3 and 4 no longer vanishes, and its length is controlled by \(v_\ell([E:\mathbb Q])\) and the lengths of local \(H^0\); and the local conditions at the primes dividing \(N\). The code takes \(\lambda=([E:\mathbb Q]+[E:\mathbb Q]^2)\nu+\omega(N)\bigl([E:\mathbb Q]+1\bigr)v_\ell([E:\mathbb Q])\), where \(\nu\le2Ni\) bounds the lengths of the local \(H^0\) and \(\omega(N)\) is the number of prime factors of \(N\); the estimate \(\lambda\le(Ni)^6\) is elementary.

## Examples

The smallest CM field \(E=\mathbb Q(\sqrt{-1})\): \(N=4\), \(H=\{1\}\), and the characters are \(1\) and \(\chi_4\), with \(\chi_4(-1)=-1\). For odd \(\ell\) and even \(i\), \(X_i=\{1\}\), and the proposition gives \(h^+_\ell(\mathbb Q(\sqrt{-1}),i)=V(i,1)\), the length of \(\text{Ш}^1_\ell(\mathbb Q,i)\) over \(\mathbb Q\). By the proposition on [[tate-shafarevich-groups]], for \((\ell-1)\nmid i\) this is non-zero if and only if the \(\omega^{-i}\)-component of the class group of \(\mathbb Q(\zeta_\ell)\) is non-zero; so these plus parts are exactly the groups of Vandiver's conjecture ([[vandiver-conjecture]]). For odd \(i\), \(X_i=\{\chi_4\}\) and the plus part is \(V(i,\chi_4)\).

The scale on \(\chi\)-fields. For \(\psi=1\), \([E:\mathbb Q]=4\cdot2^e\), so each \((\ell,i)\) has \(|X_i|=2^{e+1}\) character Selmer groups. On the windows \(2^e\approx x^{2+8\varepsilon}\), so the sum of the plus parts becomes a weighted sum of about \(2x^{2+8\varepsilon}\cdot x^{401}\) Selmer lengths over \(\mathbb Q\).

## Role in this problem

This is the first step of the plus-part bound (P) ([[plus-part-bound-p]]): the plus parts over the number field \(E\) become Selmer lengths over \(\mathbb Q\) with twisted coefficients, which are then counted case by case in \((\ell,i,\eta)\) ([[case-split]]); all the arguments with Galois representations take place over \(\mathbb Q\) or over imaginary quadratic fields. The outer sum uses (a) at the primes outside \(B_\psi\), the inner sum uses (b) at the primes of \(B_\psi\) ([[pointwise-plus-bound]]). Together with Proposition 4 of [[sign-decomposition]] it is the version for Tate twists of the plus/minus splitting of class groups ([[cyclotomic-class-groups-plus-minus]]).

## Sources

- Washington 1997 (decomposition by characters, idempotents); Neukirch–Schmidt–Wingberg 2008 (inflation–restriction, extension of coefficients).
- paper-jaswal-zenodo §5.2 (“The plus part”: the reduction through characters, the inequality for \(\ell\nmid[(\mathbb Z/N)^\times:H]\) and the general one with a loss term; the primes where each is used).
- paper-rubinstein-zeta §III.9.3 (the inequality (III.259) for the plus part in the code), §III.9.5 (the case of \(\mathbb Q(\sqrt{-1})\)).
- alpoge-lean-archive, all under `src/Development/AutomorphicArithmetic/AutomorphicVarieties/`: `HeightAndVanishing/RedPrime.lean` (`UpperTheory.V.HV.redPrime`); `HeightAndVanishing/RedAll.lean` (`UpperTheory.V.HV.redAll`); `HeightAndVanishing/LayerLe.lean` (`lossAll`); `HeightAndVanishing/LossLe.lean` (`lossLe`: \(\lambda\le(Ni)^6\), \(\nu\le2Ni\)); `HeightAndVanishing/DirichletPrimeToLPartMulLPowerPart.lean` (`Host`, `Host.N`, `Host.H`, `Host.Big`, `Host.X`, `Vlen`, `Vn`); `CharacterLevelBounds/ShaFamMono.lean` (`Chr.rho`, `Chr.V`, `Chr.V'`, `Chr.evenSet`); `CharacterLevelBounds/VLe.lean` (`Chr.vLe`: \(V=V'\) when \(\ell\nmid n\)); `CharacterLevelBounds/EigV.lean` (`Chr.eigV`); `CharacterLevelBounds/PartModel.lean` (`Chr.partModel`).
