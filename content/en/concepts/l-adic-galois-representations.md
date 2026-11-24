## Definition

Let \(K\) be a number field, \(G_K=\operatorname{Gal}(\bar K/K)\) and \(\ell\) a prime. An **\(\ell\)-adic Galois representation** is a continuous homomorphism \(r\colon G_K\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\). By compactness and the Baire category theorem its image lies in \(\mathrm{GL}_n(L)\) for a finite extension \(L/\mathbb Q_\ell\) and preserves an \(\mathcal O_L\)-lattice. At a finite place \(v\) of \(K\), \(r\) is **unramified** if it is trivial on the inertia group \(I_v\); then the characteristic polynomial \(\det\bigl(X-r(\operatorname{Frob}_v)\bigr)\) of the Frobenius conjugacy class is defined. The basic examples are the cyclotomic character \(\chi_\ell\colon G_K\to\mathbb Z_\ell^\times\), unramified at \(v\nmid\ell\) with \(\chi_\ell(\operatorname{Frob}_v)=Nv\), and the Tate module \(V_\ell E=T_\ell E\otimes\mathbb Q_\ell\) of an elliptic curve.

### Residual representations

Let the image of \(r\) lie in \(\mathrm{GL}_n(L)\), let \(T\subset L^n\) be a \(G_K\)-stable \(\mathcal O_L\)-lattice and \(\mathbb F\) the residue field of \(\mathcal O_L\). The action \(\bar r_T\) of \(G_K\) on \(T/\varpi T\) is a residual representation of \(r\). Different lattices can give different \(\bar r_T\), but the semisimplification \(\bar r^{\mathrm{ss}}\) does not depend on the lattice: its characteristic polynomials are the reductions modulo \(\varpi\) of those of \(r\), and by the Brauer–Nesbitt theorem characteristic polynomials determine a semisimple representation. If \(\bar r^{\mathrm{ss}}\) is reducible, \(r\) is **residually reducible**.

### Pseudo-characters

Let \(A\) be a commutative ring, \(\Gamma\) a group and \(d\ge1\). A function \(T\colon\Gamma\to A\) is a **pseudo-character** of dimension \(d\) (Taylor) if \(T(1)=d\), \(T(gh)=T(hg)\), and for all \(g_1,\dots,g_{d+1}\in\Gamma\)
\[
\sum_{\sigma\in S_{d+1}}\operatorname{sgn}(\sigma)\,T_\sigma(g_1,\dots,g_{d+1})=0,\qquad T_\sigma=\prod_{(i_1\cdots i_k)}T(g_{i_1}\cdots g_{i_k}),
\]
the product running over the cycles of \(\sigma\). The trace of a \(d\)-dimensional representation is a \(d\)-dimensional pseudo-character: the identity is the trace form of the vanishing of \(\wedge^{d+1}\).

### Two theorems

Theorem. (a) (Chebotarev and Brauer–Nesbitt) Let \(r,r'\colon G_K\to\mathrm{GL}_n(\bar{\mathbb Q}_\ell)\) be semisimple \(\ell\)-adic representations, both unramified outside a finite set \(S\). If \(r(\operatorname{Frob}_v)\) and \(r'(\operatorname{Frob}_v)\) have the same characteristic polynomial for all \(v\) in a set of places of Dirichlet density \(1\), then \(r\cong r'\). (b) (Taylor, Rouquier) Let \(k\) be an algebraically closed field of characteristic \(0\). Every \(d\)-dimensional pseudo-character on \(\Gamma\) with values in \(k\) is the trace of a semisimple representation \(\Gamma\to\mathrm{GL}_d(k)\), unique up to isomorphism. If \(\Gamma\) is profinite and \(T\) is continuous with values in \(\bar{\mathbb Q}_\ell\), this representation is continuous and can be defined over a finite extension of \(\mathbb Q_\ell\).

## Proof

Proof of (a). By the Chebotarev density theorem, the Frobenius elements of the places in a set of density \(1\) are dense in \(G_{K,S}\). The coefficients of the two characteristic polynomials are continuous functions on \(G_{K,S}\) that agree on a dense set, hence everywhere; in particular \(\operatorname{tr}r=\operatorname{tr}r'\). In characteristic \(0\) the trace determines a semisimple representation, because the characters of pairwise non-isomorphic irreducible representations are linearly independent (Burnside's density theorem); so \(r\cong r'\). The proof of (b) is longer, see the sources; the continuity uses that the values of the pseudo-character lie in a finite extension of \(\mathbb Q_\ell\), which in turn comes from the topological finite generation of \(\Gamma\) or from the Baire category theorem. ∎

The definition of a pseudo-character consists of polynomial identities only, so pseudo-characters are closed under pointwise limits: if \(T_m\to T\) pointwise (\(\ell\)-adically) and every \(T_m\) is a \(d\)-dimensional pseudo-character, so is \(T\). This is the starting point for constructing Galois representations by congruences: if the traces of the Galois representations of automorphic forms converge \(\ell\)-adically, the limit is a pseudo-character, realised by (b) as a semisimple representation.

## Examples

The cyclotomic character modulo \(\ell\). \(\bar\chi_\ell\) is the action of \(G_{\mathbb Q}\) on \(\mu_\ell\), with \(\bar\chi_\ell(\operatorname{Frob}_p)=p\bmod\ell\).

A residually reducible example. The discriminant form \(\Delta=\sum\tau(n)q^n\) has a two-dimensional \(\ell\)-adic representation \(\rho_\Delta\) with \(\operatorname{tr}\rho_\Delta(\operatorname{Frob}_p)=\tau(p)\) ([[galois-reps-automorphic]]). Ramanujan's congruence \(\tau(n)\equiv\sigma_{11}(n)\pmod{691}\) says that the residual representation of \(\rho_\Delta\) modulo \(691\) has characteristic polynomials \((X-1)(X-p^{11})\), so \(\bar\rho_\Delta^{\mathrm{ss}}\cong1\oplus\bar\chi_{691}^{11}\). Check at \(p=2\): \(\tau(2)=-24\), \(\sigma_{11}(2)=1+2^{11}=2049\), and the difference is \(-2073=-3\cdot691\). \(\rho_\Delta\) itself is irreducible while its residual representation is reducible; choosing a lattice whose reduction is a non-split extension is the starting point of Ribet's method ([[residually-reducible-automorphy]]).

## Role in this problem

Each of the three topics of this page is used once on the Galois side of the route. Chebotarev and Brauer–Nesbitt are the tool of the subtraction principle: the Galois representations of two odd-rank enlargements have the same Frobenius characteristic polynomials on a set of density \(1\), up to a known set of characters, and this peels off the representation sought ([[lg-construction-architecture]]). Pseudo-characters are the tool of the limit statement (Lim): the traces of the representations of initial forms of lacunary weight converge \(\ell\)-adically, and the limit is realised by a semisimple representation ([[limit-statement-lim]]). Residually reducible representations are the starting point of the plus parts of \(\text{Ш}\): Selmer classes of Tate twists give three-dimensional representations with residual type \(1\oplus\Psi\oplus\Psi^{-1}\) ([[residually-reducible-automorphy]], [[load-bearing-d-sha-plus]]). The representation \(r\) whose existence the weak local–global statement (LG) asserts is a continuous semisimple representation in the sense of this page ([[weak-local-global-lg]]).

## Sources

- The Chebotarev density theorem and Brauer–Nesbitt: Serre 1968 (lectures on \(\ell\)-adic representations).
- Pseudo-characters: Taylor 1991 (Duke Math. J.); Rouquier 1996; Chenevier 2014 (the generalisation to determinants).
- Ramanujan's congruence and the residual representation of \(\Delta\): Swinnerton-Dyer 1973.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TraceLimits/LimFinOddOf.lean` (`limFinOdd_of`: representations from limits of traces); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/CoreAtQIffRowQ.lean` (`SubtractQ`, `subtractQ_of`: the subtraction principle); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/TwoUpOKOfSteps.lean` (`twoUpOK_of_k`).
