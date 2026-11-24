## Definition

Let \(\overline E\), \(\overline F\) be Hermitian vector bundles over a number field \(K\) ([[hermitian-vector-bundles]]) and \(\varphi\colon E_K\to F_K\) a non-zero \(K\)-linear map. At each finite place \(\mathfrak p\), the lattice \(E\) defines a norm on \(E\otimes K_{\mathfrak p}\),
\[
\|x\|_{E,\mathfrak p}=\inf\{|a|_{\mathfrak p}:\ a\in K_{\mathfrak p}^\times,\ x\in a\,(E\otimes\mathcal O_{\mathfrak p})\},
\]
where \(|a|_{\mathfrak p}=N(\mathfrak p)^{-v_{\mathfrak p}(a)}\) ([[ring-of-integers]]); its unit ball is \(E\otimes\mathcal O_{\mathfrak p}\). Let \(\|\varphi\|_{\mathfrak p}\) be the corresponding operator norm; then \(\|\varphi\|_{\mathfrak p}\le1\) exactly when \(\varphi\) maps \(E\otimes\mathcal O_{\mathfrak p}\) into \(F\otimes\mathcal O_{\mathfrak p}\), and \(\|\varphi\|_{\mathfrak p}=1\) for all but finitely many \(\mathfrak p\). At each embedding \(\sigma\), \(\|\varphi\|_\sigma\) is the operator norm of \(\varphi_\sigma\colon E_\sigma\to F_\sigma\) for the Hermitian norms. The **height** of \(\varphi\) is
\[
h(\varphi)=\frac1{n_K}\Bigl(\sum_{\mathfrak p}\log\|\varphi\|_{\mathfrak p}+\sum_{\sigma\colon K\to\mathbb C}\log\|\varphi\|_\sigma\Bigr),
\]
and its archimedean part is \(h_\infty(\varphi)=\frac1{n_K}\sum_\sigma\log\|\varphi\|_\sigma\).

Proposition. (a) For \(a\in K^\times\), \(h(a\varphi)=h(\varphi)\).

(b) \(h(\psi\circ\varphi)\le h(\psi)+h(\varphi)\).

(c) If \(\varphi(E)\subset\mathfrak aF\) for an integral ideal \(\mathfrak a\), then \(h(\varphi)\le h_\infty(\varphi)-\log N(\mathfrak a)/n_K\). In particular \(h(\varphi)\le h_\infty(\varphi)\) when \(\varphi(E)\subset F\), and \(h(\varphi)\le h_\infty(\varphi)-e\log p\) when \(\varphi(E)\subset p^eF\).

(d) \(h(\varphi)\) is invariant under base change.

Together with [[bost-slope-inequality|Bost's slope inequality]] \(\widehat\mu_{\max}(\overline E)\le\widehat\mu_{\max}(\overline F)+h(\varphi)\) for injective \(\varphi\), (c) gives the comparison of divisibility with size: if \(\varphi\) is injective and \(\varphi(E)\subset p^eF\), then
\[
e\log p\le h_\infty(\varphi)+\widehat\mu_{\max}(\overline F)-\widehat\mu_{\max}(\overline E).
\]

## Proof

(a): At each place \(\|a\varphi\|_v=|a|_v\|\varphi\|_v\), so it suffices to have the product formula \(\sum_{\mathfrak p}\log|a|_{\mathfrak p}+\sum_\sigma\log|\sigma(a)|=0\). For \(a\in\mathcal O_K\) the first sum is \(-\sum_{\mathfrak p}v_{\mathfrak p}(a)\log N(\mathfrak p)=-\log N(a\mathcal O_K)=-\log|N_{K/\mathbb Q}(a)|\) and the second is \(\log\prod_\sigma|\sigma(a)|=\log|N_{K/\mathbb Q}(a)|\); a general \(a\) is a quotient of two integers.

(b): Operator norms are submultiplicative at each place.

(c): If \(x\in E\otimes\mathcal O_{\mathfrak p}\), then \(\varphi(x)\in\mathfrak a(F\otimes\mathcal O_{\mathfrak p})\), so \(\|\varphi(x)\|_{F,\mathfrak p}\le N(\mathfrak p)^{-v_{\mathfrak p}(\mathfrak a)}\), that is \(\sum_{\mathfrak p}\log\|\varphi\|_{\mathfrak p}\le-\log N(\mathfrak a)\). For \(\mathfrak a=p^e\mathcal O_K\), \(N(\mathfrak a)=p^{en_K}\).

(d): After an extension each place splits into places whose local degrees add up to the degree of the extension, which cancels against the normalisation by the degree. ∎

## Examples

\(K=\mathbb Q\), \(E=F=\mathbb Z^2\) with the standard norm, \(\varphi=\operatorname{diag}(2,6)\). Then \(\|\varphi\|_2=\max(|2|_2,|6|_2)=\tfrac12\), \(\|\varphi\|_3=\max(|2|_3,|6|_3)=1\), the other finite places give \(1\), and \(\|\varphi\|_\infty=6\). So \(h(\varphi)=\log6-\log2=\log3\). This agrees with \(\varphi=2\cdot\operatorname{diag}(1,3)\) and \(h(\operatorname{diag}(1,3))=\log3\): the scalar factor \(2\) does not change the height. Here \(h_\infty(\varphi)=\log6\) and \(\varphi(E)\subset2F\), so (c) gives \(h\le\log6-\log2\), with equality.

\(K=\mathbb Q(i)\) and \(\varphi\) multiplication by \(2+i\) on \(\overline{\mathcal O}_K\). Among the finite places only \(\mathfrak p=(2+i)\) has \(\|\varphi\|_{\mathfrak p}=\tfrac15\); at both embeddings \(\|\varphi\|_\sigma=\sqrt5\). So \(h(\varphi)=\tfrac12(-\log5+2\log\sqrt5)=0\) and \(h_\infty(\varphi)=\tfrac12\log5\). Since \(\varphi(\mathcal O_K)\subset(2+i)\mathcal O_K\), (c) gives \(h\le\tfrac12\log5-\tfrac12\log5=0\), again with equality: the divisibility exactly cancels the archimedean size.

## Role in this problem

The height used by the route has only archimedean places. Over a totally complex field it is defined as \(\frac1{|P|}\sum_{v\in P}\log\|\varphi\|_v^2\), with \(P\) the set of complex places; since each complex place corresponds to two embeddings and \(n_K=2|P|\), this is exactly \(2h_\infty(\varphi)\), matching the normalisation in which the route's slopes are twice Bost's ([[normalised-slopes]]). The route applies slope inequalities to maps sending a lattice \(A\) into a lattice \(B\); then the finite places contribute at most \(0\) and can be dropped, by (c). The divisibility at finite places is not put into the height but into the source lattice: \(\Lambda_u\) is enlarged to \(N_u\), and what grows is the slope ([[arakelov-degree]], [[seven-inequalities]]). The resulting inequality, averaged over the places, is [[bost-type-slope-inequality]], and its form for many maps is the frame theorem ([[frame-theorem]]). The height of the period maps grows only additively along the chain of lifts, which is the main estimate of the archimedean side ([[period-map-height]]).

## Sources

- Bost 1996; Bost 2001; Chambert-Loir 2002 (heights of linear maps and the slope method); Gaudron 2008.
- paper-adriazola-route §3.2 (the slope inequality over the integers), §4.3 (the heights of the period pairings).
- alpoge-lean-archive: `src/Formalism/HarderNarasimhan/StatementPl.lean` (`opNormAt`, `htMap`, `HtImage`, `SlopeIneqMean`).
