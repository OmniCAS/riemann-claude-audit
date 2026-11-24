## Statement

Changing a lattice at finite places changes only its degree, not its metrics at the infinite places. This section writes out the corresponding formulas for slopes; in normalised slopes ([[normalised-slopes]]) each finite place \(w\) carries the weight
\[
\ell(w)=\frac{\log N(w)}{n_K},
\]
where \(N(w)\) is the size of the residue field of \(w\) and \(n_K=[K:\mathbb Q]\).

Proposition 1. Let \(K\) be a totally complex number field and \(L\subset V\) a finitely generated \(\mathcal O_K\)-submodule whose span has dimension \(r\), with fixed frames.

(a) If \(L'\subset L\) has the same rank as \(L\), then \(\widehat\deg L'=\widehat\deg L-\log[L:L']\), that is, \(\mu(L')=\mu(L)-\dfrac{2\log[L:L']}{n_Kr}\).

(b) For a non-zero fractional ideal \(\mathfrak a=\prod_w\mathfrak p_w^{\sigma(w)}\),
\[
\mu(\mathfrak a^{-1}L)=\mu(L)+\sum_w2\ell(w)\,\sigma(w),
\]
and \(\mu_{\max}\), \(\mu_{\min}\) shift in the same way.

(c) Let \(N,M\) have the same rank with \(N\subset\mathfrak bM\), \(\mathfrak b=\prod_w\mathfrak p_w^{\tau(w)}\). Then
\[
\mu(\mathfrak a^{-1}N)=\mu(M)+\sum_w2\ell(w)\bigl(\sigma(w)-\tau(w)\bigr)-\frac{2\log[\mathfrak bM:N]}{n_Kr}.
\]

(d) For a rational prime \(p\), \(\sum_{w\mid p}2\ell(w)e_w=2\log p\), where \(e_w\) is the ramification index. So divisibility of \(w\)-adic exponent \(e_wy\) at \(w\mid p\) (exponent \(y\) when counted \(p\)-adically) contributes \(2\ell(w)e_wy\) to the slope.

Corollary 2 (divisibility raises the slope). Let \(T\colon L\to M\) be a \(K\)-linear map of lattices with frames, injective on \(L\), with \(T(L)\subset\mathfrak aM\) for an integral ideal \(\mathfrak a=\prod_w\mathfrak p_w^{\sigma(w)}\). Then
\[
\mu_{\max}(L)+\sum_w2\ell(w)\,\sigma(w)\le\mu_{\max}(M)+h(T).
\]

## Proof

(a) \(\rho(L')\subset\rho(L)\) are \(\mathbb Z\)-lattices of the same rank and index \([L:L']\), so their covolumes differ by this factor; the \(\mathbb Z\)-rank of \(\rho(L)\) is \(n_Kr\), and the normalisation multiplies by 2.

(b) First let \(\mathfrak a\) be integral. Locally \(L\) is free, so \(L/\mathfrak aL\cong(\mathcal O_K/\mathfrak a)^r\), \([L:\mathfrak aL]=N\mathfrak a^r\), and by (a) \(\mu(\mathfrak aL)=\mu(L)-2\log N\mathfrak a/n_K\). A general fractional ideal is a quotient of two integral ones. Multiplication by \(\mathfrak a^{-1}\) shifts the slope of every submodule of \(L\) by the same amount, so \(\mu_{\max}\) and \(\mu_{\min}\) shift with it. Finally \(\log N\mathfrak a=\sum_w\sigma(w)\log N(w)\).

(c) \(\mathfrak a^{-1}N\subset\mathfrak a^{-1}\mathfrak bM\) with index \([\mathfrak bM:N]\). By (a) and (b), \(\mu(\mathfrak a^{-1}N)=\mu(\mathfrak a^{-1}\mathfrak bM)-\frac{2\log[\mathfrak bM:N]}{n_Kr}\) and \(\mu(\mathfrak a^{-1}\mathfrak bM)=\mu(M)+\sum_w2\ell(w)(\sigma(w)-\tau(w))\).

(d) \(N(w)=p^{f_w}\) and \(\sum_{w\mid p}e_wf_w=n_K\).

Corollary 2: \(T(L)\subset\mathfrak aM\) is equivalent to \(T(\mathfrak a^{-1}L)\subset M\), and \(\mathfrak a^{-1}L\) has the same metrics as \(L\) at the infinite places, so the height of \(T\) is unchanged. Apply (c) of [[bost-type-slope-inequality]] to \(\mathfrak a^{-1}L\to M\), then (b).

## Examples

\(K=\mathbb Q(i)\), \(n_K=2\), \(L=\mathbb Z[i]\), \(\mu(L)=0\).

\(w=(1+i)\), \(N(w)=2\), \(\ell(w)=\tfrac12\log2\). \((1+i)^{-1}\mathbb Z[i]\) contains \(\mathbb Z[i]\) with index 2, its covolume is \(\tfrac12\), \(\operatorname{slope}_\rho=\tfrac12\log2\) and \(\mu=2\cdot\tfrac12\log2-\log2+\tfrac12\log4=\log2\), in agreement with \(2\ell(w)\cdot1=\log2\) from (b).

The three cases of (d): \(p=2\) ramifies, \(e_w=2\), \(2\ell(w)e_w=2\log2\); \(p=3\) is inert, \(N(w)=9\), \(2\ell(w)=\log9=2\log3\); \(p=5\) splits as \((2+i)(2-i)\), and the two places contribute \(2\cdot\tfrac12\log5\) each, \(2\log5\) in all.

(c) and Corollary 2: \(N=(1+2i)\mathbb Z[i]\subset M=\mathbb Z[i]\), \(\tau=0\), \([M:N]=5\), \(\mu(N)=-\log5\); with \(\mathfrak a=(1+2i)\), \(\sigma=1\), \(\ell=\tfrac12\log5\), we get \(\mu(\mathfrak a^{-1}N)=0+\log5-\log5=0\), and indeed \(\mathfrak a^{-1}N=\mathbb Z[i]\). Multiplication by \(1+2i\) maps \(\mathbb Z[i]\) into \(\mathfrak a\mathbb Z[i]\), and Corollary 2 reads \(0+\log5\le0+h(T)=\log5\): equality, the archimedean size used up exactly by the divisibility at one prime ideal.

## Role in this problem

This is the source of the local terms of the accounting. [The accounting of the chain](#/book/part-chain) converts an exponent \(y\) at a finite place \(w\) into the contribution \(\sigma(w,y)=2\ell_we_wy\) to a slope; by (d) the places above \(p\) together give exactly \(2y\log p\), matching the factor \(2\log p\) of each inert prime in the inert-prime identity ([[inert-prime-identity]]). The route defines the source lattice of a word \(u\) by enlarging a sublattice \(\Lambda_u\) of the base lattice at the places with a gain, \(N_u=\prod_w\mathfrak p_w^{-\lfloor e_ws_u(w)\rfloor}\Lambda_u\), so the gain enters the slope of \(N_u\) directly by (c); this is Lemma 2 of [[divisibility-link-condition]] and inequality (A2) ([[seven-inequalities]]). Corollary 2 is "divisibility at most size" ([[divisibility-versus-size]]) in the units of the route.

## Sources

- Neukirch 1999 (norms of ideals and \(\sum e_wf_w=n_K\)); bost-1996 (the contribution of finite places to Arakelov degrees and heights).
- paper-adriazola-route §4.3 (\(\sigma(w,y)=2\ell_we_wy\)) and §4.5 ((4.14), (4.15)).
- alpoge-lean-archive: `src/Formalism/LocalRingCardinality/DataArith.lean` (`lw`, `eWL`, `sizeOfVal`, `FactUnitNormalisation`); `src/Formalism/LocalToGlobal/GlobalTheory/GL4/MuMaxLeMon.lean` (`muMax_le_mon`: when the image lies in an ideal \(I\), the upper bound for \(\mu_{\max}\) contains \(-2\log NI/n_K\)).
