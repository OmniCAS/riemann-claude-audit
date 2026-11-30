## Statement

The notation is that of [[sizes-of-data]]: parameters \(q_0,d\), \(K=\mathbb Q(\sqrt{-d})\), \(\chi_d=(\,\cdot\,/d)\), \(h_K\) the class number of \(K\), \(C_0\) the constant that depends on the parameters only; for \(s\ge1\), \(l_0=3^{\lfloor\log_3s\rfloor+4}\), \(T=3l_02^s\), \(q_1=q_0T\), \(q_2=(q_0d)^{s+6}\), \(E=K(\zeta_{q_1})\), whose set \(\Phi\) of infinite places is identified with \((\mathbb Z/q_1)^\times\).

**Theorem (existence of the data).** Let \(0<\eta<1/100\). For every sufficiently large integer \(x\) there are admissible data ([[sizes-of-data]], Definition 2) in which the prime sum has length \(x\) and
\[
x_1=\bigl\lfloor\exp(x^{\eta/6})\bigr\rfloor,
\]
\(b\) is the least multiple of \(q_1x_1\) above \(\exp(x^\eta)\), \(m\) is the least power of \(2\) with \(m\ge\sqrt x\), and \(r\) is the least power of \(3\) with \(r\ge x^5\). These data satisfy
\[
x^{\eta/6}-1\le\log x_1,\qquad x^\eta\le\log b\le x^\eta+1 .
\]

**Corollary.** Let \(0<\eta<1/100\). For every sufficiently large integer \(x\) there are admissible data of length \(x\) with
\[
m\ge\sqrt x,\qquad\log b\le2x^{\eta},\qquad\log x_1\ge x^{\eta/12}.
\]

The corollary is the form that [[one-sided-bound]] uses. The proof has three parts: sparse \(b\)-places from sets of Behrend's type (Lemma 1, Proposition 2); the primes \(p_0,p_1,N\) from primes in logarithmic windows (Theorem 3, Lemmas 4 and 5); and the choice of the scales, with a check of Definition 2 clause by clause.

## Sparse \(b\)-places

**Lemma 1 (sets of Behrend's type).** Let \(n,H,B\ge1\) be integers and \(o\) an integer with \((BH)^n\le o\). There is a set \(S\) of at least \(H^n/(nH^2)\) integers in \([0,o)\) such that if \(e_1,e_2,e_3\in S\), integers \(\alpha,\alpha'>0\) have \(\alpha+\alpha'\le B\), and
\[
(\alpha+\alpha')\,e_2\equiv\alpha e_1+\alpha'e_3\pmod o,
\]
then \(e_1=e_2=e_3\).

*Proof.* The squared lengths of the vectors in \(\{0,\dots,H-1\}^n\) are integers in \([0,n(H-1)^2]\), at most \(nH^2\) values, so some sphere \(\sum_lv_l^2=\lambda\) contains at least \(H^n/(nH^2)\) of these vectors. Let \(S\) be the set of integers \(e=\sum_lv_l(BH)^l\) whose digits in base \(BH\) form such a vector; they are below \((BH)^n\le o\). In a congruence as in the statement, the digit vectors of the two sides \((\alpha+\alpha')e_2\) and \(\alpha e_1+\alpha'e_3\) are \((\alpha+\alpha')v\) and \(\alpha u+\alpha'w\), with all entries below \(BH\); so both sides lie in \([0,o)\), the congruence is an equality, and as the representation in base \(BH\) is unique, \((\alpha+\alpha')v=\alpha u+\alpha'w\). The three vectors have squared length \(\lambda\), so
\[
\alpha\alpha'|u-w|^2=(\alpha+\alpha')\bigl(\alpha|u|^2+\alpha'|w|^2\bigr)-|\alpha u+\alpha'w|^2=(\alpha+\alpha')^2\lambda-(\alpha+\alpha')^2\lambda=0,
\]
hence \(u=w\), and then \(v=u\). \(\blacksquare\)

With \(B=2\) and \(\alpha=\alpha'=1\) these are the sets without three-term progressions of [[behrend-construction]]; here all weighted means with total weight at most \(B\) are avoided at once.

**Proposition 2 (sparse sets).** Let \(n\ge1\) and let a real \(W\ge1\) satisfy \(W\le2^s\le W^n\), \((2l_0)^n\le W\) and \(3l_0n2^n\le W^3\); let \(2l_0(P+1)<2^s\). Then there is a set \(S\subseteq\Phi\) of places of class \(-1\) modulo \(q_0\), sparse for the primes up to \(P\), with \(T\le\#S\cdot W^6\).

The proof uses two elementary facts. (i) If \(v\ge2\) and \(w\) is odd, then \(1+2^vw\) has order exactly \(2^s\) modulo \(2^{s+v}\); likewise \(4=1+3\) has order exactly \(3^{c-1}\) modulo \(3^c\). Indeed \((1+2^vw)^2=1+2^{v+1}(w+2^{v-1}w^2)\) with an odd bracket, so by induction \((1+2^vw)^{2^j}=1+2^{v+j}w_j\) with \(w_j\) odd, and the units modulo \(2^{s+v}\) form a \(2\)-group; for \(1+3\), \((1+3w)^3=1+9(w+3w^2+3w^3)\) with a bracket congruent to \(w\) modulo \(3\), and \(4\) lies in the subgroup of classes \(\equiv1\pmod3\), which is a \(3\)-group. (ii) If \(\ell\) is an odd prime, \(o\ge1\) and \(\ell^o\equiv1\pmod{2^{s+1}}\), then \(2^s\le(\ell+1)o\). If \(o\) is odd, \((\ell^o-1)/(\ell-1)\) is a sum of \(o\) odd numbers, hence odd, so \(2^{s+1}\mid\ell-1\) and \(2^{s+1}\le\ell-1\). If \(o=2^wo'\) with \(w\ge1\) and \(o'\) odd, the \(2\)-adic valuation of \(\ell^o-1\) is \(v_2(\ell-1)+v_2(\ell+1)+w-1\), where one of \(v_2(\ell\pm1)\) equals \(1\) and the other is at most \(\log_2(\ell+1)\); so \(2^{s+1}\le(\ell+1)2^w\le(\ell+1)o\).

*Proof.* Choose \(k\) such that \(H=2^k\) satisfies \(H^n\le2^s/W<(2H)^n\). Then \(H^n\le W^{n-1}\), so \(H\le W\), and \((2l_0H)^n\le W\cdot2^s/W=2^s\). Write \(q_0=2^vu\) with \(u\) odd, so \(v\ge4\). The integer \(g=1+3l_0q_0=1+2^v(3l_0u)\) has order exactly \(2^s\) modulo \(2^{s+v}\) (fact (i)), and \(2^{s+v}\mid q_1\). Lemma 1 with \(B=2l_0\) and \(o=2^s\) gives a set \(S_0\subseteq[0,2^s)\); let \(S\) be the set of the places \(-g^e\), \(e\in S_0\). They are distinct modulo \(2^{s+v}\); as \(g\equiv1\pmod{3l_0q_0}\), they all have class \(-1\) modulo \(3l_0q_0\), hence modulo \(q_0\). The count:
\[
\#S\ge\frac{H^n}{nH^2}>\frac{2^s}{W\,2^n\,nH^2}\ge\frac{T}{3l_0\,n\,2^n\,W^3}\ge\frac{T}{W^6}.
\]

Sparseness. Suppose \(\sigma=-g^{e_1}\), \(\tau=-g^{e_2}\), \(\rho=-g^{e_3}\), a prime \(\ell\le P\) and \(0<i<j<l_0\) violate sparseness. If \(\ell=2\): \(3l_0=3^c\) with \(c=\lfloor\log_3s\rfloor+5\) divides \(q_1^{(2)}\), and all places of \(S\) have class \(-1\) modulo \(3^c\), so \(\tau/\sigma\equiv1\); squaring \(\tau/\sigma\equiv\pm2^i\) gives \(4^i\equiv1\pmod{3^c}\), against the order \(3^{c-1}=l_0>i\) of \(4\). If \(\ell\) is odd: \(2^{s+v}\mid q_1^{(\ell)}\), and squaring the two congruences gives, modulo \(2^{s+v}\),
\[
(g^{e_2-e_1})^{2j}\equiv\ell^{2ij}\equiv(g^{e_3-e_1})^{2i},
\]
so \(2je_2\equiv2(j-i)e_1+2ie_3\) modulo the order \(2^s\) of \(g\). With \(\alpha=2(j-i)>0\), \(\alpha'=2i>0\) and \(\alpha+\alpha'=2j\le2l_0\), Lemma 1 gives \(e_1=e_2=e_3\). Then \(\tau=\sigma\) and \(\ell^{2i}\equiv1\pmod{2^{s+1}}\), and fact (ii) gives \(2^s\le(\ell+1)\,2i\le(P+1)\,2l_0\), against the hypothesis. \(\blacksquare\)

## Primes in logarithmic windows

**Theorem 3 (primes in logarithmic windows).** Let \(M_0\) be a positive multiple of \(4\) and \(A\ge1\). For all sufficiently large \(W\): for every integer \(k>1\) with \(M_0^k\le W^A\) and every \(U\in[W,W^A]\) there is a prime \(p\equiv1\pmod{M_0^k}\) with \(\log p\in[U,U+W]\).

*Proof.* Put \(q=M_0^k\), \(Y=e^U\) and \(X=e^{U+W}\). Then \(q\le W^A\le U^A\le(\log Y)^A\le(\log X)^A\). By the Siegel–Walfisz theorem ([[siegel-walfisz]]) there are \(C\) and \(c>0\), depending only on \(A\), with
\[
\psi(z;q,1)=\frac z{\varphi(q)}+O\bigl(z\,e^{-c\sqrt{\log z}}\bigr)\qquad(z=X,Y),
\]
where the constant in \(O\) is at most \(C\). Since \(X\ge eY\), subtracting gives
\[
\psi(X;q,1)-\psi(Y;q,1)\ge\frac{X}{2\varphi(q)}-2CX e^{-c\sqrt U}\ge X\Bigl(\frac1{2U^A}-2Ce^{-c\sqrt U}\Bigr),
\]
which exceeds \(X^{1/2}\log^2X\) when \(U\ge W\) is large; and the higher powers of primes in \((Y,X]\) contribute at most \(X^{1/2}\log^2X\) to \(\psi\). So \((Y,X]\) contains a prime \(p\equiv1\pmod q\). \(\blacksquare\)

The constants in the Siegel–Walfisz theorem are not effective, so “sufficiently large” cannot be made explicit; for an existence statement this does not matter.

**Lemma 4 (the primes \(p_0,p_1\)).** Let \(W>0\) and \(L\) with \((2h_K+2)W\le L\), and suppose that for every \(U\in[10L,11L]\) the window \([U,U+W]\) contains the logarithm of a prime \(p\equiv1\pmod{q_2^2}\). Then there are two distinct such primes \(p_0,p_1\in[e^{10L},e^{11L}]\) and \(\bar\pi_M\in\mathcal O_K\) with \(\pi_M\bar\pi_M=p_0p_1\).

*Proof.* Take one prime \(p_i\) from each of the \(h_K+1\) disjoint windows \([10L+2iW,\,10L+2iW+W]\), \(0\le i\le h_K\), all inside \([10L,11L]\). As \(d\mid q_2\), \(p_i\equiv1\pmod d\), so \(\chi_d(p_i)=1\) and \(p_i\) splits in \(K\): \(p_i\mathcal O_K=I_i\bar I_i\) ([[quadratic-fields]]). Two of the \(h_K+1\) ideal classes \([I_i]\) coincide, \([I_i]=[I_j]\) with \(i\ne j\); as \([\bar I_j]=[I_j]^{-1}\), the ideal \(I_i\bar I_j\) is principal, and a generator has norm \(p_ip_j\). \(\blacksquare\)

**Lemma 5 (the level \(N\)).** Let \(b=e^L\) with \(L\ge7\) and \(W^2\le L\); let \(m\ge2\), weights \(\kappa(\tau)\in[1,b]\) at the places, \(M\in[b^{20},b^{22}]\) and \(q_1d\le b\); and suppose that for every \(U\in[mL,24mL]\) the window \([U,U+W]\) contains the logarithm of a prime \(\equiv1\pmod{q_2^2}\). Then there are such a prime \(N\) with \(\log N_-\le\log N\le\log N_-+\sqrt L\) (\(N_-\) as in [[sizes-of-data]], Definition 2) and \(\pi_N\in\mathcal O_E\) with \(\pi_N\bar\pi_N=N\).

*Proof.* \(E\subseteq\mathbb Q(\zeta_{q_1d})\), root discriminants do not decrease in extensions, and the root discriminant of \(\mathbb Q(\zeta_{q_1d})\) is at most \(q_1d\); so \(1\le\mathrm{rd}_E\le q_1d\le b\), \(19L\le\log(M\mathrm{rd}_E/2\pi)\le23L\), and as in the proof of Theorem 4 of [[sizes-of-data]], \(\log N_-\in[mL,24mL]\). The window at \(U=\log N_-\) gives a prime \(N\) with \(\log N\in[\log N_-,\log N_-+W]\), and \(W\le\sqrt L\). As \(4\mid q_0\mid q_2^2\), \(N\equiv1\pmod4\), so \(N=u^2+v^2\) by Fermat's theorem; \(E\) contains \(i=\zeta^{q_1/4}\), and \(\pi_N=u+vi\) serves. \(\blacksquare\)

## Proof of the theorem

Put \(y=\log x\) and \(W=x^{\eta/6}\), so \(\log W=\eta y/6\). Choose an integer \(n\ge1\) with \(99q_0d<n\eta/6\); then \(99q_0d\,y\le n\log W\). For large \(x\) the following hold, since each says that a fixed power of \(y\) (or a constant) is smaller than \(W=e^{\eta y/6}\), and the first uses \(\eta<1/100\):
\[
100(6\log W+1)\le y,\quad10^{12}C_0\le\log W,\quad2\cdot10^6y\le W,\quad2h_K+2\le W,
\]
\[
n+1\le W,\quad(5184\,y)^n\le W,\quad7776\,y\,n\,2^n\le W .
\]
Moreover, by Theorem 3 with \(M_0=q_0d\), a multiple of \(4\), and \(A=n+7\): for large \(x\), for every \(k>1\) with \((q_0d)^k\le W^{n+7}\) and every \(U\in[W,W^{n+7}]\), the window \([U,U+W]\) contains the logarithm of a prime \(\equiv1\pmod{(q_0d)^k}\).

*Ranks.* Let \(m=2^{e+1}\) and \(r\) be the least powers of \(2\) and \(3\) with \(m\ge\sqrt x\) and \(r\ge x^5\); then \(m\le2\sqrt x\), \(r\le3x^5\) and \(e\ge0\). From \(2^e<\sqrt x\), \(s=22(e+1)\le22\bigl(y/(2\log2)+1\bigr)\le32y\). Hence \(2(s+6)\log(q_0d)\le(64y+12)q_0d\le99q_0dy\le n\log W\), that is \(q_2^2\le W^n\); and \(2^s\mid q_1\mid q_1d\mid q_2^2\). Also \(\log W\le y/2\), so
\[
W\le\sqrt x\le m\le2^s\le W^n .
\]

*Places.* \(l_0\le81s\le2592y\), so \((2l_0)^n\le(5184y)^n\le W\) and \(3l_0n2^n\le7776yn2^n\le W\le W^3\). Further \(kt+1\le5r^2+1\le46x^{10}\) and \(2l_0(kt+1)\le5184\cdot46\,y\,x^{10}<10^6y\,x^{10}\le x^{11}\le2^s\). Proposition 2 with \(P=kt\) gives the set \(\Phi_b\) of \(b\)-places: of class \(-1\) modulo \(q_0\), sparse for the primes up to \(kt\), with \(T\le\#\Phi_b\cdot W^6\).

*Scales.* Let \(x_1=\lfloor e^W\rfloor\), so \(\log x_1\in[W-1,W]\). From \(q_1\le W^n\) and \(n+1\le W\), \(q_1x_1\le W^ne^W\le e^{(n+1)W}\le e^{W^6}\), so the least multiple \(b\) of \(q_1x_1\) above \(e^{W^6}=\exp(x^\eta)\) has \(b\le2e^{W^6}\); hence \(\log b\in[W^6,W^6+1]\) and \(\log\log b\in[6\log W,6\log W+1]\). Thus \(T\le\#\Phi_bW^6\le\#\Phi_b\log b\). Checking (D1): \(10^{12}C_0\le\log W\le\log\log b\); \(100\log\log b\le100(6\log W+1)\le y\); \(\log x_1\ge W-1\ge10^6y\); \(10^6\log x_1\le10^6W\le W^6\le\log b\); \(6\log\log x_1\le6\log W\le\log\log b\). And \(q_1x_1\mid b\) by the choice of \(b\).

*Primes.* Put \(L=\log b\); then \(L\ge W^6\ge W^2\ge7\). For \(U\in[L,24mL]\) we have \(U\ge W\) and \(U\le24m(W^6+1)\le W^n\cdot W^7\); the modulus \(q_2^2=(q_0d)^{2(s+6)}\le W^n\le W^{n+7}\) has exponent \(2(s+6)>1\). So all these windows contain the logarithm of a prime \(\equiv1\pmod{q_2^2}\). Since \((2h_K+2)W\le W^2\le L\), Lemma 4 gives \(p_0,p_1\in[b^{10},b^{11}]\) and \(\bar\pi_M\). The weights \(\kappa\) are \(b\) or \(xb/x_1\), both in \([1,b]\); \(M=p_0p_1\in[b^{20},b^{22}]\); and \(q_1d\le W^n\le b\); so Lemma 5 gives \(N\) and \(\pi_N\).

Thus (D1)–(D4) all hold, and \(\log x_1\ge W-1=x^{\eta/6}-1\), \(\log b\in[x^\eta,x^\eta+1]\). \(\blacksquare\)

*Proof of the corollary.* Take the data of the theorem. Then \(\log b\le x^\eta+1\le2x^\eta\) and \(m\ge\sqrt x\); and for \(u=x^{\eta/12}\ge2\), \(\log x_1\ge u^2-1\ge u\). \(\blacksquare\)

## Sources

- Lean, commit `72fead10`, `New/Reduction/Data/Existence.lean` and `Lib/Analytic/Primes.lean`: Lemma 1 is `New.exists_three_term_free` with `New.eq_of_add_mul_eq_of_sum_sq_eq`; Proposition 2 is `New.Parameters.exists_isSparse`, whose proof uses `New.Parameters.exists_orderOf_placeClass_eq`, `New.Parameters.exists_large_isSparse`, `New.Parameters.placeClass_sq_eq`, `New.modEq_orderOf_of_div_pow_eq` and `New.two_pow_le_of_pow_eq_one`, and its form for the data is `New.Parameters.exists_isSparse_of_ranks`; Theorem 3 is `New.exists_prime_modEq_one_log_mem`; Lemma 4 is `New.Parameters.exists_prime_pair_norm` with `New.exists_ne_isPrincipal_mul`; Lemma 5 is `New.Parameters.logLevelMin_mem_Icc`, `New.Parameters.exists_prime_log_mem_Icc_mul_star_eq` and `New.Parameters.exists_mul_star_eq_prime`; the theorem is `New.eventually_exists_data`, through `New.Parameters.exists_eventually_isLargeScale` (the conditions on the scale \(W\), `New.Parameters.IsLargeScale`), `New.Parameters.IsLargeScale.exists_isAdmissibleData` (`New.Parameters.IsAdmissibleData`), `New.Parameters.IsAdmissibleData.exists_hasFields` and `New.eventually_exists_data_of_isAdmissibleData`; the corollary is `New.eventually_exists_data_scales` (`New/Reduction/OneSidedBound.lean`). The statements and constants were compared with these declarations.
- The small parameter is written \(\eta\), as on [[one-sided-bound]]; the code calls it `ε`.
- Two differences from the code. The code proves Theorem 3 not through the Siegel–Walfisz theorem but directly, by Newman's contour method: the quadratic characters modulo \(M_0^k\) all come from the fixed modulus \(M_0^2\), so the zero-free region gives a uniform disc about \(s=1\). In Lemma 5 the code obtains \(\mathrm{rd}_E\le q_1d\) from the fact that \(q_1d\) lies in the different of \(E\) (`New.rootDiscr_mem_Icc`).
- Liu, *The Rhythm of Primes*, §8: Lemma 8.5 and Proposition 8.6 (p. 30), Theorem 8.11, Lemma 8.12, Lemma 8.13 and Theorem 8.14 (p. 33); the proofs above follow it.
- Behrend's construction for several equations at once: Shapira, *Behrend-type constructions for sets of linear equations*, Acta Arith. 2006; compare Alon–Shapira 2006, Lemma 4.1. The original construction: Behrend 1946.
- The Siegel–Walfisz theorem: Montgomery–Vaughan 2007, Corollary 11.19; Davenport 2000. Splitting of primes in quadratic fields and finiteness of the class number: the textbooks listed at [[quadratic-fields]].
