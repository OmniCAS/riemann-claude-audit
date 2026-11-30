## Content

An **absolute value** on a field \(K\) is a multiplicative function \(|\cdot|\colon K\to\mathbb R_{\ge0}\) with \(|x|=0\) exactly for \(x=0\) that satisfies the triangle inequality. Two absolute values are equivalent if one is a positive power of the other; an equivalence class of non-trivial absolute values (not identically \(1\) on \(K^\times\)) is a **place** of \(K\). Ostrowski's theorem says that the places of \(\mathbb Q\) are the usual absolute value \(|\cdot|_\infty\) and the \(p\)-adic absolute values \(|x|_p=p^{-v_p(x)}\). For a number field \(K\) ([[number-field]]) the **finite places** correspond to the non-zero prime ideals \(\mathfrak p\), and the **infinite places** to the real embeddings and the conjugate pairs of complex embeddings. We take the normalised representatives
\[
|x|_{\mathfrak p}=N(\mathfrak p)^{-v_{\mathfrak p}(x)},\qquad|x|_v=|\sigma(x)|\ (v\ \text{real}),\qquad|x|_v=|\sigma(x)|^2\ (v\ \text{complex}).
\]
At a complex place \(|\sigma(x)|^2\) does not satisfy the triangle inequality: it is not an absolute value but the square of one, normalised so that the product formula below holds. The **completion** \(K_v\) of \(K\) at \(v\) is \(\mathbb R\), \(\mathbb C\), or a finite extension of \(\mathbb Q_p\) ([[local-fields]]).

Proposition. (a) (Product formula) For \(x\in K^\times\), \(\prod_v|x|_v=1\), the product running over all places of \(K\), with only finitely many factors different from \(1\).

(b) \(K\otimes_{\mathbb Q}\mathbb Q_p\cong\prod_{\mathfrak p\mid p}K_{\mathfrak p}\) with \([K_{\mathfrak p}:\mathbb Q_p]=e_{\mathfrak p}f_{\mathfrak p}\); likewise \(K\otimes_{\mathbb Q}\mathbb R\cong\prod_{v\mid\infty}K_v\).

(c) (Weak approximation) For finitely many distinct places \(v_1,\dots,v_r\), \(K\) is dense in \(\prod_iK_{v_i}\).

Corollary. Let \(K\) be totally complex of degree \(n\), and let \(\beta\in\mathcal O_K\) be non-zero with \(\beta\in p^\nu\mathcal O_K\). Then
\[
\frac1n\sum_{\sigma\colon K\to\mathbb C}\log|\sigma(\beta)|^2\ \ge\ 2\nu\log p .
\]

## Proof

(a): The product over the infinite places is \(\prod_\sigma|\sigma(x)|=|N_{K/\mathbb Q}(x)|\), each complex place taking both conjugate embeddings through the normalisation. The product over the finite places is \(\prod_{\mathfrak p}N(\mathfrak p)^{-v_{\mathfrak p}(x)}=N(x\mathcal O_K)^{-1}=|N_{K/\mathbb Q}(x)|^{-1}\) ([[ring-of-integers]]). The two multiply to \(1\). (b) follows from the Chinese remainder theorem and \(\mathcal O_K\otimes\mathbb Z_p\cong\prod_{\mathfrak p\mid p}\mathcal O_{K_{\mathfrak p}}\); for (c) see the textbooks in the sources.

Corollary: \(\beta\) is integral, so every \(|\beta|_{\mathfrak p}\le1\); at the \(\mathfrak p\) above \(p\), \(v_{\mathfrak p}(\beta)\ge\nu\,e_{\mathfrak p}\), so \(-\log|\beta|_{\mathfrak p}\ge\nu\,e_{\mathfrak p}f_{\mathfrak p}\log p\), and summing over \(\mathfrak p\mid p\) gives \(\nu n\log p\). By (a), \(\sum_{v\mid\infty}\log|\beta|_v=-\sum_{\mathfrak p}\log|\beta|_{\mathfrak p}\ge\nu n\log p\). \(K\) has \(n/2\) complex places, \(\log|\beta|_v=\log|\sigma(\beta)|^2\), and each complex place corresponds to two embeddings; divide by \(n/2\). ∎

## Example

\(K=\mathbb Q(\sqrt{-23})\), \(\alpha=\tfrac{1+\sqrt{-23}}2\), \(N(\alpha)=\tfrac{1+23}4=6\). The element \(\alpha\) lies in \(\mathfrak p=(2,\alpha)\) and in a prime \(\mathfrak q\) above \(3\), whose norms multiply to \(6\), so \((\alpha)=\mathfrak p\mathfrak q\) ([[prime-splitting-ramification]]). Hence \(|\alpha|_\infty=|\alpha|^2=6\), \(|\alpha|_{\mathfrak p}=\tfrac12\), \(|\alpha|_{\mathfrak q}=\tfrac13\), all others are \(1\), and the product is \(1\). Locally, \(2\) splits and \(K\otimes\mathbb Q_2\cong\mathbb Q_2\times\mathbb Q_2\), because \(-23\equiv1\pmod8\) is a square in \(\mathbb Q_2\) (for instance \(13^2\equiv-23\pmod{64}\)); \(5\) is inert and \(K\otimes\mathbb Q_5\) is the unramified quadratic extension of \(\mathbb Q_5\); \(23\) ramifies and \(K\otimes\mathbb Q_{23}=\mathbb Q_{23}(\sqrt{-23})\) is a ramified quadratic extension.

## Role in this problem

The product formula is the exact form of “divisibility at most size”: divisibility at the finite places forces the absolute values at the infinite places to grow. The corollary is the unit in which the route compares the two: an entry of order \(a\) is divisible by about \(p^{a/p}\) at an inert prime, which by the corollary contributes about \(2(a/p)\log p\) to the size; summed over the inert primes this is \(a\log a+O(a)\). On the other side, a monomial of order \(a\) has squared norm \(a!\) for the Gaussian weight \(\pi^{-1}e^{-|z|^2}\), and the logarithm of the size of an entry has leading term \(\log a!=a\log a+O(a)\). The leading terms agree, so the comparison moves to the terms of order \(a\) ([[iterated-theta-lifts]], [[inert-prime-identity]]). Heights of linear maps and Arakelov degrees of Hermitian vector bundles are sums over places, and the product formula makes them independent of the choice of bases ([[bost-slope-inequality]], [[arakelov-degree]]). Completions are the starting point of local–global principles and of adeles ([[adeles-ideles]], [[hermitian-forms-local-global]]).

## Sources

- Neukirch 1999; Cassels–Fröhlich 1967 (absolute values, Ostrowski's theorem, completions, the product formula, weak approximation).
- Mathlib: `NumberField.InfinitePlace`, `IsDedekindDomain.HeightOneSpectrum.adicCompletion`, `Padic`.
