## Definition

After the average over translates, only the characters trivial on \(A_0\) remain on the Fourier side ([[core-inequality]]). This page splits them into two kinds: the kept characters, which make up \(G_{\operatorname{cyc}\psi}\), and the bounded characters, which only need bounds for their absolute values; it also shows how the shares of the tops give the weight \(\tfrac1{3o+1}\).

Notation as on [[host]]: \(\mathcal G=(\mathbb Z/2)^2\times H\), \(A_0\le H\) has index \(o\), \(T\subseteq H\) is the set of tops and \(N_T=|T|\). Put
\[
\Psi_0=\{\psi:\ \psi(0,0,s)=1\ \text{for all}\ s\in A_0\},\qquad X^\pm=\{\psi\in\Psi_0:\ \psi(1,0,0)=\pm1\}.
\]
\((1,0,0)\) generates the inertia group at \(d\), and \(\psi(1,0,0)=\pm1\). Let \(\Lambda\) be a level with set of primitive characters \(K\) ([[level]]), and let \(\chi_\psi\) be the primitive character induced by \(\psi\) through the Artin map ([[fourier-dictionary]]).

Definition 1. \(\psi\in\Psi_0\) is **kept** if \(\psi\in X^+\) and \(\chi_\psi\in K\); the set of kept characters is \(\mathcal K_A\). The other characters of \(\Psi_0\) are **bounded**: the characters of \(X^+\) with \(\chi_\psi\notin K\), and all characters of \(X^-\). For \(\psi\in \mathcal K_A\) put \(c_\psi=1\) if \(\psi\) is trivial on \(\{0\}\times H\), and \(c_\psi=c\) otherwise.

Definition 2 (the character hypotheses (KB)). Let \(c\in[-1,1]\), \(M_\Psi,K_o,C_E\ge0\), \(\varepsilon>0\), \(x>0\), and let \(\ell\) be a family of constants on the non-trivial characters. (KB) holds if

(KB1) the trivial character is kept;

(KB2) every kept character lies in \(\Psi_0\) and takes the value \(1\) at \((1,0,0)\);

(KB3) \(|\Psi_0|\le M_\Psi\);

(KB4) every kept character \(\psi\) non-trivial on \(\{0\}\times H\) satisfies \(\bigl|\sum_{\tau\in T}\psi(0,0,\tau)-c\,N_T\bigr|\le M_\Psi\,x^{-1+\varepsilon}N_T\);

(KB5) \(|\ell(\psi)|\le K_o\) for the non-trivial kept characters, and \(|\ell(\psi)|\le C_E\log x\) for the bounded characters.

## Statement

Lemma 1 (index). \(|\Psi_0|=4\,|H/A_0|=4o\).

Lemma 2 (the shares give the weights). Let \(\delta\ge0\) and suppose that for every \(\gamma\in H\)
\[
\Bigl|\#\{\tau\in T:\tau-\gamma\in A_0\}-\lambda_\gamma N_T\Bigr|\le\delta N_T,\qquad \lambda_\gamma=\frac4{3o+1}\ (\gamma\in A_0),\quad \lambda_\gamma=\frac3{3o+1}\ (\gamma\notin A_0).
\]
Then every non-trivial character \(\chi\) of \(H\) trivial on \(A_0\) satisfies \(\bigl|\sum_{\tau\in T}\chi(\tau)-\frac{N_T}{3o+1}\bigr|\le o\,\delta N_T\).

Proposition 3 (the character hypotheses from the host conditions). Let \(x>0\), suppose the host satisfies the [[host-conditions|host conditions]] (E1)–(E6) for the cyclotomic level \(\Lambda=\operatorname{cyc}\psi_0\) with constant \(C\), that the tops have the expected shares up to an error \(x^{-1+\varepsilon}\), and that \(\ell\) is compatible with the host. Then (KB) holds with \(c=\frac1{3o+1}\), \(M_\Psi=4o\), \(K_o=\sum_{\xi\in K,\,\xi\ne1}|\frac{L'}L(1,\xi)|\) and \(C_E=C\).

Proposition 4 (reading off the kept and bounded characters). Under the hypotheses of Proposition 3:

(a) in the notation \(\psi_{\alpha,\beta,j}=(\alpha,\ \beta+\varepsilon_j,\ \psi_0^j)\) of Proposition 1 (v) of [[host-field-existence]] (\(\varepsilon_j\) the parity of \(\psi_0^j\)), the kept characters are exactly the \(\psi_{0,0,j}\), \(0\le j<o\), so there are \(o\) of them; the bounded characters are the \(\psi_{\alpha,\beta,j}\) with \((\alpha,\beta)\ne(0,0)\), \(3o\) of them, corresponding to the twists \(\xi(\tfrac\cdot q)^\beta(\tfrac\cdot d)^\alpha\) with \(\xi\in\langle\psi_0\rangle\);

(b) \(\displaystyle\sum_{\psi\in \mathcal K_A}c_\psi\operatorname{Re}G^\Psi(\psi,x)=G_{\operatorname{cyc}\psi_0}(x)\);

(c) \(\displaystyle\sum_{\psi\in\Psi_0\setminus \mathcal K_A}|G^\Psi(\psi,x)|\le4o\,x^{1/2+\varepsilon}\).

## Proof

Lemma 1. The characters of \(\mathcal G\) are products of the \(4\) characters of \((\mathbb Z/2)^2\) with the characters of \(H\); such a product is trivial on \(\{0\}\times\{0\}\times A_0\) if and only if the factor on \(H\) is trivial on \(A_0\), that is, a character of \(H/A_0\), of which there are \(o\).

Lemma 2. Let \(\gamma_1=0,\gamma_2,\dots,\gamma_o\) represent the cosets of \(A_0\), and let \(n_i\) be the number of elements of \(T\) in the \(i\)-th coset. \(\chi\) is constant on cosets and induces a non-trivial character of \(H/A_0\), so \(\sum_i\chi(\gamma_i)=0\) ([[character-orthogonality]]) and
\[
\sum_{i=1}^o\chi(\gamma_i)\lambda_{\gamma_i}=\frac{4+3\sum_{i\ge2}\chi(\gamma_i)}{3o+1}=\frac{4-3}{3o+1}=\frac1{3o+1}.
\]
Hence \(\sum_\tau\chi(\tau)-\frac{N_T}{3o+1}=\sum_i\chi(\gamma_i)(n_i-\lambda_{\gamma_i}N_T)\), and each of the \(o\) terms has absolute value at most \(\delta N_T\).

Proposition 3. By (b) of [[fourier-dictionary]], \(\psi\mapsto\chi_\psi\) is injective. (KB1): the trivial character lies in \(X^+\) and \(\chi_1=1\in K\). (KB2): kept characters lie in \(X^+\) by definition. (KB3): (E1) says that the \(o\) of the host is the \(o\) of the level; then use Lemma 1. (KB4): a kept character non-trivial on \(\{0\}\times H\) restricts on \(H\) to a non-trivial character of \(H/A_0\); by (E4) and Lemma 2 with \(\delta=x^{-1+\varepsilon}\) the error is at most \(o\,x^{-1+\varepsilon}N_T\le4o\,x^{-1+\varepsilon}N_T\). (KB5): by compatibility \(\ell(\psi)=\frac{L'}L(1,\chi_\psi)\); for kept characters \(\chi_\psi\in K\), and for bounded characters use (E6).

Proposition 4. (a) By (d) of [[fourier-dictionary]], \(\chi_{\psi_{\alpha,\beta,j}}\) induces \((\tfrac\cdot d)^\alpha(\tfrac\cdot q)^\beta\psi_0^j\), with conductor \(d^\alpha q^\beta\) times that of \(\psi_0^j\). \(\psi(1,0,0)=(-1)^\alpha\), so \(X^+\) is \(\alpha=0\). The characters of \(K_\psi\) have conductors dividing the conductor \(M\) of \(\psi_0\), and \(q\nmid M\), so the characters with \(\beta=1\) are not kept; the \(o\) characters \(\psi_{0,0,j}\) with \(\alpha=\beta=0\) have \(\chi=(\psi_0^j)^*\), which is exactly \(K_\psi\). (b) By (a) and (c) of [[fourier-dictionary]], the left side is \(G(x)+\frac1{3o+1}\sum_{\xi\in K_\psi,\xi\ne1}G_\xi(x)\), which is \(G_{\operatorname{cyc}\psi_0}(x)\) of [[level]]. (c) By (E5), every bounded character has \(|\widehat G_{\chi_\psi}(x)|\le x^{1/2+\varepsilon}\), and there are at most \(|\Psi_0|=4o\) of them.

## Examples

The host of the character of order three modulo \(7\) in [the computations](#/computations?at=host-averaging): \(o=3\), \(\tfrac1{3o+1}=\tfrac1{10}\), \(|A_0|=8\). Take the tops \(T\) to be the \(8\) elements of \(A_0\) and \(6\) elements in each of the two other cosets, \(N_T=20\), so that the shares are exactly \(\tfrac4{10}\) and \(\tfrac3{10}\); then \(\frac1{N_T}\sum_\tau\psi_0^j(\tau)=1,\ 0.1,\ 0.1\) for \(j=0,1,2\), as Lemma 2 says. With equal shares for the three cosets the coefficient would be \(0\), and the powers of \(\psi_0\) would not survive with a positive weight. With shares \(7,7,6\) (\(\delta=0.05\)), \(|\sum_\tau\psi_0(\tau)-2|=1.732\), within \(o\delta N_T=3\).

At \(x=10^5\) the kept part is \(G(x)+\tfrac1{10}\bigl(G_{\psi_0}+G_{\bar\psi_0}\bigr)(x)=3.671+\tfrac2{10}\cdot24.984=8.668\), that is \(G_{\operatorname{cyc}\psi_0}(10^5)\). The values \(|\widehat G_\chi(10^5)|\) of the nine bounded characters range from \(5.8\) (conductor \(3\)) to \(1151.6\) (conductor \(3507\)); the latter exceeds \(\sqrt x=316.2\): this host has small \(q,d\), not chosen as a good pair. On the route \(\log q\) and \(\log d\) are powers of \(Y\), and the bound (E5) is the content of the chapter on [the auxiliary pair of primes](#/book/h-primes).

## Role in this problem

Propositions 3 and 4 are the bridge between [[core-inequality|the core inequality]] and \(G_{\operatorname{cyc}\psi_0}\): under (KB) the core inequality gives \(\sum_{\mathcal K_A}c_\psi\operatorname{Re}G^\Psi(\psi,x)\le x^{1/2+(C+3)\varepsilon}+\sum_{\Psi_0\setminus \mathcal K_A}|G^\Psi(\psi,x)|\), and Proposition 4 reads the left side as \(G_{\operatorname{cyc}\psi_0}(x)\) and bounds the sum on the right by \(4o\,x^{1/2+\varepsilon}\), which is the last \(+\varepsilon\) of the exponent ledger ([[window-inequality-at-point]]).

The weight \(\tfrac1{3o+1}\) comes from the larger share \(\tfrac4{3o+1}\): on each non-trivial character of the cosets, the combination of \(\tfrac4{3o+1}\) with \((o-1)\) shares \(\tfrac3{3o+1}\) leaves only \(\tfrac{4-3}{3o+1}\). This is where the weight of [[level]] comes from. In the case of \(\zeta\), \(o=1\) and \(A_0=H\): there are no non-trivial kept characters, the bounded characters are the three quadratic twists, and the combination left after averaging is \(G+G_{(\cdot/q)}-G_{(\cdot/d)}-G_{(\cdot/qd)}\), the weight \((1+\chi_q)(1-\chi_d)\) ([auxiliary primes and host fields](#/book/part-host)).

## Sources

- paper-adriazola-route §9.4 Lemma 9.6 and the remark after it (Lemma 2, \(c=1/(3o+1)\), \(\nu=o\,x^{-1+\varepsilon}\)), §9.3 item 8 (\(X_\pm\), the kept characters and the full statement of (E1)–(E6)), §7.4 (what `CharsA` asks: \(\nu=4o\,x^{-1+\varepsilon}\); the bounded characters are \(\xi(\tfrac\cdot q)^i(\tfrac\cdot d)^j\)).
- paper-jaswal-zenodo §3.7.
- paper-kramer-unpacking (2.17).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/DedekindLFunctions/SplitInertia.lean` (`PsiA`, `wtA`, `GmA`, `SigA`, `CharsA`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Analytic.lean` (`Frame.Xp`, `Frame.Xm`, `HostRaw.Kept`, `HostRaw.Bounded`, `KeptInXp`, `BoundedCharsPointwise`); `Development/AutomorphicArithmetic/PrimitiveCosets/CardPsiA.lean` (Lemma 1), `TopsSum.lean` (`UpperTheory.Comparison₂.tops_sum`, Lemma 2), `charsA.lean` (Proposition 3), `GmAEq.lean` (Proposition 4 (b)), `SigALe.lean` (Proposition 4 (c)), `CoreAtH.lean` (`keptA`, `koOf`); `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`Frame.lam`, `Frame.Shares`, `EAtH`).
