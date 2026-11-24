## Definition

A **number field** is a finite extension \(K\) of \(\mathbb Q\); \(n_K=[K:\mathbb Q]\) is its degree. By the primitive element theorem \(K=\mathbb Q(\alpha)\), where the minimal polynomial \(f\in\mathbb Q[x]\) of \(\alpha\) has degree \(n_K\) and \(n_K\) distinct roots \(\alpha_1,\dots,\alpha_{n_K}\) in \(\mathbb C\). A field homomorphism \(\sigma\colon K\to\mathbb C\) is determined by \(\sigma(\alpha)\), which must be a root of \(f\), and every root gives one. So \(K\) has exactly \(n_K\) **embeddings**, \(\sigma_i(\alpha)=\alpha_i\).

Embeddings with image in \(\mathbb R\) are called real; say there are \(r_1\) of them. The others come in pairs \(\sigma,\bar\sigma=c\circ\sigma\) with their complex conjugates; say there are \(r_2\) pairs. Then \(n_K=r_1+2r_2\), and \((r_1,r_2)\) is the **signature** of \(K\). The field is **totally real** if \(r_2=0\) and **totally complex** (or totally imaginary) if \(r_1=0\). A real embedding, or a pair of conjugate complex embeddings, is an **infinite place** of \(K\), real or complex; there are \(r_1+r_2\) of them. Finite places and completions are in [[places-completions]].

The **trace** \(\operatorname{Tr}_{K/\mathbb Q}(x)\) and **norm** \(N_{K/\mathbb Q}(x)\) of \(x\in K\) are the trace and determinant of the \(\mathbb Q\)-linear map \(K\to K\) given by multiplication by \(x\). They lie in \(\mathbb Q\); the trace is additive and the norm multiplicative.

Proposition. (a) For every \(x\in K\),
\[
\operatorname{Tr}_{K/\mathbb Q}(x)=\sum_\sigma\sigma(x),\qquad N_{K/\mathbb Q}(x)=\prod_\sigma\sigma(x),
\]
where \(\sigma\) runs over the \(n_K\) embeddings of \(K\). (b) Choosing one embedding at each complex place, the map \(x\mapsto(\sigma(x))_\sigma\) induces an isomorphism of \(\mathbb R\)-algebras
\[
K\otimes_{\mathbb Q}\mathbb R\;\cong\;\mathbb R^{r_1}\times\mathbb C^{r_2}.
\]
The right side is the Minkowski space of \(K\). The ring of integers becomes a lattice in it, whose covolume is given by the discriminant ([[discriminant-different]]).

## Proof

\(K\otimes_{\mathbb Q}\mathbb R\cong\mathbb R[x]/(f)\). Over \(\mathbb R\), \(f\) factors into \(r_1\) linear factors \(x-\alpha_i\) (\(\alpha_i\) real) and \(r_2\) irreducible quadratic factors \((x-\alpha_j)(x-\bar\alpha_j)\), pairwise coprime. By the Chinese remainder theorem \(\mathbb R[x]/(f)\) is the product of the \(\mathbb R[x]/(f_i)\); a linear factor gives \(\mathbb R\), a quadratic factor gives \(\mathbb C\), and the isomorphisms are \(x\mapsto\alpha_i\), that is, the embeddings. This is (b).

In the same way \(K\otimes_{\mathbb Q}\mathbb C\cong\mathbb C[x]/(f)\cong\mathbb C^{n_K}\), by \(y\otimes z\mapsto(z\,\sigma(y))_\sigma\). Under this isomorphism multiplication by \(x\) becomes the diagonal matrix \(\operatorname{diag}(\sigma(x))_\sigma\); trace and determinant of a linear map do not change under extension of scalars, which gives (a). ∎

## Example

\(K=\mathbb Q(\sqrt[3]2)\). The roots of \(f=x^3-2\) are \(\sqrt[3]2\) and \(\sqrt[3]2\,e^{\pm2\pi i/3}\), so \(r_1=1\), \(r_2=1\), and the Minkowski space is \(\mathbb R\times\mathbb C\). Take \(x=1+\sqrt[3]2\). It satisfies \((x-1)^3=2\), that is \(x^3-3x^2+3x-3=0\), so \(\operatorname{Tr}(x)=3\) and \(N(x)=3\). A check with (a): the real embedding gives \(1+\sqrt[3]2\approx2.259921\); a complex embedding gives \(1+\sqrt[3]2\,e^{2\pi i/3}\approx0.370039+1.091124\,i\), whose product with its conjugate is the squared modulus \(1.327480\); and \(2.259921\times1.327480\approx3.000000\).

\(\mathbb Q(\sqrt2)\) is totally real; \(\mathbb Q(i)\) and all imaginary quadratic fields are totally complex. \(\mathbb Q(\zeta_5)\) is totally complex of degree \(4\) (\(r_1=0\), \(r_2=2\)) and contains the totally real field \(\mathbb Q(\sqrt5)\). This last pair is the typical example of a [[cm-fields|CM field]].

## Role in this problem

All lattices of the route are defined over the ring of integers of a number field. The lattices compared in the accounting ([[seven-inequalities]]) live over a totally complex Galois number field \(K\) containing the host field. A lattice carries a Hermitian metric at each infinite place; when \(K\) is totally complex all infinite places are complex, there are \(n_K/2\) of them, and each carries one frame matrix ([[hermitian-frames-realisation]]). Slopes are normalised by \(n_K\) ([[normalised-slopes]]), so slopes of lattices over fields whose degree grows with the scale can still be compared. The number fields that occur in the route are the imaginary quadratic fields \(\mathbb Q(\sqrt{-d})\) ([[quadratic-fields]]), subfields of cyclotomic fields ([[cyclotomic-fields]]) and the CM fields used as hosts ([[sha-window-bound-v]]).

## Sources

- Neukirch 1999; Marcus 1977 (embeddings, signature, trace and norm, Minkowski space).
- Mathlib: `NumberField.InfinitePlace`, `NumberField.IsTotallyComplex`, `NumberField.mixedEmbedding`.
- paper-adriazola-route §4.3 (the totally complex Galois field over which the lattices of the accounting live).
