The previous pages leave three things open. The accounting bounds a difference \(G-G_\chi\) over one quadratic field, which must be turned into a positive combination for an arbitrary primitive \(\psi\); the divisibility fails at the places where the local type of the forms is twisted; and the slopes in (A3) and (A4) must be controlled at the archimedean places. Each is handled by an input whose only job is to keep one loss below \(x^{1/2+O(\varepsilon)}\). This page says what each input controls, how large it may be and where it stands, without reproducing the proofs.

## Host fields: from a difference to a positive combination

Let \(\psi\) be primitive of conductor \(M\) and order \(o\). The construction works over an abelian CM host field \(E\subset\mathbb Q(\zeta_N)\), \(N=\operatorname{lcm}(2^{e+2},M)\,q\,d\), with \(\operatorname{Gal}(E/\mathbb Q)=(\mathbb Z/2)^2\times H\), \([E:\mathbb Q]=4n\) and \(n\approx x^{2+8\varepsilon}\), containing \(\sqrt{-q}\) and \(\sqrt{-d}\). The image \(A_0\) of \(\ker\psi\) in \(H\) is a subgroup of index \(o\), and the characters of \(H\) trivial on \(A_0\) are exactly the powers of \(\psi\) {{status:reconstruction}}.

The inert-prime identity generalises to an exact identity over \(\mathfrak G=\operatorname{Gal}(E/\mathbb Q)=(\mathbb Z/2)^2\times H\). Write \(g=(e_1,e_2,h)\), let \(\Phi=\{e_1=0\}\) (the CM type, \(f=|\Phi|=2|H|\)), and for \(t\in H\) let \(p_t(e_1,e_2,h)=(e_1+1,e_2+1,h+t)\), a bijection from \(\mathfrak G\setminus\Phi\) onto \(\Phi\). For each prime \(p\) let \(\sigma_p\) be its Frobenius and \(I_p\) its inertia group, and for a character \(\xi\) put \(\xi(p^i)=|I_p|^{-1}\sum_{h\in I_p}\xi(i\sigma_p+h)\). For \(\xi\neq1\) let \(G_\xi(y)=\sum_{n\le y}\Lambda(n)\xi(n)(y/n-1)+\ell_\xi\,y\) with constants \(\ell_\xi\) (on the route \(\ell_\xi=\frac{L'}{L}(1,\xi)\)), and let \(G_1=G\). Write \(\chi_C(g)=(-1)^{e_1}\).

Theorem (excess identity). Suppose \(I_p=0\) outside a finite set \(S\cup\{d\}\), with \(I_p\subseteq\Phi\) and \(\sigma_p\in\Phi\) for \(p\in S\), and \(I_d=\{0,(1,0,0)\}\). For \(a>0\), \(t\in H\) and \(w\colon\Phi\to(0,\infty)\),
\[
\begin{aligned}
&2\sum_{\substack{p\notin S\cup\{d\}\\ \sigma_p\notin\Phi}}\log p\sum_{i\ \text{odd}}\Bigl(\frac a{p^i}-w\bigl(p_t(i\sigma_p)\bigr)\Bigr)_++\log d\sum_{i\ge1}\Bigl(\frac a{d^i}-w(p_tg_i)\Bigr)_+\\
&\qquad=a\Bigl(\log a-1-\gamma+\ell_{\chi_C}-\frac1f\sum_{\rho\in\Phi}\log w(\rho)\Bigr)+\frac1f\sum_{g\notin\Phi}\sum_\xi\overline{\xi(g)}\,w(p_tg)\,G_\xi\Bigl(\frac a{w(p_tg)}\Bigr),
\end{aligned}
\]
where \(g_i\) is the element of \(i\sigma_d+I_d\) outside \(\Phi\) and \(\xi\) runs over all characters of \(\mathfrak G\). The last term is the excess \(\mathrm{De}(a,t,w)\) {{status:reconstruction}}.

Proof: for \(g\notin\Phi\) put \(w_g=w(p_tg)\) and \(c_g(n)=|\mathfrak G|^{-1}\sum_\xi\overline{\xi(g)}\xi(n)\). By orthogonality \(c_g(p^i)=|I_p|^{-1}\) if \(g\in i\sigma_p+I_p\) and \(0\) otherwise. For \(p\in S\) the coset lies in \(\Phi\). For the other unramified \(p\) it is the point \(i\sigma_p\), which lies outside \(\Phi\) exactly when \(\sigma_p\notin\Phi\) and \(i\) is odd, since \(\Phi\) has index two. For \(p=d\) exactly one of its two elements, \(g_i\), lies outside \(\Phi\), with weight \(\tfrac12\). So the left side is \(2\sum_{g\notin\Phi}\sum_n\Lambda(n)c_g(n)(a/n-w_g)_+\). Expanding \(c_g\) and using the definitions of \(G_\xi\) and \(G\), the term of \(g\) is \(\frac1f\sum_\xi\overline{\xi(g)}w_gG_\xi(a/w_g)+\frac af\bigl(\log\frac a{w_g}-1-\gamma\bigr)-\frac af\sum_{\xi\neq1}\overline{\xi(g)}\ell_\xi\). Sum over \(g\notin\Phi\). Since \(p_t\) is a bijection onto \(\Phi\), the second terms give \(a(\log a-1-\gamma)-\frac af\sum_\rho\log w(\rho)\). The sum \(\sum_{g\notin\Phi}\overline{\xi(g)}\) vanishes unless \(\xi\) is trivial on \(\Phi\), and equals \(-f\) for \(\xi=\chi_C\), so the third terms give \(a\ell_{\chi_C}\).

For \(H\) trivial this is the inert-prime identity ([the new integer](#/expert-integer)). The left side is the sum over primes that the chain controls, the first term on the right is the main term of the accounting for one lift, and the excess carries every \(G_\xi\).

Two averages turn the excess into a positive combination. The mean over translations \(u_0\in A_0\) of the thick places kills every character that is not trivial on \(A_0\). The sum over a set \(T\) of tops then weights each remaining character \(\xi\) by \(\frac1{N_T}\sum_{t\in T}\xi(t)\). If \(T\) has the shares \(\frac4{3o+1}\) in \(A_0\) and \(\frac3{3o+1}\) in each other coset, a non-trivial character of \(H/A_0\) gets the weight
\[
\frac4{3o+1}+\frac3{3o+1}\sum_{\gamma\notin A_0}\xi(\gamma)=\frac4{3o+1}-\frac3{3o+1}=\frac1{3o+1},
\]
because the values of \(\xi\) on the \(o\) cosets sum to zero {{status:reconstruction}}.

So the averaged accounting bounds \(G_{\operatorname{cyc}\psi}(x)\), with the weights of [the inequality to prove](#/expert-criterion), plus the absolute values of a few auxiliary twists \(\xi\,(\cdot/q)^a(\cdot/d)^b\). The tops must also be spread along Frobenius orbits like a random set; this condition can be read in the code and is not yet proved in writing ([[good-host-conditions]]) {{status:statement}}. No reference has been found for the deduction as a whole, in which the one-sided inequality “divisibility at most size” is turned, through this identity and the two averages, into a one-sided bound for \(G_{\operatorname{cyc}\psi}\) (see the sources).

## The auxiliary pair of primes

The twists must be bounded by \(x^{1/2+\varepsilon}\) at the scale \(x\). For one character this is as strong as the generalised Riemann Hypothesis. But \(q\) and \(d\) can be chosen, with \(\log q\approx z=Y^{\varepsilon/5}\) and \(\log d\approx z\log^2Y\), enormously larger than the scales \(Y\le y\le Y^K\) at which the bounds are needed. A pair \((q,d)\) is good if three conditions hold.

- Congruences. \(q\equiv3\pmod8\); \(d\equiv7\pmod{16}\); and \(d\equiv-1\) modulo \(q\) and modulo every odd prime \(p\le z\). Since \(-d\equiv1\) modulo \(8\), modulo \(q\) and modulo each such \(p\), the primes \(2\), \(q\) and these small primes split in \(\mathbb Q(\sqrt{-d})\), so they carry no ramp; quadratic reciprocity then fixes the symbols \((s/d)\) for all \(s\) built from primes up to \(z\).
- Square-root bounds. For every auxiliary twist \(\chi\), \(|G^*_\chi(y)|\le y^{1/2+\tau}\) on \([Y,Y^K]\), together with \(|\frac{L'}{L}(1,\chi)|\ll\log Y\).
- Zero-free boxes. \(L(s,\chi)\neq0\) for \(\operatorname{Re}s>1-\tfrac1{400}\) up to height \(e^{z+z'}\), where \(z'\approx\log d\); these control the tails of the sums beyond \(y^{400}\).

Theorem (good pairs exist). For large \(Y\), all but a proportion at most \(Y^{-\tau}\) of the candidates \(q\) are good, and for each of them all but a proportion at most \(Y^{-\tau}\) of the candidates \(d\) {{status:reconstruction}}. The statement in the code asks only that at least half of the primes in the prescribed ranges and residue classes be good.

The square root comes from a mean square over the family of quadratic twists: an estimate of large-sieve type shows that for most moduli the sums up to \(y\) are about as small as random sums. It does not come from any hypothesis on zeros near the critical line. The inputs are the classical zero-free region, the Landau–Page theorem for the possible exceptional character, a crude zero-density estimate, and primes in progressions to large moduli (input (C7)). The first three are classical. (C7) is needed in a form whose error is relative to a main term containing the exceptional zero; that form has not been found in the literature, and it can be derived from Gallagher's prime number theorem, but the derivation has not been compared line by line with the literature. None of these inputs concerns zeros near the critical line, so the argument is not circular ([[load-bearing-a-twisted-bounds]]).

## Twisted places and the window bound for Tate–Shafarevich groups

At a place where the local type of the forms is twisted, the lattices lose integrality. The loss \(\eta_j(w)\) of the \(j\)-th lift is the length of a congruence module. In the code it is bounded by the weighted total length of Tate–Shafarevich groups of Tate twists over the host:
\[
\sum_w\ell_we_w\,\eta_j(w)\le d_{Z,0}(j)\Bigl(C\bigl(fmb\,L^2+N_c\log^2x\bigr)+V\Bigr),\qquad V=\sum_\ell\log\ell\sum_{1\le e<t}\operatorname{len}\text{Ш}^1_\ell(E,e),
\]
where \(\text{Ш}^1_\ell(E,e)\) is the kernel of localisation on \(H^1\bigl(G_{E,S_\ell},\mathbb Q_\ell/\mathbb Z_\ell(-e)\bigr)\) and \(t=\lfloor x^{401}\rfloor\) ([[loss-at-twisted-places]]) {{status:reconstruction}}.

Theorem (window bound). For every primitive \(\psi\) and \(0<\varepsilon<\tfrac1{52}\) there are \(J\) and \(X_0\) such that for \(X\ge X_0\) and every good pair at the scale \(X^{1/J}\) there is a window \([Y,Y^2]\subset[X^{1/J},X]\) on which, at every scale \(x\), the groups \(\text{Ш}^1_\ell(E,e)\) are finite and \(V\le\exp(\tfrac12x^\varepsilon)=\sqrt b\), where \(b=e^L\) and \(L=x^\varepsilon\) are the node and the scale parameter of [the accounting](#/expert-accounting) ([[sha-window-bound-v]]) {{status:statement}}.

This is the announcement's “weakening of Vandiver's conjecture”. It bounds a total length weighted by \(\log\ell\); it is not a vanishing statement, and in absolute terms the bound is large. It is strong in another way: \([E:\mathbb Q]\approx4x^{2+8\varepsilon}\) and the twists go up to \(x^{401}\). The mechanism has three parts.

- For odd \(\ell\), complex conjugation splits each group into a minus part, bounded through Bernoulli numbers in the manner of the main conjecture, and a plus part.
- The plus part is bounded through automorphic congruences. A Selmer class gives a residually reducible Galois representation, and its length is bounded by valuations of \(\operatorname{tr}\rho(\sigma)-t_\sigma\) over the automorphic points of a deformation ring; the sum of those valuations is the logarithm of one non-zero integer. Congruences between forms on \(\mathrm U(3)\) and a \(\mathrm{GSp}_4\) deformation problem supply the points. In the literature such congruences are used to construct Selmer classes; here they are used to bound them (see the sources).
- At \(\ell=2\) and a few small primes, an effective finiteness bound (K), outside the range of Soulé's bounds, and the Ferrero–Washington theorem show that the lengths are large only for twists close to finitely many \(\ell\)-adic centres. A window lemma then finds windows of scales that avoid them.

The window exponent \(\tfrac32\) of the window inequality comes from here, through a rescaling of \([Y,Y^2]\). The input is used at one place only, and it is the only input from Galois cohomology. Its status is mixed: no reference has been found for the bound, for its counts, for the bound (K) or for the loss bound; the generic part has a written reconstruction, while the layer of Wach modules (internal package PC-3) and the rank-four and patching leaves have not been read (what each text says is in the sources).

## Archimedean inputs

Two statements control the slopes.

- Covolumes. For the lattices \(M_j\) of forms on unitary Shimura varieties of signature \((k+j-1,m-j)\),
\[
-\mu(M_j)\le\sum_\rho(p_j-q_j)\,e_j(\rho)\log\Omega+C\,f\,m\,b\,x^\varepsilon\log\log x ;
\]
the target lattice satisfies \(\mu_{\max}(R)\le x^{C_H}b-\operatorname{mean}_v\log\kappa_v\). Both rest on an effective arithmetic Hilbert–Samuel inequality on good deep covers and a lower bound for mean volume slopes that is uniform in the level. The uniformity comes from an exact local identity at good primes that survives a prime cut-off tending to infinity. The lattice-theoretic part is reconstructed; the local Hodge–Tate package PC-1 and the tower package PC-2 have not been read ([[cusp-form-covolume-bound]]) {{status:reconstruction}}.
- Frame and near-orthogonality. The frame theorem (A3) is slope theory and linear algebra at one place, \(\operatorname{rank}Q\ge(\operatorname{tr}Q)^2/\operatorname{tr}(Q^2)\) plus a layer-cake integration {{status:reconstruction}}. Its hypothesis is a Hilbert–Schmidt near-orthogonality of the Gram operators of Poincaré series of different words, \(\|K_{uu'}\|_{\mathrm{HS}}^2\le(1+\eta_0)d_ud_{u'}/D_*\) with \(\eta_0\le\exp(-x^{\varepsilon/8})\). It is proved by unfolding over double cosets and a pre-trace formula, with the lattice counting in package PC-5, which has not been read ([[near-orthogonality-theorem-s]]) {{status:reconstruction}}.

## At a glance

| Input | Controls | Size needed | Status |
|---|---|---|---|
| host field and shares | the difference becomes \(G_{\operatorname{cyc}\psi}\) | weights exact | text reconstruction; the spreading condition on the tops not traced |
| auxiliary pair of primes | the twists \(\xi\,(\cdot/q)^a(\cdot/d)^b\) | \(y^{1/2+\tau}\) on \([Y,Y^K]\) | text reconstruction; input (C7) not compared line by line with the literature |
| window bound \(V\) | denominators at twisted places | \(V\le\sqrt b\) | not traced; partly unread |
| covolumes | slopes of \(M_j\) and of the target | \(x^{O(\varepsilon)}\) per lift | text reconstruction; PC-1, PC-2 unread |
| near-orthogonality | the frame theorem (A3) | \(\exp(-x^{\varepsilon/8})\) | text reconstruction; PC-5 unread |

## Where this is in the book

- Hosts and the excess: [the sum over inert primes](#/book/c-inert), [[host]], [[balance-identity]]; [the excess and the bound at a point](#/book/x-excess), [[core-inequality]], [[kept-and-bounded-characters]], [[kept-and-bounded-characters]], [[core-inequality]].
- The auxiliary pair of primes: [the auxiliary pair of primes](#/book/h-primes), [[host-conditions]], [[good-pair-of-primes]], [[existence-of-good-pairs]], [[load-bearing-a-twisted-bounds]]; background in [the large sieve and families of quadratic twists](#/book/h-bg-progressions).
- The supply of hosts and the window exponent: [host fields and the data at every scale of a window](#/book/h-hosts), [[supply-theorem]], [[supply-theorem]].
- The Galois side: [the window bound for Tate–Shafarevich groups](#/book/gal-sha), [[sha-window-bound-v]], [[minus-part-bound-m]], [[effective-finiteness-k]], [[window-lemma]]; [the plus parts and automorphic congruences](#/book/gal-plus), [[plus-part-bound-p]]; [the loss at the twisted places and Wach modules](#/book/gal-wach), [[loss-at-twisted-places]], [[loss-at-twisted-places]].
- The archimedean side: [covolumes of lattices of cusp forms](#/book/a-covolume), [[cusp-form-covolume-bound]]; [near-orthogonality and the frame theorem](#/book/a-frame), [[frame-theorem]], [[near-orthogonality-theorem-s]].
- The internal packages not yet read: [PC-1 to PC-7](#/book/ap-packages).
- For a general reader: [from the zeta function to the whole family of characters](#/ideas-family).

## Sources

- Classical inputs: Landau 1918 and Page 1935 (exceptional zeros); Gallagher 1970 (the large-sieve density estimate near \(\sigma=1\) and the prime number theorem from which (C7) is derived); Bellaïche–Chenevier 2009 (Selmer classes constructed from automorphic congruences, the use in the literature referred to in the text); Ferrero–Washington 1979; Soulé 1979 (finiteness bounds for \(K\)-groups and étale cohomology); the large sieve and zero-density estimates from the standard literature (Montgomery–Vaughan 2007, Iwaniec–Kowalski 2004).
- Announcement (alpoge-remark) timeline item 17 (the weakening of Vandiver's conjecture).
- Main-line paper (paper-adriazola-route) §7.3 (the excess identity), Lemma 9.6 (the shares give the weight \(\frac1{3o+1}\)), §8 (the two stages of the auxiliary primes), §8.1 (input (C7): the relative form not found in the literature, derived from Gallagher's theorem), §10 ((C7) as the weakest of the quoted inputs), §4.6 (the archimedean side, the covolume bound and the Galois inputs; the reconstruction of the generic part of the window bound), §11 (the internal packages PC-1 to PC-7).
- Code-map guide (paper-jaswal-zenodo) §3.8 (hosts on windows), Remark 3.7 (no known reference for the deduction as a whole, in which “divisibility at most size” over a family on a 2-power cyclotomic tower of CM fields is turned, by an identity and an averaging, into a one-sided bound for \(G_\psi\)), Table 1 (no reference for the window bound, its counts, the bound (K) or the loss bound).
- Zeta-case guide (paper-rubinstein-zeta) §§III.1–III.2 (the corresponding estimates in the case of \(\zeta\); the window bound quoted).
- Long exposition (paper-kramer-unpacking) (2.17) (the weights \(1\) and \(\frac1{3o+1}\), the shares \(\frac4{3o+1}\) and \(\frac3{3o+1}\)), Part III (auxiliary number fields and splitting conditions).
- Archive (alpoge-lean-archive): `BadOK`, `TopsChoice` (the spreading condition on the tops); `stage1`, `stage2` (good pairs); `LinkN` (the loss bound); `LinkDIV` (the one place where the window bound is used); `VolumeTheoremX` (covolumes); `LinkS` (near-orthogonality).
