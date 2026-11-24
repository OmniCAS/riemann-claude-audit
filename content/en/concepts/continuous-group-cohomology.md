## Definition

Let \(G\) be a profinite group (for example the absolute Galois group of a number field, [[absolute-galois-group]]) and \(M\) a **discrete \(G\)-module**: an abelian group with the discrete topology on which \(G\) acts continuously, that is, every \(m\in M\) has an open stabiliser. A **continuous \(n\)-cochain** is a continuous map \(f\colon G^n\to M\), and the coboundary is the one of the discrete case:
\[
(df)(g_1,\dots,g_{n+1})=g_1f(g_2,\dots,g_{n+1})+\sum_{i=1}^n(-1)^if(\dots,g_ig_{i+1},\dots)+(-1)^{n+1}f(g_1,\dots,g_n).
\]
Its cohomology \(H^n(G,M)\) is the **continuous cohomology**. \(H^0(G,M)=M^G\); \(H^1(G,M)\) is the group of continuous crossed homomorphisms \(f(gh)=f(g)+gf(h)\) modulo the principal ones \(g\mapsto gm-m\); \(H^2\) classifies group extensions with kernel \(M\). For discrete modules the continuous cohomology is the direct limit of the cohomology of finite quotients: \(H^n(G,M)=\varinjlim_UH^n(G/U,M^U)\) over the open normal subgroups \(U\). For compact modules such as \(\mathbb Z_\ell\) one uses continuous cochains as well; when the groups \(H^{n-1}(G,\mathbb Z/\ell^r)\) are finite, \(H^n(G,\mathbb Z_\ell)=\varprojlim_rH^n(G,\mathbb Z/\ell^r)\).

### The cyclotomic character and Tate twists

Let \(K\) be a field of characteristic \(0\) and \(\ell\) a prime. \(G_K\) acts on the roots of unity of \(\ell\)-power order by \(\sigma(\zeta)=\zeta^{\chi_{\mathrm{cyc}}(\sigma)}\); this defines a continuous homomorphism \(\chi_{\mathrm{cyc}}\colon G_K\to\mathbb Z_\ell^\times\), the \(\ell\)-adic **cyclotomic character**. For \(n\in\mathbb Z\), \(\mathbb Z_\ell(n)\) is \(\mathbb Z_\ell\) with the action \(\sigma\cdot x=\chi_{\mathrm{cyc}}(\sigma)^nx\), and for a \(\mathbb Z_\ell\)-module \(M\), \(M(n)=M\otimes_{\mathbb Z_\ell}\mathbb Z_\ell(n)\) is its \(n\)-th **Tate twist**. Thus \(\mathbb Z/\ell^r(1)=\mu_{\ell^r}\) and \(\mathbb Q_\ell/\mathbb Z_\ell(1)=\mu_{\ell^\infty}\), and the discrete module that recurs in this part is \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\), on which \(\sigma\) acts by multiplication by \(\chi_{\mathrm{cyc}}(\sigma)^{-i}\). The twist of its Pontryagin dual is \(\operatorname{Hom}(\mathbb Q_\ell/\mathbb Z_\ell(-i),\mu_{\ell^\infty})=\mathbb Z_\ell(i+1)\).

### Properties used in this part

Proposition. Let \(H\) be a closed normal subgroup of \(G\).

(a) (Inflation–restriction) \(0\to H^1(G/H,M^H)\to H^1(G,M)\to H^1(H,M)^{G/H}\to H^2(G/H,M^H)\) is exact.

(b) (Restriction–corestriction) If \(H\) is open, \(\operatorname{cor}\circ\operatorname{res}\) is multiplication by \([G:H]\). Hence if \(M\) is \(\ell\)-primary and \(\ell\nmid[G:H]\), restriction is injective; if moreover \(H\) is normal, \(H^n(G,M)\cong H^n(H,M)^{G/H}\).

(c) (Shapiro's lemma) If \(H\) is open, \(H^n(H,M)\cong H^n(G,\operatorname{Ind}_H^GM)\).

(d) (Decomposition by characters) If \(\Delta=G/H\) is abelian of order prime to \(\ell\) and \(\mathcal O\) is a finite extension ring of \(\mathbb Z_\ell\) containing the values of the characters of \(\Delta\), then \(H^n(H,M)\otimes\mathcal O=\bigoplus_\eta e_\eta\bigl(H^n(H,M)\otimes\mathcal O\bigr)\) with \(e_\eta=|\Delta|^{-1}\sum_{\delta\in\Delta}\eta(\delta)^{-1}\delta\), over the characters \(\eta\) of \(\Delta\).

(e) (Kummer theory) If the characteristic of \(K\) does not divide \(n\), then \(H^1(G_K,\mu_n)\cong K^\times/K^{\times n}\) and \(H^2(G_K,\mu_n)\cong\operatorname{Br}(K)[n]\). If \(\mu_n\subset K\), every cyclic extension of \(K\) of degree \(n\) has the form \(K(\sqrt[n]a)\).

## Proof

(a) A class that restricts to zero on \(H\) is represented by a crossed homomorphism vanishing on \(H\); it is constant on the cosets of \(H\) with values in \(M^H\), so it comes from \(G/H\); for the last map (transgression) see the sources. (b) The usual computation for finite quotients, and a limit; if \(\ell\nmid[G:H]\), multiplication by \([G:H]\) is an isomorphism on \(\ell\)-primary modules, so \(\operatorname{res}\) is injective. If moreover \(H\) is normal, the image of \(\operatorname{res}\) lies in the \(G/H\)-invariants, and \(\operatorname{res}\circ\operatorname{cor}\) equals \(\sum_{\sigma\in G/H}\sigma\) on \(H^n(H,M)\), which on the invariants is multiplication by \([G:H]\), again invertible, so \(\operatorname{res}\) maps onto the invariants; this gives the isomorphism for all \(n\). Equivalently, in the Hochschild–Serre spectral sequence \(H^p(G/H,H^q(H,M))\Rightarrow H^{p+q}(G,M)\) the terms with \(p\ge1\) vanish (they are killed both by \(|G/H|\) and by a power of \(\ell\)). (d) The \(e_\eta\) are orthogonal idempotents with sum \(1\), because \(|\Delta|\) is invertible in \(\mathcal O\). (e) From the long exact sequence of the Kummer sequence \(1\to\mu_n\to\bar K^\times\xrightarrow{n}\bar K^\times\to1\) and Hilbert's Theorem 90 (\(H^1(G_K,\bar K^\times)=0\)); \(H^2(G_K,\bar K^\times)=\operatorname{Br}(K)\).

## Examples

Let \(\ell\) be an odd prime and \(\Gamma=\mathbb Z_\ell^\times\), a procyclic group with a topological generator \(\gamma\). For \(W_i=\mathbb Q_\ell/\mathbb Z_\ell(-i)\) (with \(\Gamma\) acting through the identity in the role of \(\chi_{\mathrm{cyc}}\)), \(H^0(\Gamma,W_i)=\ker(\gamma^{-i}-1)\) and \(H^1(\Gamma,W_i)=W_i/(\gamma^{-i}-1)W_i\). If \(i\ne0\), \(u=\gamma^{-i}-1\) is a non-zero element of \(\mathbb Z_\ell\) and \(\mathbb Q_\ell/\mathbb Z_\ell\) is divisible, so \(H^1=0\), and \(H^0\cong\mathbb Z/\ell^{v_\ell(u)}\). If \((\ell-1)\nmid i\), \(u\) is a unit and \(H^0=0\); if \((\ell-1)\mid i\), \(v_\ell(u)=1+v_\ell(i)\); for instance \(H^0=\mathbb Z/5\) for \(\ell=5\), \(i=4\). This difference is why the case \((\ell-1)\mid i\) needs separate treatment in many computations below ([[tate-shafarevich-groups]]).

An example of Kummer theory: \(H^1(G_{\mathbb Q},\mu_2)=\mathbb Q^\times/\mathbb Q^{\times2}\); the class of \(-1\) corresponds to the quadratic character of \(\mathbb Q(\sqrt{-1})\), the class of \(5\) to that of \(\mathbb Q(\sqrt5)\).

## Role in this problem

The objects of the chapter [the window bound for Tate–Shafarevich groups](#/book/gal-sha) are continuous cohomology groups of the Galois group \(G_{F,S_\ell}\) of a number field \(F\) unramified outside \(\ell\), with coefficients in \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) ([[sha-of-tate-twist]]); the code of the route also defines cohomology by continuous cochains. (b) carries classes over \(\mathbb Q\) injectively to the host field, (d) and (c) decompose the groups over the host field into the components of the characters of \(\operatorname{Gal}(E/\mathbb Q)\) and bring them down to \(\mathbb Q\) ([[sign-decomposition]], [[plus-part-bound-p]]), and the dual \(\mathbb Z_\ell(i+1)\) is the other side of Poitou–Tate duality ([[poitou-tate-duality]]). The proof of the minus-part bound uses Kummer theory ([[minus-part-bound-m]]).

## Sources

- Continuous cohomology, inflation–restriction, Shapiro's lemma, restriction–corestriction, the Hochschild–Serre spectral sequence: Neukirch–Schmidt–Wingberg 2008, Chapters I–II; Serre 1979 (*Local Fields*); Milne 2006 (*Arithmetic Duality Theorems*), Chapter 0.
- Kummer theory and Hilbert's Theorem 90: Neukirch–Schmidt–Wingberg 2008; Serre 1979.
- Continuous cochains and the Tate-twisted modules in the code: paper-rubinstein-zeta §III.9 (equation (III.251) and the remarks after it); alpoge-lean-archive: `src/Formalism/GaloisCohomology/Statement.lean` (`QZ`, `qzTw`, `zlTw`).
