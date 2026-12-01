## Statement

For every large integer \(x\) the proof of the one-sided bound fixes a family of objects, the admissible data: three scales, some ranks, a CM field with weights at its infinite places, and three primes. This page defines them and proves their sizes (Theorem 4).

### Parameters and the field

**Definition 1 (parameters).** The parameters are a positive multiple \(q_0\) of \(18480=2^4\cdot3\cdot5\cdot7\cdot11\) and a prime \(d\equiv q_0/2-1\pmod{q_0}\); the congruence says that \(q_0\mid2(d+1)\) and \(q_0\nmid d+1\). Put \(K=\mathbb Q(\sqrt{-d})\) and \(\chi_d=(\,\cdot\,/d)\). For an integer \(s\ge1\) let \(l_0=3^{\lfloor\log_3s\rfloor+4}\), the least power of \(3\) above \(27s\), and
\[
T=3\,l_0\,2^s,\qquad q_1=q_0T,\qquad q_2=(q_0d)^{s+6}.
\]
Let \(E=K(\zeta)\) with \(\zeta\) a primitive root of unity of order \(q_1\); \(\Phi\) is the set of infinite places of \(E\), and \(f=\#\Phi\). Identify \(\Phi\) with \((\mathbb Z/q_1)^\times\) as in Proposition 6; the **\(a\)-places** are the places of class \(1\) modulo \(q_0\), and their set is \(\Phi_a\). For an integer \(\nu\) prime to \(q_1\) and \(\tau\in\Phi\), \(\nu\tau\) is the product in this group of the class of \(\nu\) and \(\tau\).

Let \(C_0\) be the sum of: \(q_0\); \(2d+6\); \(|\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)|\), with \(\gamma\) Euler's constant; the sum of \(|\log|F_{q_0}'(w)||\) over the complex roots \(w\) of the cyclotomic polynomial \(F_{q_0}\) of order \(q_0\); and a bound for the conjugates of the integral vacuum ([[integral-vacuum]]). It depends on \(q_0\) and \(d\) only, and \(C_0\ge\max(64,q_0,d,\varphi(q_0))\).

A set \(S\subseteq\Phi\) is **sparse for the primes up to \(P\)** if there are no prime \(\ell\le P\), integers \(0<i<j<l_0\), signs \(\epsilon,\epsilon'\in\{\pm1\}\) and places \(\sigma,\tau,\rho\in S\) (not necessarily distinct) with
\[
\tau/\sigma\equiv\epsilon\,\ell^{i},\qquad \rho/\sigma\equiv\epsilon'\,\ell^{j}\pmod{q_1^{(\ell)}},
\]
where \(q_1^{(\ell)}\) is the part of \(q_1\) prime to \(\ell\).

### Admissible data

**Definition 2 (admissible data).** For parameters \(q_0,d\), **admissible data** consist of the following objects.

- (D1) Scales: integers \(x\le x_1\le b\) with
\[
10^{12}C_0\le\log\log b,\qquad(\log b)^{100}\le x,\qquad x^{10^6}\le x_1,\qquad x_1^{10^6}\le b,\qquad(\log x_1)^6\le\log b .
\]
- (D2) Ranks: a power \(m=2^{e+1}\) of \(2\) (\(e\ge0\)) with \(\sqrt x\le m\le2\sqrt x\); a power \(r=3^{e'+1}\) of \(3\) (\(e'\ge0\)) with \(x^5\le r\le3x^5\); the exponent \(s=22(e+1)\), so that \(2^s=m^{22}\), with \(s\le32\log x\).
- (D3) Places and weights: the field \(E\) for this \(s\); \(q_1x_1\mid b\); a set \(\Phi_b\subseteq\Phi\) of places of class \(-1\) modulo \(q_0\), the **\(b\)-places**, with \(T\le\#\Phi_b\cdot\log b\), sparse for the primes up to \(kt\) (\(k,t\) below). The **weight** of a place \(\tau\) is
\[
\kappa(\tau)=\begin{cases}b,&\tau\in\Phi_b,\\ a/x_1,&\text{otherwise},\end{cases}\qquad a=xb .
\]
- (D4) Primes: distinct primes \(p_0,p_1\equiv1\pmod{q_2^2}\) in \([b^{10},b^{11}]\) and \(\bar\pi_M\in\mathcal O_K\) with \(\pi_M\bar\pi_M=M:=p_0p_1\) (\(\pi_M\) the conjugate of \(\bar\pi_M\)); a prime \(N\equiv1\pmod{q_2^2}\), the **level**, and \(\pi_N\in\mathcal O_E\) with \(\pi_N\bar\pi_N=N\), such that
\[
\log N_-\le\log N\le\log N_-+\sqrt{\log b},\qquad N_-=\bar\kappa^{\,m}\Bigl(\frac{M\,\mathrm{rd}_E}{2\pi}\Bigr)^{m-1}b^{-15/2},
\]
where \(\bar\kappa\) is the geometric mean of \(\kappa\) over all \(f\) places and \(\mathrm{rd}_E=|\operatorname{disc}E|^{1/[E:\mathbb Q]}\) is the root discriminant of \(E\).

From the data one defines: the rank of the source \(k=r+1-m\); \(t=5r\); \(n_j=k+j(t+1)\); the **gap** \(\Delta=2r^8\); the weight of the \(j\)-th lift \(\kappa_j=\kappa+(j+\tfrac12)\Delta\);
\[
\Omega=\exp\Bigl(\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_d)\Bigr)\frac{2\pi}{\mathrm{rd}_E};
\]
and the **unit of error** \(fa\log^3b\).

**Definition 3 (twists).** A **twist** is an automorphic character \(\xi\) of \(\mathrm U(1)(\mathbb A_E)\) of weight \(0\), together with a finite set \(Q=Q(\xi)\) of finite places of \(E\) and multiplicative characters \(\psi_w\) of the residue fields \(k_w\) (\(w\in Q\)), such that \(\xi(u)=\prod_{w\in Q}\psi_w(u\bmod w)\) for \(u\) with integral finite part; the places of \(Q\) have norms prime to \(MN\); \(Q\) is disjoint from its conjugate; and \(\psi_w\ne1\) for every \(w\in Q\). If moreover \(\psi_w^{\,n}\ne1\) for all \(w\in Q\) and \(1\le n\le m\), then \(\xi\) is an **\(m\)-fold twist**; then \(\xi,\xi^2,\dots,\xi^m\) are twists. Put \(\mathrm{Nm}\,Q(\xi)=\prod_{w\in Q}\mathrm Nw\). The trivial twist is written \(1\).

### The theorem

**Theorem 4 (sizes).** For admissible data, the bounds in the third column of the table hold.

| quantity | definition | size | why it is so |
|---|---|---|---|
| \(C_0\) | sum of constants that depend on \(q_0,d\) | \(10^{12}C_0\le\log\log b\) | constants that depend on the parameters only are far below \(\log\log b\) and can be ignored in comparisons |
| \(x\) | length of the prime sum | \((\log b)^{100}\le x\) | the one-sided bound is proved at \(x\); \(\log b\le x^{1/100}\) makes the final factor \(\log^6b\) cost only a small power of \(x\) |
| \(x_1\) | second cut-off | \(x^{10^6}\le x_1\), \((\log x_1)^6\le\log b\) | the prime sums at the places outside \(\Phi_b\) are cut at \(x_1\); for the data of [[existence-of-data]], \(\log x_1\approx x^{\eta/6}\) and \(\log b\approx x^{\eta}\) with a small \(\eta>0\), and the prime number theorem makes \(R(x_1)\) negligible ([[one-sided-bound]]) |
| \(b\) | weight at the \(b\)-places, \(q_1x_1\mid b\) | \(x_1^{10^6}\le b\) | the weights are large against all other sizes, and the errors are counted in \(fa\log^3b\) |
| \(a\) | \(xb\) | \(\log a=\log x+\log b\) | the order of the derivative at the \(a\)-places; the cut-off at the \(b\)-places is \(a/\kappa=x\) |
| \(m\) | number of lifts, a positive power of \(2\) | \(\sqrt x\le m\le2\sqrt x\), \(m\ge10^4\) | the remainder enters the upper bound once per lift, a gain of \(1/m\); the upper limit: costs that grow like \(m^2\) must fit into shares fixed by the unit of error, for instance Theorem C needs \(3fmb\log^2b\lesssim fa\log^4b/m\), that is \(3m^2\lesssim x\log^2b\) (see “Why \(m\) is about \(\sqrt x\)”) |
| \(r\) | rank of the target, a positive power of \(3\) | \(x^5\le r\le3x^5\) | bounded above by \((4m+1)\Delta/2\le x^{42}\) and by the existence of a sparse set (\(2l_0(kt+1)<2^s\)) |
| \(k\) | \(r+1-m\), rank of the source | \(100m\le k\le r\le2k\) | |
| \(t\) | \(5r\) | | consecutive \(n_j\) differ by \(t+1\) |
| \(n_j\) | \(k+j(t+1)\) | \(x^{5.5}\le n_m\le e^{12}x^{5.5}\) | ranks of the spaces in the chain |
| \(s\) | \(2^s=m^{22}\) | \(s\le32\log x\), \(2^s\ge x^{11}\) | determines \(E\); \(2^s\) exceeds \(kt\approx5x^{10}\), which a sparse set needs |
| \(l_0\) | \(3^{\lfloor\log_3s\rfloor+4}\) | \(27s<l_0\le81s\) | range of the exponents in sparseness; \(4\) has order exactly \(l_0\) modulo \(3l_0\) |
| \(T\) | \(3l_02^s\) | \(x^{11}\le T\le x^{11}(\log b)^{1/5}\) | number of \(a\)-places |
| \(q_1\) | \(q_0T\), the order of \(\zeta\) | \(q_1\le x^{12}\) | |
| \(f\) | number of infinite places of \(E\), \(=T\varphi(q_0)\) | \(x^{11}\le m^{22}\le f\le q_1\) | |
| \(q_2\) | \((q_0d)^{s+6}\) | \(q_2\le x^{33q_0d}\) | the residue fields at the chosen places need characters of order \(q_2^2\) ([[chosen-places]]) |
| \(\Phi_a\) | places of class \(1\) modulo \(q_0\) | \(\#\Phi_a=T\) | the derivatives of order \(a\) are taken there; the remainder is the prime sums there less their expected value |
| \(\Phi_b\) | sparse set of places of class \(-1\) modulo \(q_0\) | \(\#\Phi_b\ge T/\log b\) | the cut-off \(x\) acts only on \(n\equiv1\pmod{q_0}\); \(\#\Phi_a/\#\Phi_b\le\log b\) costs one more \(\log b\) in the final bound; sparseness is used for the sharpness of the divisibility bound ([[bound-attained]]) and the local loss ([[local-loss]]) |
| \(\kappa\) | \(b\) on \(\Phi_b\), \(a/x_1\) elsewhere | \(a/x_1\le\kappa\le b\); \(x^{999}\le a/x_1\le b/x^{999}\); \(q_1\mid\kappa\) | \(q_1\mid\kappa\) makes characters of weight \(-\kappa_0\) exist ([[chosen-places]]) |
| \(\Delta\) | \(2r^8\) | \(x^{40}\le\Delta\le e^{27}x^{40}\); \((4m+1)\Delta/2\le x^{42}\) | the weights of consecutive lifts differ by \(\Delta\), which must dominate the ranks (\(k+t+1\le\Delta/2\)), while the \(\kappa_j\) with \(j\le2m\) stay within \(x^{42}\) above \(\kappa\) |
| \(\kappa_j\) | \(\kappa+(j+\tfrac12)\Delta\) | for \(j\le2m\): \(\kappa\le\kappa_j\le\kappa+x^{42}\), \(\log\kappa_j\le\log\kappa+1/x\) | weight of the character of the \(j\)-th lift |
| \(\mathrm{rd}_E\) | root discriminant | \(x^{10}\le\mathrm{rd}_E\le x^{12}\) | \(E\) lies between \(\mathbb Q(\zeta_{2^{s+4}})\) and \(\mathbb Q(\zeta_{q_1d})\) |
| \(\Omega\) | see above | \(x^{-13}\le\Omega\le1\) | period of CM elliptic curves (Chowla–Selberg); the constant \(c_1\) in \(\log(M/\Omega)\) cancels in \(s_\infty(a)-s_{\mathrm{main}}\) ([[archimedean-size]]) |
| \(p_0,p_1\), \(M\) | primes \(\equiv1\pmod{q_2^2}\), \(M=p_0p_1=\pi_M\bar\pi_M\) | \(b^{10}\le p_i\le b^{11}\); \(b^{20}\le M\le b^{22}\); \(20\log b\le\log(M/\Omega)\le23\log b\) | each order of derivative is charged \(\log(M/\Omega)\ge20\log b\), more than its divisibility \(\log b\), so every direction has positive cost ([[total-remainder]]) |
| \(N\) | prime \(\equiv1\pmod{q_2^2}\), \(N=\pi_N\bar\pi_N\) | \(m\log b\le\log N\le30m\log b\); \(N\ge b^{101}\) | the level compensates the excess of the \(m\) lifts: \(m(s_\infty(a)-s_{\mathrm{main}})-a\log N\le32a\log b\) ([[archimedean-size]]) |
| twist \(\xi\) | Definition 3 | norm of the modulus \(\mathrm{Nm}\,Q(\xi)\) | the \(j\)-th lift of the chain \(\Theta_\xi\) uses \(\xi^j\); \(\xi\) is allowed at \(\ell\nmid\mathrm{Nm}\,Q(\xi)\) ([[target-lattice]]) |
| unit of error | \(fa\log^3b\) | | the errors of the three theorems are counted in it ([[main-inequality]]) |
| \(h_E\) | class number of \(E\) | \(\log h_E\le x^{30}\) | |

Moreover \(m,k\) are even and \(r,t\) odd; \(f\) is even; \(q_1d\) divides \(p_0-1\), \(p_1-1\) and \(N-1\); and \(b^2<p_i<N\).

## Parameters and the field \(E\)

**Lemma 5.** (a) \(d\equiv7\pmod8\) and \(d>64\). (b) Every prime \(p\) dividing \(q_1\) divides \((d+1)/4\) and has \(\chi_d(p)=1\), that is, \(p\) splits in \(K\); hence every prime \(p\) with \(\chi_d(p)\ne1\) is at least \(13\). (c) \(q_1\) is prime to \(d\), and \(q_1d\mid q_2\).

*Proof.* (a) \(d+1\) is an odd multiple of \(q_0/2\), and \(8\mid q_0/2\), so \(8\mid d+1\); and \(2(d+1)\ge q_0\ge18480\). (b) The primes dividing \(T\) are \(2\) and \(3\), which divide \(q_0\); so the primes dividing \(q_1\) are those dividing \(q_0\), and they divide \(2(d+1)\). An odd such prime therefore divides \(d+1\), hence \((d+1)/4\); for \(p=2\), the \(2\)-adic valuation of \(d+1\) is that of \(q_0\) less one, at least \(3\), so \((d+1)/4\) is even. \(\chi_d(2)=1\) as \(d\equiv7\pmod8\). For an odd prime \(p\mid d+1\), quadratic reciprocity and \(d\equiv3\pmod4\) give \((p/d)=(-1/p)(d/p)=(-d/p)=(1/p)=1\) ([[quadratic-reciprocity]]). The primes below \(13\) divide \(18480\), hence \(q_1\), and split. (c) If \(d\mid q_1\), then \(\chi_d(d)=1\), but \(\chi_d(d)=0\). Further \(T=3^{c}2^s\) with \(c=\lfloor\log_3s\rfloor+5\le s+5\), so \(T\mid6^{s+5}\mid(q_0d)^{s+5}\) and \(q_1d=q_0dT\mid(q_0d)^{s+6}\). \(\blacksquare\)

**Proposition 6 (the field \(E\) and its infinite places).** (a) The cyclotomic polynomial of order \(q_1\) is irreducible over \(K\); thus \(\operatorname{Gal}(E/K)\cong(\mathbb Z/q_1)^\times\), \(a\mapsto(\zeta\mapsto\zeta^a)\). The field \(E\) embeds into \(\mathbb Q(\zeta_{q_1d})\), so it is abelian over \(\mathbb Q\), and it is a CM field. (b) Fix an embedding \(\iota_0\colon E\to\mathbb C\) over \(K\). The map sending \(g\) to the place of \(\iota_0\circ g\) is a bijection \(\operatorname{Gal}(E/K)\to\Phi\); this makes \(\Phi\) a group isomorphic to \((\mathbb Z/q_1)^\times\), and the embeddings \(\Phi_v=\iota_0\circ g_v\) form a CM type. (c) \(f=T\varphi(q_0)\), and exactly \(T\) places have class \(1\) modulo \(q_0\). (d) Every root of unity of \(E\) is a power of \(\zeta\).

*Proof.* (a) As \(q_1\) is prime to \(d\), the field \(\mathbb Q(\zeta_d,\zeta_{q_1})\) has degree \(\varphi(d)\varphi(q_1)\) over \(\mathbb Q\), so the cyclotomic polynomial of order \(q_1\) is irreducible over \(\mathbb Q(\zeta_d)\), which contains \(K\) by the Gauss sum \(\sqrt{-d}=\sum_{a\bmod d}\chi_d(a)\zeta_d^a\) (\(d\equiv3\pmod4\)); hence it is irreducible over \(K\). The powers \(\zeta_{q_1d}^{\,d}\) and \(\zeta_{q_1d}^{\,q_1}\) are primitive roots of unity of orders \(q_1\) and \(d\), which gives the embedding \(E\to\mathbb Q(\zeta_{q_1d})\). A subfield of an abelian field that contains the imaginary quadratic field \(K\) is a CM field. (b) Two embeddings over \(K\) that induce the same place are equal or complex conjugate; the latter would make the embedding of \(K\) real, which is impossible. So embeddings over \(K\) and places correspond one to one, and \(\operatorname{Gal}(E/K)\) acts simply transitively on the embeddings. (c) The number of places is \([E:K]=\varphi(q_1)\), and \(\varphi(q_1)=T\varphi(q_0)\) because every prime dividing \(T\) divides \(q_0\). The reduction \((\mathbb Z/q_1)^\times\to(\mathbb Z/q_0)^\times\) is onto, with kernel of order \(T\). (d) Through the embedding of (a), a root of unity \(y\in E\) has \(y^{q_1d}=1\). If \(y^{q_1}\ne1\), then \(y^{q_1}\) has order \(d\), and \(E\) would contain \(\mathbb Q(\zeta_d,\zeta_{q_1})\), of degree \(\varphi(d)\varphi(q_1)>2\varphi(q_1)=[E:\mathbb Q]\), since \(d>64\). \(\blacksquare\)

## Proof of Theorem 4

Write \(L=\log b\). By (D1): \(\log L\ge10^{12}C_0\ge6\cdot10^{13}\); \(\log x\ge100\log L\); \(10^6\log x\le\log x_1\le L^{1/6}\); and \(10^6\log x_1\le L\). In particular \(C_0\le\log L\le\tfrac1{100}\log x\) and \(\log x\le L^{1/6}\). Each inequality below becomes, after taking logarithms, a linear inequality between \(\log x\), \(\log x_1\), \(L\), \(\log L\) and \(C_0\), which follows from these; we give the decisive step.

*Exponents and scales.* \(s\le32\log x\) is required in (D2). From \(3^{\lfloor\log_3s\rfloor}\le s<3^{\lfloor\log_3s\rfloor+1}\) we get \(27s<l_0\le81s\). The inequalities between the scales are (D1).

*Ranks.* \(x\le m^2\le4x\) is immediate from (D2), and \(m\ge\sqrt x\ge L^{50}\ge10^4\). Since \(r\ge x^5\ge202\sqrt x\ge101m\), we have \(k=r+1-m\ge100m\); \(m\ge1\) gives \(k\le r\), and \(2m\le r+2\) gives \(r\le2k\). The rank \(n_m=k+m(t+1)\) is at least \(m\cdot5r\ge x^{5.5}\) and at most \(3x^5+2\sqrt x(15x^5+1)\le e^{12}x^{5.5}\). The numbers \(m=2^{e+1}\) and \(k=(r+1)-m\) are even, \(r\) and \(t=5r\) odd.

*The field.* By Proposition 6 (c), \(f=T\varphi(q_0)\) and \(\#\Phi_a=T\); \(f\) is even (\(s\ge1\)). Now \(T\ge2^s=m^{22}\ge x^{11}\), \(f\ge T\), and \(f=\varphi(q_1)\le q_1\). On the other hand \(3l_0\le243s\le7776\log x\le\log x_1\) and \(2^s=m^{22}\le2^{22}x^{11}\), so
\[
T\le2^{22}x^{11}\log x_1\le2^{22}x^{11}L^{1/6}\le x^{11}L^{1/5},
\]
and \(q_1=q_0T\le C_0x^{11}L^{1/5}\le x^{12}\). For \(q_2\): \(s+6\le33\log x\) and \(q_0d\le e^{q_0d}\), so \(q_2\le x^{33q_0d}\).

*Root discriminant.* Root discriminants do not decrease in extensions: for number fields \(F\subseteq F'\), \(\log\mathrm{rd}_{F'}=\log\mathrm{rd}_F+\frac1{[F':\mathbb Q]}\log N_{F'/\mathbb Q}(\mathfrak D_{F'/F})\ge\log\mathrm{rd}_F\), since the relative different is an integral ideal ([[discriminant-different]], (d)). As \(2^4\mid q_0\) and \(2^s\mid T\), \(E\) contains a primitive root of unity of order \(2^{s+4}\), hence the field \(\mathbb Q(\zeta_{2^{s+4}})\). For \(u\ge2\) the field \(\mathbb Q(\zeta_{2^u})\) has degree \(2^{u-1}\); among the characters modulo \(2^u\), one has conductor \(4\) and \(2^{j-2}\) have conductor \(2^j\) for \(3\le j\le u\), so by the conductor–discriminant formula ([[cyclotomic-fields]], Theorem 2) its discriminant has absolute value \(2^{(u-1)2^{u-1}}\), and its root discriminant is \(2^{u-1}\). Hence \(\mathrm{rd}_E\ge2^{s+3}\ge m^{22}\ge x^{11}\ge x^{10}\). On the other hand \(E\subseteq\mathbb Q(\zeta_{q_1d})\) (Proposition 6 (a)), and by the same formula the discriminant of \(\mathbb Q(\zeta_{q_1d})\) has absolute value a product of \(\varphi(q_1d)\) conductors, each dividing \(q_1d\); so \(\mathrm{rd}_E\le\mathrm{rd}_{\mathbb Q(\zeta_{q_1d})}\le q_1d\). Finally \(d\le C_0\), so \(q_1d\le C_0^2x^{11}L^{1/5}\le x^{12}\). With \(c=\gamma-\operatorname{Re}\tfrac{L'}{L}(1,\chi_d)\), \(|c|\le C_0\), we get \(\Omega=e^c\,2\pi/\mathrm{rd}_E\le e^{C_0+2}x^{-10}\le1\) and \(\Omega\ge e^{-C_0}x^{-12}\ge x^{-13}\).

*Class number.* Let \(n=[E:\mathbb Q]=2f\). Every ideal class of \(E\) contains an integral ideal \(\mathfrak a\) with \(N\mathfrak a\le(4/\pi)^{r_2}(n!/n^n)\sqrt{|\operatorname{disc}E|}\le2^n|\operatorname{disc}E|\) (Minkowski's bound, Corollary 3 of [[minkowski-convex-body]]). The integer \(j=N\mathfrak a\) lies in \(\mathfrak a\), and \(\mathfrak a\) is generated by \(j\) and one further element, which matters only modulo \(j\mathcal O_E\) (an ideal of a Dedekind domain is generated by any of its non-zero elements and one more element: a standard fact about Dedekind domains, cited as classical; see Sources). There are \(j^n\) residues modulo \(j\mathcal O_E\), so
\[
h_E\le\sum_{j\le2^n|\operatorname{disc}E|}j^n\le\bigl(2^n|\operatorname{disc}E|\bigr)^{n+1}.
\]
As \(|\operatorname{disc}E|=\mathrm{rd}_E^{\,2f}\) and \(f\le q_1\le x^{12}\), \(\log h_E\le(2f+1)\,2f(\log2+12\log x)\le78f^2\log x\le x^{30}\).

*Gap and weights.* \(r^8\in[x^{40},3^8x^{40}]\), so \(\Delta\in[x^{40},2\cdot3^8x^{40}]\subseteq[x^{40},e^{27}x^{40}]\); \((4m+1)\Delta/2=(4m+1)r^8\le(8\sqrt x+1)3^8x^{40}\le x^{42}\); and \(k+t+1\le6r+1\le r^8=\Delta/2\). The weights take only the values \(b\) and \(a/x_1\). From \(x\le x_1\), \(a/x_1\le a/x=b\). Further \(\log(a/x_1)=\log x+L-\log x_1\): by \(10^6\log x_1\le L\) it is at least \((1-10^{-6})L\ge999\log x\), and by \(1000\log x\le\log x_1\) it is at most \(L-999\log x\). As \(q_1x_1\mid b\), both \(b\) and \(a/x_1=x\cdot(b/x_1)\) are multiples of \(q_1\). For \(j\le2m\), \(\kappa_j-\kappa=(2j+1)\Delta/2\le(4m+1)\Delta/2\le x^{42}\); and \(\kappa\ge a/x_1\ge x^{43}\), so \(\kappa_j\le\kappa(1+x^{-1})\) and \(\log\kappa_j\le\log\kappa+1/x\).

*Primes and level.* \(b^{20}\le M\le b^{22}\) is immediate from (D4), and \(p_i\ge b^{10}>b^2\). As \(\Omega\le1\), \(M/\Omega\ge M\ge b^{20}\); as \(\Omega\ge x^{-13}\), \(M/\Omega\le b^{22}x^{13}\le b^{23}\). By Lemma 5 (c), \(q_1d\mid q_2\), so \(q_1d\) divides \(p_i-1\) and \(N-1\). For the level,
\[
\log N_-=m\log\bar\kappa+(m-1)\log\frac{M\,\mathrm{rd}_E}{2\pi}-\frac{15}2L .
\]
All weights lie in \([1,b]\), so \(0\le\log\bar\kappa\le L\); and \(b^{20}\le M\le b^{22}\), \(1\le\mathrm{rd}_E\le x^{12}\) and \(2\pi\le b\) give \(19L\le\log(M\mathrm{rd}_E/2\pi)\le23L\). Hence \(\log N_-\ge19(m-1)L-\tfrac{15}2L\ge mL\) for \(m\ge2\), and \(\log N_-\le mL+23(m-1)L\le24mL\). By (D4), \(\log N\) lies between \(\log N_-\) and \(\log N_-+\sqrt L\), and \(\sqrt L\le6mL\); so \(mL\le\log N\le30mL\) and \(N\ge b^m\ge b^{101}>p_i\). \(\blacksquare\)

Data exist only for enormous \(x\). The smallest parameters are \(q_0=18480\) and \(d=9239\): \(9239\) is prime and \(9240=q_0/2\). Then \(C_0\ge q_0+2d+6=36964\), so \(\log\log b\ge3.6\cdot10^{16}\) and \(x\ge(\log b)^{100}\ge\exp(3.6\cdot10^{18})\). The argument is purely asymptotic: it uses only the five inequalities of (D1).

## Why \(m\) is about \(\sqrt x\)

The exponent \(\tfrac12\) comes from the lower bound for \(m\): by [[one-sided-bound]], \(R_{q_0}(x)\le\varphi(q_0)\log^6b/m\) up to negligible terms. The admissible data fix \(m\) in \([\sqrt x,2\sqrt x]\), and the proof bounds the costs that depend on \(m\) by means of \(m^2\le4x\), absorbing them in errors of the form \(fa\log^kb\). This happens in the following places. Items 1 and 2 compare a cost per lift that grows linearly in \(m\) with a share per lift that decreases linearly in \(m\); item 3 compares a loss at the level \(N\) that grows like \(m^2\), since \(\log N\ge m\log b\), with a share that does not depend on \(m\). Multiplying out, each condition says that \(m^2\) is at most \(x\) times a power of \(\log b\) and \(\log x_1\). Write \(\beta=fa\log^3b/(mk)\).

1. The cost of one lift (Theorem C, [[cost-of-one-lift]]). Per dimension of the target, the ratio \(Z_j(1)/Z_j(\xi^j)\) of the determinants of the \(j\)-th auxiliary lift \(W_j\to V_j\) is allowed the height \(k(\beta\log b-h_{\mathrm{dir}})\); since \(k\beta\log b=fa\log^4b/m\), this divides the total share \(fa\log^4b\) of the chain equally among the \(m\) lifts. The comparison operator multiplies squared norms at every conjugate by at most \(\exp(3fmb\log^2b)^2\); the \(m\) in this bound comes from the denominators of the gluing maps it is built from, in which the exponent of the principal level \(M\) is at most \(3fm\bigl(b+a/x_1+(m+1)\Delta\bigr)+ft^2\Delta\). The proof needs
\[
3fmb\log^2b+r\beta+10mx_1+6k\beta\le k\beta\log b .
\]
Multiplying by \(m/(fb)\) and using \(r\le2k\), the two main terms give \(3m^2\log^2b\le x\log^3b\,(\log b-8)\), roughly \(3m^2\le x\log^2b\).
2. Denominators (Theorem C, [[fit-twists-exist]]). A regular family of twists needs the denominators of the projections at the primes \(\ell\) (per dimension and per unit of rank of the source) to sum to at most \(\beta\). Among them the local losses sum to at most \(4\cdot10^6e^{180}f(m/k)\,b\log b\); the factor \(m/k\) corresponds to the at most \(rm/k\) small jumps of the main summand at each place ([[local-loss]]). So the proof needs \(4\cdot10^6e^{180}f(m/k)\,b\log b\), plus negligible terms, to be at most \(\beta\): roughly \(4\cdot10^6e^{180}m^2\le x\log^2b\).
3. The loss at the level \(N\) (Theorem A, [[valuation-at-level]], [[local-divisibility]]). At \(N\) the integral source forms are restricted to a submodule of colength dividing \(N^{mfb\dim\mathcal S}\), on which the composite lift has valuation at least \(-2mfb\) at \(N\); the allowed loss is \(\mathrm{err}_N=2mfb\). The losses at all primes, \(\sum_p\mathrm{err}_p\log p\), add up to at most \(fa\log^3b\), and the proof gives \(N\) the share \(4fa\log^2b\log x_1\):
\[
2mfb\log N\le4fa\log^2b\,\log x_1 .
\]
Since the level compensates the excess of \(m\) lifts, \(\log N\ge m\log b\), so the left side is at least \(2m^2fb\log b\), and this requires \(m^2\le2x\log b\log x_1\).
4. The heights of the main pairs (Theorem C, [[twisted-value-heights]]) need \(fmb/k+3x^{34}\le\beta\), which also reads \(m^2\lesssim x\log^3b\). But there \(fmb/k\) is only a generous bound for a quantity of about \(12fb\log b/k\), so this is no real limit.
5. The condition on the gap, \((4m+1)\Delta/2\le x^{42}\) with \(\Delta\ge2x^{40}\), only gives \(m\lesssim x^2/4\).

For \(m\le2\sqrt x\) the first three hold with much room, since \(\log b\) and \(\log x_1\) are enormous; none is an equality. Suppose instead that \(m=x^{1/2+\theta}\) for a fixed \(\theta>0\), and that \(\log b\approx x^{\eta}\); by (D1), \(\log x_1\le(\log b)^{1/6}\approx x^{\eta/6}\), with equality up to constants for the data of [[existence-of-data]]. Then items 1 and 2 fail once \(\eta<\theta\), and item 3 fails once \(\eta<12\theta/7\), as it needs \(x^{1+2\theta}\lesssim x^{1+7\eta/6}\). So a larger \(m\) forces \(\log b\) to grow with it: at least in proportion to \(m/\sqrt x\) by items 1 and 2, and like \((m/\sqrt x)^{12/7}\) by item 3. The final bound \(\varphi(q_0)\log^6b/m\) is then at least about \(x^{-1/2-\theta+6\eta}\ge x^{-1/2+65\theta/7}\): the factor \(\log^6b\) takes back more than the factor \(1/m\) gains. The one-sided bound must be proved with the exponent \(-\tfrac12+\varepsilon\) for every \(\varepsilon>0\), so \(m\) cannot be a higher power of \(x\). Enlarging \(m\) by a power of \(\log b\) is possible, but changes only logarithmic factors.

A heuristic reading (not a statement of the proof): if these costs were kept instead of being bounded by means of \(m^2\le4x\), the main inequality would become \(m\,\mathrm{rem}\lesssim fa\log^5b+fm^2b\log^2b\), and then \(R_{q_0}(x)\lesssim\varphi(q_0)\bigl(\log^6b/m+m\log^3b/x\bigr)\); the right side is smallest for \(m\approx\sqrt x\) up to powers of \(\log b\), where it is about \(x^{-1/2}\) times a power of \(\log b\). The exponent \(\tfrac12\) is where the quadratic cost \(fm^2b\) of the \(m\) lifts meets the share \(fa=fxb\).

## Sources

- Lean, commit `72fead10`. Parameters and field: `New.Parameters`, `New.l₀`, `New.towerDeg`, `New.Parameters.q₁`, `New.Parameters.q₂`, `New.Parameters.constantBound`, `New.Data.le_constantBound`, `New.Parameters.IsSparse`; Lemma 5: `New.Parameters.instPrimeSevenModEight`, `New.Parameters.sixty_four_lt_d`, `New.Parameters.dvd_d_add_one_div_four_of_dvd_q₁`, `New.Parameters.chiK_eq_one_of_dvd`, `New.Parameters.thirteen_le_of_chiK_ne_one`, `New.Parameters.coprime_q₁_d`, `New.Parameters.q₁_mul_d_dvd_q₂`; Proposition 6: `New.Parameters.irreducible_cyclotomic`, `New.Parameters.toCycloField`, `New.Parameters.galOfPlace`, `New.Parameters.placeMulEquiv`, `New.Parameters.numInfPlaces_E`, `New.Parameters.card_placeClass_eq_one_eq_towerDeg`, `New.Parameters.exists_zeta_pow_eq`, `New.Data.card_aPlaces`, `New.Data.f_eq_card_aPlaces_mul` (in `New/Reduction/Data/FieldsAndPlaces.lean` and `New/Reduction/PrimeSums.lean`). Definition 2: `New.Data`, `New.Parameters.logLevelMin`; Definition 3: `New.Data.TameChar`, `New.Data.Twist`, `New.Data.MFoldTwist` (`New/Reduction/Data/AdmissibleData.lean`, `New/Reduction/Data/LevelAndTwists.lean`). Theorem 4: `New.Data.scale_inequalities`, `New.Data.x_pow_le_x₁`, `New.Data.x₁_pow_le_b`, `New.Data.logX₁_pow_le_logB`, `New.Data.logB_pow_le_x`, `New.Data.m_sq_mem_Icc`, `New.Data.ten_thousand_le_m`, `New.Data.hundred_mul_m_le_k`, `New.Data.k_le_r`, `New.Data.r_le_two_mul_k`, `New.Data.m_pow_eq_two_pow_towerExp`, `New.Data.f_mem_Icc`, `New.Data.f_even`, `New.Data.q₁_le`, `New.Data.q₂_le`, `New.Data.log_classNumber_le`, `New.Data.rootDisc_mem_Icc`, `New.Data.hasLogBound_deltaE`, `New.Data.bigOmega_le_one`, `New.Data.log_M_div_bigOmega_mem_Icc`, `New.Data.abs_log_M_mul_rootDisc_le`, `New.Data.M_mem_Icc`, `New.Data.levelPrime_mem_Ioo`, `New.Data.levelPrime_modEq_one`, `New.Data.N_modEq_one`, `New.Data.a_div_x₁_mem_Icc`, `New.Data.weight_mem_Icc`, `New.Data.weight_add_x_pow_le_two_mul_b`, `New.Data.q₁_dvd_weight`, `New.Data.shiftedWeight_mem_Icc`, `New.Data.log_liftWeight_le`, `New.Data.k_add_t_add_one_le_halfGap`, `New.Data.logLevelTarget_mem_Icc`, `New.Data.log_N_mem_Icc`, and the instances of `New.Data.HasLogBound` (for \(T\), \(f\), \(n_m\), \(\Delta\), \(\Omega\)) (`New/Reduction/Data/Sizes.lean`, `New/Reduction/Data/Magnitudes.lean`, `New/Reduction/Data/LevelAndTwists.lean`, `New/Derivatives/Field/ChosenPlaces.lean`). The statements and constants above were compared with these declarations. The code proves the bounds for \(\mathrm{rd}_E\) differently: through the generator \(\delta_E\) of the different, with \(x^{10}\le|\delta_E|_v\le x^{12}\) at every infinite place (`New.Data.hasLogBound_deltaE`, `New.Parameters.abs_log_deltaE_sub_log_rootDiscr_le`), and, in the estimate for \(N_-\), through \(\mathrm{rd}_E\le q_1d\le b\), from \(q_1d\) lying in the different (`New.rootDiscr_mem_Icc`); the proof above compares \(E\) with two cyclotomic fields. The class number bound is `New.classNumber_le` (`Lib/General/NumberTheory/SUnitsAndClassNumber.lean`), from Mathlib's form of Minkowski's bound and `IsDedekindDomain.exists_sup_span_eq` (the step with two generators). That an ideal is generated by any of its non-zero elements and one more is a standard fact about Dedekind domains: see D. A. Marcus, *Number Fields*, Chapter 3, exercises; in Mathlib it is the declaration just named. The small parameter is written \(\eta\), as on [[one-sided-bound]]; the code calls it `ε`.
- Letters and Lean names (the code writes \(\chi_d\) as `chiK`):

  | letter | Lean |
  |---|---|
  | \(q_0,d,C_0\) | `P.q₀`, `P.d`, `P.constantBound` |
  | \(x,x_1,b\) | `D.natX`, `D.natX₁`, `D.natB`; logarithms `D.logX`, `D.logX₁`, `D.logB` |
  | \(a,m,r,k,t,n_j\) | `D.a`, `D.m`, `D.r`, `D.k`, `D.t`, `D.n j` |
  | \(s,l_0,T\) | `D.towerExp`, `New.l₀ s`, `New.towerDeg s` |
  | \(q_1,q_2,f\) | `D.q₁`, `P.q₂ s`, `D.f` |
  | \(\Phi,\Phi_a,\Phi_b\) | `D.Φ`, `D.aPlaces`, `D.bPlaces` |
  | \(\kappa\), \(a/x_1\) | `D.weight`, `D.offWeight` |
  | \(\Delta,\Delta/2,\kappa_j\) | `D.gap`, `D.halfGap`, `D.liftWeight j` |
  | \(\mathrm{rd}_E,\Omega\) | `D.rootDisc`, `P.bigOmega s` |
  | \(p_0,p_1,M,\bar\pi_M\) | `D.levelPrime 0`, `D.levelPrime 1`, `D.M`, `D.piMBar` |
  | \(N,\log N_-,\pi_N\) | `D.N`, `D.logLevelTarget`, `D.piN` |
  | twist, \(m\)-fold twist | `D.Twist`, `D.MFoldTwist` |
  | unit of error | `D.errorUnit` |

- Why \(m\) is about \(\sqrt x\): item 1 is the inequality `h_bound` in the proof of `New.Data.heightLe_liftDeterminant_ratio`; the bound for the comparison operator is `New.Data.IsComparisonOperator.norm_map_det_liftCompression_le`, the exponent of the denominator is in `New.Rows.M_pow_denominatorExponent_sq_mul_le_exp` (`New/OneLift/LiftVolumeHeight.lean`, `New/OneLift/ComparisonOperator/GluingMaps.lean`), and the share per lift is `New.Data.exists_hasSmallRatios_heightLe_liftDeterminant_div`; item 2 is `New.Selmer.sum_clearingBound_add_padicValNat_le` with `New.Selmer.defectBound` (`New/Congruences/FitTwistsExist.lean`, `New/Congruences/LocalLoss/Basic.lean`); item 3 is the case \(p=N\) of `New.Data.sum_allowedLoss_mul_log_le`, with `New.Data.allowedLoss` and `New.Data.exists_colengthDvd_upIntegralForms_pow` (`New/UpperBound/Size/Estimates.lean`, `New/UpperBound/Divisibility/ColengthAtLevel.lean`); item 4 is `h_budget` in `New.Data.heightLe_inv_ratio`, the generous bound coming from `h_exponent` in `New.Data.exists_rpow_neg_localPrimeSumTotal_le_norm_coeff`; item 5 is `New.Data.shiftedWeight_mem_Icc`. The role of the level: `New.Data.mul_jetSize_sub_mainPrimeSum_sub_le`. We found these inequalities in the code at commit `72fead10`; the heuristic reading is our interpretation.
- Liu, *The Rhythm of Primes*, §8: Definition 8.1 (p. 28), Lemma 8.2 and Proposition 8.3 (p. 29), Definition 8.4 (p. 30), Definition 8.7 and Remark 8.8 (p. 31), Proposition 8.9 (p. 32), Remark 8.10 (p. 33); the definitions and proofs above follow it. The reason §2.7 gives for the upper limit of \(m\) is the gap \(\Delta\) against \(x^{42}\); the corresponding condition gives only \(m\lesssim x^2\) (item 5 above).
- Rubinstein, *An outline of the shortened proof*, Step 10 and the section on \(\sqrt x\): it lists three costs quadratic in \(m\), from the comparison operators, the denominators and the loss at the level \(N\); items 1–3 above are where they occur in the code.
