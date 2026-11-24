## Content

### Seesaw pairs

Let \(F\) be a number field, \(\mathbb W\) a symplectic space over \(F\), and \(\omega_\psi\) the Weil representation of the metaplectic group \(\mathrm{Mp}(\mathbb W)(\mathbb A)\) on the Schwartz space \(\mathcal S(\mathbb X(\mathbb A))\), where \(\mathbb X\) is a Lagrangian subspace ([[weil-representation]]). A pair \((G,G')\) of reductive subgroups of \(\mathrm{Sp}(\mathbb W)\) that are each other's centralisers is a reductive dual pair ([[reductive-dual-pairs]]).

Definition. Two reductive dual pairs \((G,G')\) and \((H,H')\) form a **seesaw pair** if \(H\subset G\) and \(G'\subset H'\).

The inclusions go in opposite directions, and the picture looks like a seesaw:
\[
\begin{array}{ccc}
G & & H'\\
\big| & \times & \big|\\
H & & G'
\end{array}
\]
The crossing lines mark the dual pairs, the vertical lines the inclusions. The two most common examples are these.

- The seesaw of a subspace. Let \(E/F\) be a quadratic extension, \(V=V_1\oplus V_2\) an orthogonal sum of Hermitian spaces, \(W\) a skew-Hermitian space, and \(\mathbb W=\operatorname{Res}_{E/F}(V\otimes_EW)\). Take \(G=U(V)\), \(G'=U(W)\), \(H=U(V_1)\times U(V_2)\) and \(H'=U(W)\times U(W)\), with \(G'\) embedded diagonally in \(H'\).
- The doubling seesaw. \(V^\square=V\oplus(-V)\), \(G=U(V^\square)\), \(H=U(V)\times U(V)\), \(G'=U(W)\) and \(H'=U(W)\times U(W)\). It turns the inner product of two theta lifts into a theta integral on \(U(V^\square)\), which is the starting point of the Rallis inner product formula ([[rallis-inner-product-formula]]).

### The seesaw identity

For \(\phi\in\mathcal S(\mathbb X(\mathbb A))\) the theta kernel \(\theta_\phi(x,y)=\sum_{\xi\in\mathbb X(F)}\bigl(\omega_\psi(x,y)\phi\bigr)(\xi)\) is defined on the product of a dual pair ([[global-theta-lift]]). For a cusp form \(f\) on \(G'\) its lift to \(G\) is \(\theta_\phi(f)(x)=\int_{[G']}\theta_\phi(x,y)f(y)\,dy\); for a cusp form \(g\) on \(H\) its lift to \(H'\) is \(\theta_\phi(g)(y)=\int_{[H]}\theta_\phi(x,y)g(x)\,dx\).

Theorem (the seesaw identity). Let \((G,G')\), \((H,H')\) be a seesaw pair, with splittings of the metaplectic cover over \(G\times G'\) and over \(H\times H'\) that agree on the common subgroup \(H\times G'\). Let \(f\) be a cusp form on \(G'\) and \(g\) a cusp form on \(H\). Then
\[
\int_{[H]}\theta_\phi(f)\big|_H(x)\,g(x)\,dx=\int_{[G']}\theta_\phi(g)\big|_{G'}(y)\,f(y)\,dy .
\]
The left side is a period of the lift on \(G\) along the subgroup \(H\), the right side a period of the lift on \(H'\) along the subgroup \(G'\): a period of one lift equals a period of the other. Written with Petersson inner products, one of the kernels has to be replaced by its complex conjugate: \(\langle\theta_\phi(f)|_H,g\rangle_H=\langle f,\bar\theta_\phi(g)|_{G'}\rangle_{G'}\), where \(\bar\theta_\phi(g)(y)=\int_{[H]}\overline{\theta_\phi(x,y)}\,g(x)\,dx\) (conventions on conjugation vary in the literature).

Locally there is a reciprocity of the same shape. For an irreducible representation \(\pi'\) of \(G'\), let \(\Theta(\pi')\) be the big theta lift, the representation of \(G\) such that the maximal \(\pi'\)-isotypic quotient of \(\omega_\psi\) is \(\pi'\otimes\Theta(\pi')\); define \(\Theta(\sigma)\) in the same way for an irreducible representation \(\sigma\) of \(H\). Then
\[
\operatorname{Hom}_H\bigl(\Theta(\pi'),\sigma\bigr)\cong\operatorname{Hom}_{G'}\bigl(\Theta(\sigma),\pi'\bigr).
\]

## Proof

The point is that the two theta kernels are the same function on the common subgroup. \(H\times G'\) lies both in \(G\times G'\) and in \(H\times H'\), the two dual pairs use the same Weil representation \(\omega_\psi\) and the same theta distribution \(\phi\mapsto\sum_{\xi\in\mathbb X(F)}\phi(\xi)\), and the splittings agree on \(H\times G'\); so for \((x,y)\in H\times G'\) the value \(\theta_\phi(x,y)\) is the same whether it is read as the kernel of \((G,G')\) or of \((H,H')\).

Hence both sides equal the double integral
\[
I=\int_{[H]}\int_{[G']}\theta_\phi(x,y)\,f(y)\,g(x)\,dy\,dx .
\]
It remains to check absolute convergence and to exchange the order by Fubini's theorem: integrating first over \(y\) gives the left side, first over \(x\) the right side. The theta kernel has moderate growth on Siegel sets of \([H]\times[G']\), that is, \(|\theta_\phi(x,y)|\ll\|x\|^N\|y\|^N\) for some \(N\), while cusp forms decay rapidly on Siegel sets. So the integrand is absolutely integrable on \([H]\times[G']\) and the exchange is legitimate. If \(H\) and \(G'\) are both compact at infinity (the definite case), \([H]\) and \([G']\) modulo open compact subgroups are finite sets, both integrals are finite sums weighted by the inverse orders of automorphism groups, and the identity is the exchange of two finite sums. ∎

The local reciprocity is proved in the same way: both sides are isomorphic to \(\operatorname{Hom}_{H\times G'}(\omega_\psi,\sigma\otimes\pi')\). Decomposing first along \(G'\), the \(\pi'\)-isotypic quotient of \(\omega_\psi\) is \(\pi'\otimes\Theta(\pi')\), which gives \(\operatorname{Hom}_H(\Theta(\pi'),\sigma)\); decomposing first along \(H\) gives \(\operatorname{Hom}_{G'}(\Theta(\sigma),\pi')\).

## Examples

The cleanest check is the \((\mathrm{GL}_n,\mathrm{GL}_k)\) duality on polynomials, the algebraic form of the seesaw principle. \(\mathrm{GL}_n\times\mathrm{GL}_k\) acts on the polynomial ring \(\mathbb C[M_{n\times k}]\) of \(n\times k\) matrices by \(\bigl((g,h)P\bigr)(X)=P(g^{t}Xh)\), and there is a decomposition (the Cauchy formula)
\[
\mathbb C[M_{n\times k}]=\bigoplus_\lambda\rho^n_\lambda\otimes\rho^k_\lambda ,
\]
over the partitions \(\lambda\) with at most \(\min(n,k)\) rows, where \(\rho^n_\lambda\) is the polynomial representation of \(\mathrm{GL}_n\) of highest weight \(\lambda\). Let \(k=k_1+k_2\). Since \(M_{n\times k}=M_{n\times k_1}\oplus M_{n\times k_2}\), we have \(\mathbb C[M_{n\times k}]=\mathbb C[M_{n\times k_1}]\otimes\mathbb C[M_{n\times k_2}]\). This gives a seesaw: \(\mathrm{GL}_{k_1}\times\mathrm{GL}_{k_2}\subset\mathrm{GL}_k\) and the diagonal \(\mathrm{GL}_n\subset\mathrm{GL}_n\times\mathrm{GL}_n\).

Compute the multiplicity of \(\rho^n_\lambda\otimes\rho^{k_1}_\mu\otimes\rho^{k_2}_\nu\), as a representation of \(\mathrm{GL}_n\times\mathrm{GL}_{k_1}\times\mathrm{GL}_{k_2}\), in \(\mathbb C[M_{n\times k}]\). Decomposing along \((\mathrm{GL}_n,\mathrm{GL}_k)\), it is the multiplicity of \(\rho^{k_1}_\mu\otimes\rho^{k_2}_\nu\) in the restriction of \(\rho^k_\lambda\) to \(\mathrm{GL}_{k_1}\times\mathrm{GL}_{k_2}\); decomposing the two factors separately and restricting to the diagonal \(\mathrm{GL}_n\), it is the multiplicity of \(\rho^n_\lambda\) in the tensor product \(\rho^n_\mu\otimes\rho^n_\nu\). So a branching coefficient on one side equals a tensor product coefficient on the other, and both are the Littlewood–Richardson coefficient \(c^\lambda_{\mu\nu}\).

Take \(n=2\), \(k_1=k_2=1\) and look at quadratic polynomials. The quadratic part of \(\mathbb C[M_{2\times2}]\) has dimension \(\binom{4+1}2=10\) and decomposes as \(\rho^2_{(2)}\otimes\rho^2_{(2)}\oplus\rho^2_{(1,1)}\otimes\rho^2_{(1,1)}\), of dimension \(3\cdot3+1\cdot1=10\).

| \(\lambda\) | \((\mu,\nu)\) | multiplicity of the weight \((|\mu|,|\nu|)\) in \(\rho^2_\lambda\) on \(\mathrm{GL}_1\times\mathrm{GL}_1\) | multiplicity of \(\rho^2_\lambda\) in \(\rho^2_\mu\otimes\rho^2_\nu\) |
|---|---|---|---|
| \((2)\) | \(((2),\varnothing)\) | \(1\) | \(1\) |
| \((2)\) | \(((1),(1))\) | \(1\) | \(1\) |
| \((2)\) | \((\varnothing,(2))\) | \(1\) | \(1\) |
| \((1,1)\) | \(((1),(1))\) | \(1\) | \(1\) |
| \((1,1)\) | \(((2),\varnothing)\) | \(0\) | \(0\) |

Third column: the weights of \(\rho^2_{(2)}=\operatorname{Sym}^2\mathbb C^2\) are \((2,0),(1,1),(0,2)\), and the weight of \(\rho^2_{(1,1)}=\det\) is \((1,1)\). Fourth column: \(\mathbb C^2\otimes\mathbb C^2=\operatorname{Sym}^2\oplus\Lambda^2\) and \(\operatorname{Sym}^2\mathbb C^2\otimes\mathbf 1=\operatorname{Sym}^2\). The two columns agree row by row.

## Role in this problem

Seesaw duality is the classical prototype of the seesaw identities along the chain ([[seesaw-along-chain]]): each step exchanges "the period of a lift" for "the lift of a period", and applying it repeatedly along the chain writes a Bessel period at the top of the chain as an iterated period at the bottom. It is also the source of the doubling method and of the Rallis inner product formula ([[rallis-inner-product-formula]]), and the background of the proportionality of theta integrals on unitary groups that are not quasi-split ([[theta-integral-agreement]]). The route states and proves identities of seesaw type on the side of the records, for an axiomatically described Weil representation, including a pointwise seesaw identity at the last step; whether the kernel of the divisibility side is the theta kernel of this Weil representation is hypothesis (W) of [[column-chain]], which the route does not state. The \((\mathrm{GL}_a,\mathrm{GL}_b)\) duality of the example above is one of the inputs of the seesaw laws at the finite places in the route ([[lit-metaplectic-representation]]).

## Sources

- Kudla 1984 (seesaw dual reductive pairs); Howe 1979, Howe 1989 (reductive dual pairs and classical invariant theory); Harris–Kudla–Sweet 1996 (splittings of the metaplectic cover over unitary dual pairs); Weil 1965 (moderate growth and convergence of theta kernels); Goodman–Wallach 2009 (the \((\mathrm{GL}_n,\mathrm{GL}_k)\) duality, the Cauchy formula and the Littlewood–Richardson rule).
- paper-adriazola-route §4.7 (the inputs of the seesaw identities: Howe duality for \((\mathrm{GL}_a,\mathrm{GL}_b)\), multiplicity-one branching from \(U(n+1)\) to \(U(n)\), Schur's lemma, irreducibility of Weyl modules; the seesaw in the linear model at a split place).
- paper-jaswal-zenodo §4.3 (seesaw identities one step at a time are in the literature; along the whole chain no reference is known).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean` (`GlobalTheory.Unf.unfoldings_of_chain`, whose last law is `SeeLast`); `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/LastSeeSawThetaIdentityStatement.lean` (`GlobalTheory.T.lastSeeSaw_thetaIdentity`).
