## Statement

Notation. \(\ell\) is a prime and \(L_0\) a number field. A number field \(L_1\supseteq L_0\) is a **layer** of degree \(\ell^m\) over \(L_0\) if \(L_1=L_0(\zeta_{\ell^j})\) for some \(j\) and \([L_1:L_0]=\ell^m\); when \(L_0\) contains \(\mu_\ell\) (\(\mu_4\) if \(\ell=2\)), this is the \(m\)-th layer of the cyclotomic \(\mathbb Z_\ell\)-extension ([[zp-extensions]]). \(h_\ell(L,i)\) and \(k_\ell(L,i)\) are the lengths of \(\text{Ш}^1_\ell(L,i)\) and of \(H^2(G_{L,S_\ell},\mathbb Z_\ell(i+1))\) ([[sha-of-tate-twist]]). Put \(j_0=3+\lfloor\log_\ell\max(1,R)\rfloor\).

Definition \((\mathrm{Iw})\) (the Iwasawa bound \((\mathrm{Iw})_{\ell,R}(L_0)\)). The following two clauses hold.

\((\mathrm{Iw1})\) There are an integer \(c\ge0\) with a primitive \(\ell^c\)-th root of unity in \(L_0\), an \(R'\le R\) and points \(s_1,\dots,s_{R'}\) (**centres**) of a field with a non-archimedean absolute value extending that of \(\mathbb Q_\ell\), such that for every \(i\ge1\), every layer \(L_1\) of degree \(\ell^m\) and every integer \(B\ge0\): if \(|s_r-i|\ge\ell^{-B}\) for all \(r\), then
\[
h_\ell(L_1,i)\le R'\bigl(\max(m,j_0)+c+B\bigr).
\]

\((\mathrm{Iw2})\) For the layer \(L_2\) of degree \(\ell^{j_0}\) and every layer \(L_1\) of degree \(\ell^m\), \(h_\ell(L_1,i)\le k_\ell(L_2,i)+R\max(m-j_0,0)\).

The tower condition \(\mathrm{Tw}_\ell(L_0,R)\). \(L_0\) is totally complex and contains \(\mu_\ell\) (\(\mu_4\) if \(\ell=2\)), \(R\ge1\), and the Iwasawa module \(X'_\infty\), the Galois group of the maximal unramified abelian pro-\(\ell\) extension of \(L_0(\mu_{\ell^\infty})\) in which the primes above \(\ell\) split completely, is generated over \(\mathbb Z_\ell\) by at most \(R\) elements.

Proposition (theorems of the code). (a) Given Poitou–Tate duality, local finiteness and local duality, \(\mathrm{Tw}_\ell(L_0,R)\) implies \((\mathrm{Iw})_{\ell,R}(L_0)\). (b) By the Ferrero–Washington theorem ([[ferrero-washington]]), for an odd prime \(\ell\) and an abelian field \(L_0\) containing \(\mu_\ell\) there is \(R\) with \(\mathrm{Tw}_\ell(L_0,R)\). (c) For \(\ell=2\): there is \(R_0\) depending only on \(\psi\) such that for all primes \(q\equiv3\pmod8\), \(d\equiv7\pmod{16}\) (prime to the conductor of \(\psi\)), \(L_0=\mathbb Q(\psi)(\sqrt{-1},\sqrt{-q},\sqrt{-d})\) satisfies \(\mathrm{Tw}_2(L_0,R_0)\); here \(\mathbb Q(\psi)\) is the field cut out by the kernel of \(\psi\).

Theorem \((\mathrm{Win})\) (the window theorem). Let \(\psi\) be primitive, \(B_\psi\) a finite set of odd primes depending only on \(\psi\), \(R_\ell\) for \(\ell\in B_\psi\) such that \(\mathrm{Tw}_\ell(\mathbb Q(\zeta_{\ell M}),R_\ell)\) holds, \(R=R_0+\sum_{\ell\in B_\psi}R_\ell\), \(C_K\) the constant of (K), \(C_t\ge1\), and
\[
J=2^{R+2}\Bigl(\frac{2C_KC_t}\varepsilon\Bigr)^R .
\]
For every \(0<\varepsilon<\tfrac1{52}\) and every \(A_1\) there is \(X_0\) such that for every pair of functions \(e,t\) with \(e(x)\ge2\), \(2^{e(x)}\le x^{A_1}\) and \(2\le t(x)\le x^{C_t}\) for \(x\ge2\) (\(X_0\) does not depend on them), every \(X\ge X_0\) and every pair of such primes \((q,d)\) with \(\log(qd)\le X^{\varepsilon/(4J)}\) there is \(Y\) with \(X^{1/J}\le Y\) and \(Y^2\le X\) such that for every \(x\in[Y,Y^2]\):

\((\mathrm{Win2})\) for the \(\chi\)-field \(E=E_{\psi,e(x),q,d}\), \(\sum_{1\le i<t(x)}h_2(E,i)\le\exp(x^{4\varepsilon/5})\);

\((\mathrm{WinB})\) for \(\ell\in B_\psi\) and the layer \(L_1\) of degree \(\ell^{j_0}\) over \(\mathbb Q(\zeta_{\ell M})\), \(\sum_{1\le i<t(x)}h_\ell(L_1,i)\le\exp(x^{4\varepsilon/5})\).

## Proof

\((\mathrm{Win})\) from \((\mathrm{Iw})\), effective finiteness (K) and the window lemma. The proof is relative: besides \((\mathrm{Iw})\) and (K) it uses two facts whose proofs have not been read, the lemma \(h_2(E,i)\le1+h_2(L_1,i)\) of Step 1 and the bound for the discriminants of the layers in Step 4; given these, the argument below is complete {{status:paper}}.

Step 1, reducing \(\ell=2\) to a layer. \(E\) is contained in \(L_0(\zeta_{2^{e+2}})\), a layer \(L_1\) of degree \(2^m\) over \(L_0\) with \(m\le e+2\), and \(h_2(E,i)\le1+h_2(L_1,i)\) (a lemma of the code, whose proof has not been read). By \(2^{e}\le x^{A_1}\), \(m\le a(1+\log x)\) with \(a\) depending only on \(A_1\).

Step 2, exceptional twists. For \(\ell=2\) and each \(\ell\in B_\psi\), \((\mathrm{Iw1})\) gives at most \(R_\ell\) centres (at most \(R_0\) for \(\ell=2\)). With \(Z=\lfloor X^{C_t}\rfloor\), the lemma on exceptional twists ([[window-lemma]], Lemma 1) gives a set \(\mathrm{Exc}\subset[1,Z]\) of at most \(R\) exceptional twists, outside which every \(i\le Z\) satisfies \(|s_r-i|\ge\ell^{-B}\) for the relevant \(\ell\), with \(B=\lfloor\log_\ell Z\rfloor\).

Step 3, the window. The window lemma (Lemma 2) with \(\mathrm{Exc}\), \(C=C_t\) and \(\eta=\varepsilon/(2C_K)\) gives \(Y\) with \(X^{1/J}\le Y\) and \(Y^2\le X\) such that for \(x\in[Y,Y^2]\) the elements of \(\mathrm{Exc}\) not exceeding \(x^{C_t}\) are at most \(x^{\varepsilon/(2C_K)}\).

Step 4, a bound for each twist. Let \(x\in[Y,Y^2]\), \(1\le i\le x^{C_t}\), and \(L_1\) a layer of degree \(\ell^m\) with \(m\le a(1+\log x)\). If \(i\notin\mathrm{Exc}\), \((\mathrm{Iw1})\) gives \(h_\ell(L_1,i)\le R(\max(m,j_0)+c+B)\), and \(B\le C_t\log X/\log\ell\le2C_tJ\log x\) (since \(X\le x^J\)), so this is at most \(C(1+\log x)\). If \(i\in\mathrm{Exc}\), then \(i\le x^{\varepsilon/(2C_K)}\); by \((\mathrm{Iw2})\), \(h_\ell(L_1,i)\le k_\ell(L_2,i)+Rm\), where \(L_2\) is the fixed layer of degree \(\ell^{j_0}\), of degree at most some \(n_0\), with \(\log(2|d_{L_2}|)\le c_0x^{\varepsilon/4}\) (a lemma of the code, whose proof has not been read; \(q,d\) occur in the discriminant of \(L_0\), and \(\log(qd)\le X^{\varepsilon/(4J)}\le x^{\varepsilon/4}\)). By (K), \(k_\ell(L_2,i)\log\ell=\log\#H^2\), so
\[
k_\ell(L_2,i)\le\frac1{\log2}\exp\bigl((2i\,n_0)^{C_K}\log(2|d_{L_2}|)\bigr)\le\frac1{\log2}\exp\bigl((2n_0)^{C_K}x^{\varepsilon/2}\cdot c_0x^{\varepsilon/4}\bigr)\le\exp(Cx^{3\varepsilon/4}),
\]
where \(C\) has been enlarged to absorb the factor \(1/\log2\). In both cases \(h_\ell(L_1,i)+1\le C(1+\log x)+2\exp(Cx^{3\varepsilon/4})\).

Step 5, the sum. \(\sum_{i<t(x)}\le x^{C_t}\bigl(C(1+\log x)+2\exp(Cx^{3\varepsilon/4})\bigr)\le\exp(x^{4\varepsilon/5})\) for \(x\ge x_0\), because \(\tfrac34\varepsilon<\tfrac45\varepsilon\). Choose \(X_0\) with \(X_0^{1/J}\ge x_0\). Together with Step 1 this gives \((\mathrm{Win2})\) and \((\mathrm{WinB})\).

Parts (a)–(c) of the proposition have no readable written proof. The mechanism of (a) is the Iwasawa-theoretic fact that “the length of twisted coinvariants is a constant plus \(\sum_rv_\ell(i-s_r)\)” ([[zp-extensions]]), but the code does not identify the centres with zeros of a characteristic power series; the statement treats them as data. Its proof, about thirty files, has not been read. (b) follows from the bounded-rank form of the Ferrero–Washington theorem (formally proved in the code, not read), and the step from bounded rank to the tower condition (the number of generators of \(X'_\infty\)) has not been read either. (c) is an additional uniformity statement, which also uses the Ferrero–Washington theorem (for \(\mathbb Q(\psi)(\sqrt{-1})\)); it is discussed next.

### Uniformity of the number of centres

\(J\) depends only on \(R\). The auxiliary primes \(q,d\) grow with \(X\); if the number \(R_0\) of centres at \(\ell=2\) depended on \((q,d)\), \(J\) would depend on \(X\), and the \(Y\ge X^{1/J}\) given by the window lemma would no longer be useful. Part (c) asks for an \(R_0\) independent of \((q,d)\). The congruence conditions act here: the Galois group of the cyclotomic \(\mathbb Z_2\)-extension of \(\mathbb Q\) is \(\mathbb Z_2^\times/\{\pm1\}\cong1+4\mathbb Z_2\), and the Frobenius of \(q\) is the class of \(\pm q\). For \(q\equiv3\pmod8\), \(-q\equiv5\pmod8\) topologically generates \(1+4\mathbb Z_2\), so \(q\) is inert in it, with a single place above it; for \(d\equiv7\pmod{16}\), \(-d\equiv9\pmod{16}\) generates the subgroup \(1+8\mathbb Z_2\) of index \(2\), so there are exactly two places above \(d\). So in the tower of \(\mathbb Q(\psi)(\sqrt{-1})\) the number of places above \(q,d\) is bounded independently of \((q,d)\), and the growth of the rank of the Iwasawa module when \(\sqrt{-q},\sqrt{-d}\) are adjoined is governed by these places (a phenomenon of the type of Kida's formula). On this basis the code proves, through two quadratic steps, \(R_0=4(g+6[\mathbb Q(\psi):\mathbb Q])\), with \(g\) a rank bound for \(\mathbb Q(\psi)(\sqrt{-1})\) {{status:code-review}}; this argument has not been read.

## Examples

\(B_\psi\) consists of \(3\) and the odd prime factors of \(o\cdot M\cdot p_K\cdot h^\ast\cdot p_1\), where \(p_K\) is the least prime \(p\equiv3\pmod4\), \(p\ge7\), not dividing \(M\), \(h^\ast\) is the class number of \(\mathbb Q(\sqrt{-p_K})\), and \(p_1\) is another auxiliary prime; for \(\psi=1\), \(p_K=7\), \(h^\ast=1\), \(p_1=3\) and \(B_\psi=\{3,7\}\). For \(\ell=3\), \(L_0=\mathbb Q(\zeta_3)\); \(3\) is a regular prime, the class numbers of the fields \(\mathbb Q(\zeta_{3^n})\) are all prime to \(3\), and the Iwasawa module of the tower has small rank. An instance of the shape of \((\mathrm{Iw1})\) over \(\mathbb Q\) is the example on [[window-lemma]]: for \(\ell=37\) the lengths fit \(1+v_{37}(i-s)\) with a single centre.

The size of \(J\). With \(R=3\), \(C_K=1\), \(C_t=401\), \(\varepsilon=\tfrac1{100}\), \(J=32\cdot80200^3\approx1.65\times10^{16}\). The window \([Y,Y^2]\) is only guaranteed to satisfy \(Y\ge X^{1/J}\): to get \(Y\ge10^{100}\), \(X\) must exceed \(10^{1.65\times10^{18}}\). This shows once more that the argument is asymptotic.

## Role in this problem

\((\mathrm{Win})\) provides the windows of the \(\text{Ш}\) window bound (V) and the bound for the part at \(\ell=2\); the bounds at the primes of \(B_\psi\) are used in the counts for the plus parts ([[sha-window-bound-v]], [[plus-part-bound-p]]). The plus-part bound (P) is stated on the same windows given by \((\mathrm{Win})\), and the two are combined on [[joint-window-statement]]. \((\mathrm{Win})\) rests on \((\mathrm{Iw})\), the Ferrero–Washington theorem, (K), the window lemma and the uniformity at \(\ell=2\); of these only the window lemma has a complete written proof, and the written proof of the step deriving \((\mathrm{Win})\) from them is relative, as explained above. The uniformity is one of the items of the load-bearing point (D) ([[load-bearing-d-sha-plus]]).

## Sources

- paper-rubinstein-zeta §III.9.4 (“The window”: the first clause of \((\mathrm{Iw})\), (III.262)–(III.263), the definition of layers, the centres as data; the first row of the table), list (C) (\((\mathrm{Win})\) and \((\mathrm{Iw})\) have no published counterpart).
- paper-jaswal-zenodo §5.2 (“The prime 2 and the small primes”: the statement of \((\mathrm{Win})\) and \(B_\psi\)); paper-zhang-ihes §5.5 (\(L_0=A(\sqrt{-1},\sqrt{-q},\sqrt{-d})\), \(h_2(E,j)\le1+h_2(L,j)\), \(R\) independent of \(q,d\)); paper-naskrecki-guide §6.
- The splitting of primes in the cyclotomic \(\mathbb Z_2\)-extension: Washington 1997. Kida 1980.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/AutomorphicVarieties/PrimeSetBoundDataOfPrimitiveChar.lean` (`BConst`, `ThmBab`, `IsBWindow`, `BaAt`, `BbAt`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/SecondBound.lean` (`jZero`, `ABound`, `SecondBound`, `TwoBase`, `TwoIn`, `FixedIn`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/ThmBabOf.lean` (`UpperTheory.V.Win.thmBab_of`), `PartA.lean`, `PartB.lean`, `Point2.lean`, `Final.lean`; `src/Development/AutomorphicArithmetic/AutomorphicVarieties/LayeredIsomorphisms/ThmBabOfLemmaK.lean` (`thmBab_of_lemmaK`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/NumberFieldTowers/XTwApplyApply.lean` (`IsTower`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/AdditiveValuationNorms/ABoundOfIsTower.lean` (`UpperTheory.V.PropA.aBound_of_isTower`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/QuadraticExtensions/IsAlgClosureRat.lean` (`towerTwo`, `towerFixed`, `baseRk`, `twoIn`, `fixedIn`); `src/Development/AutomorphicArithmetic/AutomorphicVarieties/StmtFields.lean` (`Bchi`).
