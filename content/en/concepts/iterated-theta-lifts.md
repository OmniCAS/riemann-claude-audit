## Content

### Definition

Let \(E/F\) be a CM extension and \(X_0,X_1,\dots,X_m\) a sequence of spaces over \(E\) of increasing dimension, consecutive ones forming unitary dual pairs \((U(X_{j-1}),U(X_j))\) (Hermitian and skew-Hermitian spaces alternate; one may also multiply the form of one of them by a purely imaginary number, [[reductive-dual-pairs]]). Choosing a Schwartz function \(\phi_j\) for each step gives global theta lifts \(\theta_j=\theta_{\phi_j}\), sending automorphic forms on \(U(X_{j-1})\) to automorphic forms on \(U(X_j)\) ([[global-theta-lift]]). The **iterated theta lift** is the composite
\[
\theta_m\circ\theta_{m-1}\circ\cdots\circ\theta_1 .
\]
The classical case is that each step goes up a Witt tower: \(X_j\) is obtained from an anisotropic space of the kind dual to \(X_{j-1}\) by adding hyperbolic planes. Rallis's theory of towers says when each step is non-zero and when it gives cusp forms, and in the stable range every step is non-zero ([[theta-towers-stable-range]]).

If all the \(X_j\) are totally definite, a form on \(U(X_j)\) is a function on the lattice classes \(L^{(j)}_1,L^{(j)}_2,\dots\) of level \(j\), and step \(j\) is the finite sum
\[
(\theta_j\varphi)(L')=\sum_i\frac1{|\Gamma^{(j-1)}_i|}\,K_j\bigl(L^{(j-1)}_i,L'\bigr)\bigl(\varphi(L^{(j-1)}_i)\bigr),
\]
where \(\Gamma^{(j-1)}_i\) is the automorphism group of the lattice and the kernel \(K_j(L,L')\) is given by derivatives at the origin of the theta function of the lattice pair \((L,L')\). So an iterated lift is a product of matrices with diagonal matrices \(\operatorname{diag}(1/|\Gamma_i|)\) in between; consecutive steps share the same intermediate index set.

### Effect on representations

In the picture described by Adams' conjecture (proved in many cases), when a representation \(\pi\) of \(U(n)\) is lifted to a larger \(U(n+r)\) and the lift is non-zero, its Arthur parameter is the parameter of \(\pi\) (twisted by a character) with one block \(\mu\boxtimes S_r\) added, where \(S_r\) is the \(r\)-dimensional irreducible representation of \(\mathrm{SL}_2\). At a split place this block is the segment of length \(r\) that the local lift adds to the Satake parameters ([[local-theta-correspondence]]). Iterating \(m\) times adds \(m\) blocks.

### Divisibility adds up

Proposition. Let \(T_j\colon M_{j-1}\otimes\mathbb Q\to M_j\otimes\mathbb Q\) (\(j=1,\dots,m\)) be linear maps, \(\Lambda_j\subset M_j\otimes\mathbb Q\) lattices, and \(p\) a prime. If \(T_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) for every \(j\), then
\[
T_m\circ\cdots\circ T_1(\Lambda_0)\subset p^{e_1+\cdots+e_m}\Lambda_m .
\]

Proof: by induction on \(m\), \(T_m(T_{m-1}\cdots T_1\Lambda_0)\subset T_m(p^{e_1+\dots+e_{m-1}}\Lambda_{m-1})\subset p^{e_1+\dots+e_m}\Lambda_m\). ∎

The point is that the target lattice of each step is the source lattice of the next. If Hecke operators are inserted between the steps, their denominators must be subtracted. The divisibility of the \(m\)-fold composite is \(m\) times that of one step; this is the analogue over the integers of “a function vanishing to order \(m\)”.

### The two chains of the main line

The main line has two chains of theta lifts, linked by the seesaw identity ([[seesaw-identity]]).

**The lower chain** \(\iota_\vartheta\colon Y_0\to Y_1\to\dots\to Y_m\). \(Y_0\) is \(X_0\) plus \(\varrho\) hyperbolic planes and a line of norm \(-N\), \(Y_j\) has rank \(r+jt\) and \(\lfloor(m-j)/2\rfloor\) minus signs, so it is indefinite for \(j\le m-2\), while \(Y_{m-1}\) and \(Y_m\) are totally definite ([[spaces-x-y-w-v]]). Each step is a global theta lift, an integral over \([U(Y_j)]\), with the Weil representation twisted by characters of \(U(1)\), among them powers of the twist \(\vartheta\), and normalised by the index of the level ([[lift-chain]]). The lower chain acts on the target forms on \(Y_0\).

**The composite lift** \(B_\vartheta\). The definite spaces \(X_0\subset X_1\subset\dots\subset X_m\) have ranks \(n_j=k+j(t+1)\). Each step is a finite sum of the shape above, whose kernel pairs derivatives at the origin of theta functions of pairs of lattices with Schur polynomials; the main line proves that the analytic theta lift with a joint harmonic as real datum is a constant (possibly zero), divided by the index of the level, times this finite sum, so every step is a theta lift ([[definite-theta-kernels]]). Consecutive steps are glued in pairs into double lifts; the chain of \(m\) steps, with a chain datum (a combination of finitely many translated vacua) as datum, restricted to \(Y_m\subset X_m\) of codimension \(1\) and multiplied by powers of the conjugates of \(\bar\pi_N\), is the composite lift ([[composite-lift]]). It acts on the source forms on \(X_0\).

Divisibility adds up in the main line in the following form: at every non-split prime \(p<x_1\) the composite lift is to be divisible by a power of \(p\) that the prime sums prescribe; each lift may lose a little divisibility, and outside a sparse set of such primes the whole chain gains the predicted power on a submodule of small colength, up to about one lift's loss ([[local-divisibility]]). The main line does not use the language of Arthur parameters.

## Examples

Ranks. Take \(r=3\) and \(m=2\), so \(k=r+1-m=2\) and \(t=5r=15\). The ranks of the definite spaces are \(n_0,n_1,n_2=2,18,34\), and those of the lower chain are \(3,18,33\). The first step, \(18\ge2\cdot2+2\), is stable at every finite place; the second, \(34<2\cdot18\), is stable at no finite place; in general \(n_j<2n_{j-1}\) for \(j\ge2\) ([[theta-towers-stable-range]]). At the scales the main line uses, \(m\) lies in \([\sqrt x,2\sqrt x]\), \(r\) in \([x^5,3x^5]\) and \(k\) in \([r/2,r]\) ([[sizes-of-data]]).

The matrix of two steps. Suppose level \(0\) has two classes \(L_1,L_2\) with automorphism groups of orders \(2\) and \(6\), level \(1\) a single class \(M\) of order \(4\), level \(2\) a single class \(N\), and all kernels are numbers. Then
\[
(\theta_2\theta_1\varphi)(N)=\tfrac14\,K_2(M,N)\Bigl(\tfrac12\,K_1(L_1,M)\,\varphi(L_1)+\tfrac16\,K_1(L_2,M)\,\varphi(L_2)\Bigr).
\]
If a prime \(p\ge5\) satisfies \(p^{e_1}\mid K_1(L_i,M)\) and \(p^{e_2}\mid K_2(M,N)\), both coefficients of the composite are divisible by \(p^{e_1+e_2}\); the weights \(\tfrac12,\tfrac16,\tfrac14\) are units at \(p\) and do not affect divisibility. If all kernels are \(0\), the composite vanishes identically while the finite-sum shape is unchanged: from the shape alone, a chain may be trivial. The seesaw identity does not assert that the composite lift is non-zero either ([[seesaw-identity]]).

## Role in this problem

Iterated lifts are the core of Theorem A. Poincaré series in the space of target forms are lifted along the lower chain to \(Y_m\), and the seesaw identity writes the result as a non-zero constant times a composite lift of the source form ([[seesaw-identity]]); the divisibility of the composite lift at every prime gives the bound for the index, and its size gives short lifts ([[local-divisibility]], [[proof-of-theorem-a]]). On the side of the lower bound, the Gram operator \(\iota_\vartheta^*\iota_\vartheta\) of the lower chain on the target forms is the product of the \(m\) Rallis series of the single lifts, times ratios of Hecke values over the \(m(m-1)/2\) pairs of lifts, a power of the norm of the modulus of \(\vartheta\) and a constant; the norm of one lift is controlled by the Rallis inner product formula and Hecke \(L\)-values ([[chain-norm-factorisation]], [[cost-of-one-lift]]). The length \(m\) of the chain is taken in \([\sqrt x,2\sqrt x]\) and plays the part of the order of vanishing in Stepanov's method: the main amount grows with \(m\) and cancels between the two sides, the remainder times \(m\) is bounded, and dividing by \(m\ge\sqrt x\) gives the exponent \(\tfrac12\) ([[stepanov-method]], [[main-inequality]]).

## Sources

- Rallis 1984 (lifting along towers); Adams 1989 (the conjecture on how Arthur parameters change under theta lifts); Mœglin 2011 (proof of Adams' conjecture); Kudla 1996; Gross 1999.
- Lean (commit `72fead10`): `New/UpperBound/Objects/RowChain.lean` (`New.Data.liftY`, `New.Data.lowerChainUpTo`, `New.Data.lowerChain`: the lower chain); `New/UpperBound/Objects/LiftChains.lean` (`New.chain`); `New/UpperBound/Objects/Columns.lean` (`New.Data.IsChainDatum`, `New.Data.compositeLift`); `Lib/Weil/CompactLift/DefiniteThetaLift.lean` (`New.exists_lift_ofAlgForm_eq_smul`, `New.isThetaLift_thetaKernel`); `New/UpperBound/Divisibility/LocalDivisibility.lean` (the divisibility of the composite lift at every prime).
- Liu, *The Rhythm of Primes*, §16, pp. 90–97 (Proposition 16.1, Definition 16.6, Proposition 16.9); §19, from p. 123; Appendix B.12, p. 468.
