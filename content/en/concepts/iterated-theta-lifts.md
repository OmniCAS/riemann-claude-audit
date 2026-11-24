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

### The chain of this route: a conditional statement

This subsection describes the chain of the route ([[column-chain]]). Whether it is an iterated theta lift in the sense above, the code does not write out, so everything said here about theta lifts is conditional.

The spaces \(X_0\subset X_1\subset\dots\subset X_m\) of the chain are all totally definite, \(\dim X_j=N_j=k+j(t+1)\), and the weight of step \(j\) is \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\), growing by \(t+1\) at each step ([[rank-scale-relation]], [[words-and-codes]]). One lift is a finite sum of the shape above, with a scalar of modulus \(1\) times a non-zero normalising factor as coefficient, \(\varphi(L_i)\) a polynomial \(P_{\varphi(L_i)}\) in a matrix variable, and matrix entries \(\bigl(P_{\varphi(L_i)}(\partial)\Theta_{L_i,L'}\bigr)(0)\); the kernel \(\Theta_{L,L'}\) is defined on \(\operatorname{Hom}(\mathbb C^{N_{j-1}},\mathbb C^{N_j})^\Phi\) (\(\Phi\) a CM type), built from the normalised sigma function of an elliptic curve with complex multiplication by tensor powers, averaging over cosets and a twist by a finite Heisenberg group, and quasi-periodic for a lattice made from the lattice of the curve and \(\operatorname{Hom}(L,L')\) ([[elliptic-curves]]). The composite of the \(m\) steps is the column. That divisibility adds up is a lemma of the code, with a correction for Hecke operators.

The code writes out three links, and on the route to the final theorems all of them are theorems in the code: the abstract map of the chain equals the derivative operator of this kernel, by construction; the period on the side of the divisibility equals the column pairing on the side of the records, supplied by a lemma of the construction whose proof has not been read; and the stored period pairing equals, up to isometries and a non-zero constant, an inner product with a Poincaré series, derived from an identity of theta integrals that is a theorem in the code and whose proof has not been read ([[bessel-identity]]). But no statement says that \(\Theta_{L,L'}\) or this pairing is the theta kernel of a Weil representation {{status:code-review}}. What follows can therefore only be a conditional statement:

If \(\Theta_{L,L'}\) equals the theta kernel of the Weil representation of the dual pair \((U(X_{j-1}),U(X_j))\) (in the Fock model at the infinite places, with characteristic functions of lattices at the finite places), then the chain is an iterated theta lift in the sense above. In that case the image of each step is described by Howe duality; the Rallis inner product formula would express the Petersson norm of each step through \(L\)-values; and Adams' picture would give the Arthur parameter of the column: the rank grows by \(t+1\) at each step, and each step adds a block \(\mu_j\boxtimes S_{t+1}\) ([[rallis-inner-product-formula]]). Only the first step of the chain is stable at the finite places, so even under this condition the non-vanishing theorems for towers apply directly only to the first step ([[theta-towers-stable-range]]). None of these consequences is a statement that the route proves or uses.

## Examples

Ranks and weights. \(m=2\), \(k=6\), \(t=13\) satisfy all the rank conditions; the ranks are \(N_0,N_1,N_2=6,20,34\) and the weights \(\kappa_1=\tfrac12(6+14)=10\), \(\kappa_2=\tfrac12(6+42)=24\). The first step, \(20\ge2\cdot6+2\), is stable at every finite place; the second, \(34<2\cdot20\), is stable at no finite place; in general \(N_j<2N_{j-1}\) for \(j\ge2\) ([[theta-towers-stable-range]]). At the scales the route actually uses, \(m\) is of the order of \(x^{1/2-\varepsilon/16}\) and \(k\) of the order of \(x^{9/2+10\varepsilon}\) ([[rank-scale-relation]]).

The matrix of two steps. Suppose level \(0\) has two classes \(L_1,L_2\) with automorphism groups of orders \(2\) and \(6\), level \(1\) a single class \(M\) of order \(4\), level \(2\) a single class \(N\), and all kernels are numbers. Then
\[
(\theta_2\theta_1\varphi)(N)=\tfrac14\,K_2(M,N)\Bigl(\tfrac12\,K_1(L_1,M)\,\varphi(L_1)+\tfrac16\,K_1(L_2,M)\,\varphi(L_2)\Bigr).
\]
If a prime \(p\ge5\) satisfies \(p^{e_1}\mid K_1(L_i,M)\) and \(p^{e_2}\mid K_2(M,N)\), both coefficients of the composite are divisible by \(p^{e_1+e_2}\); the weights \(\tfrac12,\tfrac16,\tfrac14\) are units at \(p\) and do not affect divisibility. If all kernels are \(0\), the composite vanishes identically while the finite-sum shape is unchanged: from the shape alone, a chain may be trivial ([[column-chain]]).

## Role in this problem

The chain is the protagonist of [the accounting of the chain](#/book/part-chain) ([[column-chain]]). Divisibility composes along the chain (Proposition 1 of [[column-chain]] is its elementary form) and gives the integrality \(B_u(N_u)\subset R^\vee\) of the period pairing, the hypothesis of (A3) among the seven inequalities; the gain side (A1), (A2) does not use it ([[divisibility-link-condition]]); each step contributes one copy of \(\operatorname{ph}(a_\tau)\) to the height of the period map, where \(\operatorname{ph}(y)=y\log y-y\) differs from \(\log\Gamma(y+1)\) only by lower-order terms, so the main terms on both sides are multiplied by \(m\) together and cancel, and the two error shapes \(x/m\) and \(m\,x^{c\varepsilon}\) balance at \(m\approx\sqrt x\), the chain length \(m\) playing the role of the order of vanishing in Stepanov's method ([[seven-inequalities]], [[iterated-lifts-multiplicity-idea]]). The divisibility of a single lift at inert primes is the subject of the part [Divisibility at the finite places](#/book/part-inert) ([[theta-kernel-integrality-inert]]), and the two ends of the chain are linked by the seesaw identities along the chain ([[seesaw-along-chain]], [[separation-of-functionals]]).

## Common pitfalls

- Taking the chain for a Rallis tower. The spaces of the chain are all definite and the dimension grows by \(t+1\) at each step, which is not adding hyperbolic planes; and only the first step is stable at the finite places.
- Taking “each step wins one order of multiplicity” for a statement of the code. It is one description of the chain; what corresponds to it in the code is the valuation estimate for a single lift at inert primes together with the additivity of divisibility ([[valuation-estimate-inert]]).
- Thinking that the notation of Arthur parameters comes from the code. \(\pi\boxplus\mu_j[t]\) and blocks of Speh type are the language of readings of the chain; the code does not use them.
- Reading the “classical” of the page header as the status of the route. What is classical is theta lifts and iterated lifts themselves; whether the kernel of the chain is a theta kernel, the code does not write out.

## Sources

- Rallis 1984 (lifting along towers); Adams 1989 (the conjecture on how Arthur parameters change under theta lifts); Mœglin 2011 (proof of Adams' conjecture); Kudla 1996; Gross 1999.
- alpoge-remark p. 1 (chain length about \(\sqrt X\)), p. 4, item 8 of the timeline (the notation \(\pi\mapsto\pi\boxplus\mu_j[t]\) and the phrase “wins multiplicity \(m\)”), items 9, 10, 12 and 14.
- paper-adriazola-route §4.1 (the accounting and the shapes of the errors), §4.2 (the weights \(\kappa_j\)), §4.5 (the kernel of one lift and the kernel law), §4.7 (the seesaw); paper-rubinstein-zeta §I.7 (a lift is a matrix of derivatives of theta series of lattice pairs; composition adds the exponents), Part II §6.2 (composition (II.31) and the example with ranks \(6,20,34\)); paper-jaswal-zenodo §4 (the kernels are written as derivatives of theta functions, not as coming from the Weil representation), §4.2 (the definition of the chain and the range of \(m\)); paper-kramer-unpacking §§5.1–5.4; paper-zhang-ihes §4.
- alpoge-lean-archive: `src/Formalism/LocalRingCardinality/DataKernels.lean` (`ColumnChain`); `src/Formalism/ThetaLiftIndependence/Statement.lean` (`kerOpM`, `chainOpM`); `src/Formalism/LocalToGlobal/KernelLattices/FirstKernelLawReading.lean` (`UnfIsAll`, `KerEntTied.UnfAll`, `TiedLift`); `src/Development/AbelianVarietyTheory/Definitions/LatticeFrames/CxTiesOf.lean` (`DcPtG`); `src/Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`BesselId`); `src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean` (`chain_into`).
