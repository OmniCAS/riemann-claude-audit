## Definition

Let \(E/F\) be a CM extension (\(F\) totally real) and \(X\) a totally definite Hermitian space over \(E\) ([[definite-unitary-groups]]). For an open compact subgroup \(\mathcal K\) the quotient \(U(X)(F)\backslash U(X)(\mathbb A_F)/\mathcal K\) is finite, and it can be identified with the classes \(L_1,\dots,L_c\) of lattices in a genus ([[genus-and-class]]). An automorphic form on \(U(X)\) is then a function on these finitely many classes with values in a finite-dimensional space \(Y\), and an integral over the group becomes a finite sum weighted by \(1/|\operatorname{Aut}(L_i)|\) ([[automorphic-forms-definite-unitary]], [[siegel-mass-formula]]). Everything in this chapter rests on this finiteness.

Definition 1 (a lift). Let \(X\subset X'\) be totally definite Hermitian spaces, \(N=\dim X\), \(N'=\dim X'\), with classes \(\{L_i\}\) and \(\{L'\}\). A **lift** is the linear map
\[
(K\varphi)(L')=\sum_i\frac1{|\operatorname{Stab}(L_i)|}\,\rho(L_i,L')\,\bigl(P_{\varphi(L_i)}(\partial)\,\Theta_{L_i,L'}\bigr)(0),
\]
where \(\rho(L_i,L')=\rho(L_i)\rho'(L')\) is a product of two scalars of modulus \(1\), \(\varphi(L_i)\) is identified with a polynomial in a matrix variable, and \(P_{\varphi(L_i)}(\partial)\) is the corresponding differential operator with constant coefficients. The kernel \(\Theta_{L,L'}\) is an explicit holomorphic theta function of the lattice pair \((L,L')\): it lives on the space \(\operatorname{Hom}(\mathbb C^{N},\mathbb C^{N'})^{\Phi}\) of matrix variables (\(\Phi\) the CM type), it has the quasi-periodicity of a theta function under a lattice \(\Lambda\) built from the period lattice of the CM elliptic curve and \(\operatorname{Hom}(L,L')\), and so it is a holomorphic section of a line bundle on the torus \(\operatorname{Hom}(\mathbb C^N,\mathbb C^{N'})^\Phi/\Lambda\) (a power of the CM elliptic curve), written in a trivialisation near the origin. It is built from the normalised sigma function \(\sigma(z)e^{-s_2z^2/2}\) of the curve by a tensor power over the matrix entries, an average over cosets of lattices and a twist by the action of a finite Heisenberg group. So the entries of a lift are derivatives at the origin of theta functions of lattice pairs. The lifts of the route also multiply, before and after differentiating, by integer powers of a fixed nowhere-vanishing function, with exponents fixed by the Harish-Chandra parameters ([[words-and-codes]]); these two normalising factors play no role below.

Definition 2 (chain of lifts). Let \(X_0\subset X_1\subset\dots\subset X_m\) be totally definite Hermitian spaces with \(\dim X_j=N_j=k+j(t+1)\). A **chain of lifts** is a sequence of lifts \(K_j\) from forms on \(U(X_{j-1})\) to forms on \(U(X_j)\) (\(1\le j\le m\)); the \(j\)-th lift has weight \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\), which rises by \(t+1\) at each step. The **column** of a form \(\varphi\) is
\[
\operatorname{col}(\varphi)=K_m\circ\dots\circ K_1(\varphi).
\]
The sizes of \(k,m,t\) are on [[rank-scale-relation]]: the length \(m\) is about \(\sqrt x\) and the base rank \(k\) about \(x^{9/2}\).

The next three propositions say why such maps are the right objects.

Proposition 1 (exponents of divisibility add). Let \(\mathcal O\) be the ring of integers of the field of coefficients, \(p\) a prime and \(\Lambda_j\) an \(\mathcal O\)-lattice in the space of forms of level \(j\) (\(0\le j\le m\)). If \(K_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) for every \(j\), then
\[
\operatorname{col}(\Lambda_0)\subset p^{e_1+\dots+e_m}\Lambda_m .
\]
If an operator \(U_j\) with only \(p^{s_j}U_j(\Lambda_j)\subset\Lambda_j\) is inserted between steps \(j\) and \(j+1\), the exponent drops by \(s_1+\dots+s_{m-1}\).

Proposition 2 (the size is Gaussian). Give the polynomials on \(\mathbb C^r\) the inner product \(\langle P,Q\rangle=\int_{\mathbb C^r}P\bar Q\,\pi^{-r}e^{-|z|^2}\,dA(z)\). The monomials are pairwise orthogonal and \(\|z^\nu\|^2=\nu!=\nu_1!\cdots\nu_r!\). For a polynomial \(P=\sum_\nu P_\nu z^\nu\) and a function \(\Theta=\sum_\nu c_\nu z^\nu\) holomorphic near the origin,
\[
|P(\partial)\Theta(0)|^2\le\|P\|^2\sum_{\nu}\nu!\,|c_\nu|^2,
\]
the sum on the right running over the monomials that occur in \(P\).

Proposition 3 (divisibility in the same units). Let \(\mathbb K\) be a number field of degree \(n\) and \(\beta\in\mathcal O_{\mathbb K}\) non-zero with \(\beta\in p^e\mathcal O_{\mathbb K}\). Then
\[
\frac1n\sum_{\sigma\colon\mathbb K\to\mathbb C}\log|\sigma(\beta)|^2\ge2e\log p .
\]

By Proposition 2 the squared size of an entry of order \(a\) is at most \(a!\) times a Gaussian norm of the theta function, with logarithm \(a\log a+O(a)\); by Proposition 3, divisibility by \(p^{e}\) at an inert prime \(p\) contributes \(2e\log p\) to the logarithm of the squared size. An entry of order \(a\) has divisibility exponent about \(a/p\) at an inert prime, the inert primes are half of all primes, and Mertens' theorem in residue classes gives
\[
\sum_{p\le a,\ p\text{ inert}}2\,\frac ap\log p=a\log a+O(a).
\]
So divisibility and size have the same leading term, and the comparison takes place at the terms of order \(a\).

### The kernels and the Weil representation

A classical theta lift between definite unitary groups has exactly the finite-sum shape of Definition 1: its kernel is a theta series of \(\operatorname{Hom}(L,L')\) given by the [[weil-representation]], and the Taylor coefficients of the theta function of a lattice are values of a theta functional on polynomial vectors ([[global-theta-lift]], [[weil-representation]]). The route does not write this identification down. What it writes down and checks are three ties: first, the abstract map of the chain equals the jet operator of the explicit theta function, which holds by construction; second, the period on the side of divisibility equals the column pairing on the side of the records; third, the period pairing \(B_u\) equals, up to isometries and a non-zero constant, an inner product with a Poincaré series ([[bessel-identity]]), derived from an identity of theta integrals {{status:code-review}}. No statement identifies the kernel \(\Theta_{L,L'}\) with a theta kernel of the Weil representation. The following statements therefore carry a hypothesis.

Hypothesis (W). For every \(j\) there is a non-zero constant \(c_j\) such that for every pair of classes \((L,L')\) of step \(j\) and every polynomial \(P\),
\[
\bigl(P(\partial)\Theta_{L,L'}\bigr)(0)=c_j\,\theta_{\phi_P}(L,L'),
\]
where \(\theta_\phi\) is the theta kernel of the Weil representation of the dual pair \((U(X_{j-1}),U(X_j))\), and \(\phi_P\) is the polynomial vector corresponding to \(P\) in the Fock model at the infinite places and the characteristic function of \(\operatorname{Hom}(\hat L,\hat L')\) at the finite places.

Proposition 4 (conditional statement). Under (W), the \(j\)-th lift equals \(c_j\) times the global theta lift for the dual pair \((U(X_{j-1}),U(X_j))\), composed on each side with a diagonal operator: multiplication by \(\rho(L)\) and a normalising factor on the source, and by \(\rho'(L')\) and a normalising factor on the target. Accordingly, the column equals \(c_1\cdots c_m\) times the \(m\)-fold iterated theta lift \(U(X_0)\to\dots\to U(X_m)\) ([[iterated-theta-lifts]]) with these diagonal operators inserted between consecutive steps; unless these operators are constant, it is not a multiple of the iterated theta lift itself.

The route itself does not assume (W): the accounting uses only invariants of the lattices of the chain, and the chain is connected with the records and the Bessel periods by the three ties above. Wherever the column is called an iterated theta lift in the classical sense, a step is read as adding a block to an Arthur parameter ([[words-and-codes]]), or \(B_u\) is read as a classical Bessel period ([[bessel-periods]]), (W) is assumed.

### The chain as data

Definition 1 is the lift the route actually uses. Made into an abstract data structure, a chain consists of finite sets of classes at each level, stabilisers whose orders divide a common integer, spaces of values, scalars of modulus \(1\), normalising multiplication factors, and linear maps between pairs of classes. This abstract data structure does not require these maps to be theta kernels: data with every kernel equal to zero, for instance, meet all its requirements, and then the column map vanishes. The content of a chain comes from the tie conditions imposed on the data later, the first of which is the first tie above ([[tied-chain-condition]]).

The side of the records uses further families of Hermitian spaces. Write \(r=k+m-1\):

| family | rank | signature | role |
|---|---|---|---|
| \(X_j\), \(0\le j\le m\) | \(k+j(t+1)\) | definite | the chain of lifts |
| \(Y_j\), \(0\le j\le m\) | \(r+jt\) | \(\bigl(r+jt-\lfloor\tfrac{m-j}2\rfloor,\lfloor\tfrac{m-j}2\rfloor\bigr)\) | Weil data of the records; \(X_j\hookrightarrow Y_j\) for \(j<m\) |
| \(W_j\), \(1\le j\le m\) | \(r\) | \((k+j-1,m-j)\) | Weil data of the records |
| \(V_j\), \(1\le j\le m\) | \(r+t\) | definite | Weil data of the records |
| \(\widetilde X\) | \(r+mt\) | definite | \(\widetilde X\cong Y_m\), \(\widetilde X\subset X_m\) of codimension \(1\) |

The kernels of the lifts use the definite family \(X_j\); the Weil representations on the side of the records use the dual pairs \((Y_j,Y_{j+1})\), \((Y_{m-1},\widetilde X)\) and \((V_j,W_j)\) ([integral structures and the records](#/book/w-records), [[cm-point-theta-kernels]]).

## Proof

Proposition 1. By induction on \(j\), \(K_j\circ\dots\circ K_1(\Lambda_0)\subset p^{E_j}\Lambda_j\) with \(E_j=e_1+\dots+e_j\). For \(j=1\) this is the hypothesis; if it holds for \(j\), then by linearity \(K_{j+1}(p^{E_j}\Lambda_j)=p^{E_j}K_{j+1}(\Lambda_j)\subset p^{E_j+e_{j+1}}\Lambda_{j+1}\). With \(U_j\) inserted, \(U_j(p^{E}\Lambda_j)=p^{E-s_j}\,p^{s_j}U_j(\Lambda_j)\subset p^{E-s_j}\Lambda_j\).

Proposition 2. In polar coordinates, for one variable,
\[
\langle z^\mu,z^\nu\rangle=\frac1\pi\int_0^\infty\!\!\int_0^{2\pi}r^{\mu+\nu}e^{i(\mu-\nu)\vartheta}e^{-r^2}\,r\,d\vartheta\,dr;
\]
for \(\mu\ne\nu\) the angular integral vanishes, and for \(\mu=\nu\) it equals \(\int_0^\infty2r^{2\nu+1}e^{-r^2}dr=\int_0^\infty t^\nu e^{-t}dt=\nu!\). In several variables the integrand separates and the norms multiply. Since \(\partial^\nu z^\mu\) at the origin is \(\nu!\,\delta_{\mu\nu}\), \(P(\partial)\Theta(0)=\sum_\nu P_\nu\,\nu!\,c_\nu=\sum_\nu\bigl(P_\nu\sqrt{\nu!}\bigr)\bigl(c_\nu\sqrt{\nu!}\bigr)\), and the Cauchy–Schwarz inequality gives the claim, because \(\sum_\nu|P_\nu|^2\nu!=\|P\|^2\).

Proposition 3. Write \(\beta=p^e\gamma\) with \(\gamma\in\mathcal O_{\mathbb K}\) non-zero. The norm \(N_{\mathbb K/\mathbb Q}(\gamma)=\prod_\sigma\sigma(\gamma)\) is a non-zero integer, so \(|N_{\mathbb K/\mathbb Q}(\beta)|=p^{en}|N_{\mathbb K/\mathbb Q}(\gamma)|\ge p^{en}\). Taking logarithms, \(\sum_\sigma\log|\sigma(\beta)|\ge en\log p\); multiply by \(2/n\). At a single embedding the inequality can fail (units can be small); only the average is controlled.

Proposition 4. By [[iterated-theta-lifts]], the global theta lift in the definite case is the finite sum \(\theta(f,\phi)(L')=\sum_i|\operatorname{Aut}(L_i)|^{-1}f(L_i)\,\theta_\phi(L_i,L')\) (up to a constant from the normalisation of measures). Under (W) each term \(\bigl(P_{\varphi(L_i)}(\partial)\Theta_{L_i,L'}\bigr)(0)\) of Definition 1 equals \(c_j\theta_{\phi_P}(L_i,L')\); and \(\rho(L_i,L')=\rho(L_i)\rho'(L')\) splits into a multiplication on the source and one on the target, while the normalising factors are multiplication operators, so once these diagonal operators are removed the two finite sums agree term by term. Composing the \(m\) steps, with the diagonal operators left between consecutive steps, gives the statement about the column.

## Examples

A lift as a matrix. Let level \(0\) have two classes \(L_1,L_2\) with stabilisers of orders \(2\) and \(6\), let level \(1\) have one class \(L'\), let all spaces of values be \(\mathbb C\), write \(\kappa_i\) for the value of the kernel at the origin, and take the scalars equal to \(1\). Then
\[
(K\varphi)(L')=\tfrac12\kappa_1\varphi(L_1)+\tfrac16\kappa_2\varphi(L_2),
\]
and the lift is the \(1\times2\) matrix \(\bigl(\tfrac12\kappa_1,\ \tfrac16\kappa_2\bigr)\). If \(\kappa_1=\kappa_2=3^4\) and \(\varphi\) takes values in \(\mathbb Z[i]\), then \(K\varphi=3^4\bigl(\tfrac12\varphi(L_1)+\tfrac16\varphi(L_2)\bigr)\in3^3\cdot\tfrac12\mathbb Z[i]\): the kernel has exponent \(4\) at \(3\), the lift only \(3\), and the missing \(1\) comes from the factor \(3\) of the stabiliser order \(6\). So the hypothesis \(K_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) of Proposition 1 must account for such denominators.

The Gaussian bound. In one variable take \(\Theta(z)=e^{cz}\) and \(P=z^a\), so \(P(\partial)\Theta(0)=c^a\). In Proposition 2, \(\|P\|^2=a!\), and the sum on the right has the single term \(\nu=a\), namely \(a!\,|c|^{2a}/(a!)^2\); the product is exactly \(|c|^{2a}\), with equality. Enlarging the sum to all monomials gives \(\sum_\nu\nu!\,|c|^{2\nu}/(\nu!)^2=e^{|c|^2}\) and \(|c|^{2a}\le a!\,e^{|c|^2}\): the logarithm of the right side has the shape \(a\log a+O(a)\), the term \(a\log a\) coming from \(a!\) and the theta function contributing only lower order.

The leading terms of divisibility and size. Take \(d=7\), so that the inert primes are those with \((p/7)=-1\). Numerically,
\[
\begin{array}{lccc}
a & \sum_{p\le a\ \text{inert}}2\frac ap\log p & \log a! & a\log a\\
10^4 & 82034.4 & 82108.9 & 92103.4\\
10^6 & 1.28061\times10^7 & 1.28155\times10^7 & 1.38155\times10^7
\end{array}
\]
Both differ from \(a\log a\) by a quantity of order \(a\) (about \(-1.009a\) and \(-a\)), and at \(a=10^6\) they differ from each other by about \(-0.009a\). The whole content of the comparison lies in the terms of order \(a\).

## Role in this problem

The chain of lifts is the object that replaces Chebyshev's integer in the route ([[divisibility-versus-size]]): divisibility comes from the inert primes, size from Gaussian estimates, the two agree in the leading term, and the comparison happens at the next order. Proposition 1 is the elementary form of "divisibility accumulates along the chain", the substitute over the integers for vanishing to high order, with the length \(m\) of the chain in the role of the order of vanishing \(M\) of [[stepanov-method]]. On the route the divisibility of the composite is proved in one step, on a model of the whole chain at an inert place \(w\), with exponent \(s_u(w)\), one term per lift minus losses ([[divisibility-link-condition]]). The slopes, heights and local terms of the lattices of the chain enter the [[seven-inequalities]]; the divisibility comes from [divisibility at the finite places](#/book/i-gain), and the size estimates from [the archimedean side](#/book/a-heights). Proposition 4 and (W) say in what sense the chain can be read as a classical iterated theta lift.

## Sources

- Gross 1999: algebraic modular forms on definite groups are functions on finitely many classes.
- paper-adriazola-route §4.2–§4.3 (the setting of one lift), §4.6 (each lift contributes one copy of \(\operatorname{ph}(a_\tau)\) to the height of the period map), §4.7 (the records).
- paper-rubinstein-zeta §I.4.1 (what is differentiated: theta series with a variable), §I.4.2 ((I.16)–(I.18): Gaussian norms, the product formula, Mertens' theorem in residue classes).
- alpoge-lean-archive: `Formalism/LocalRingCardinality/DataKernels.lean` (`ColumnChain`, `ColumnChain.K`, `ColumnChain.col`, `ColumnChain.Kmap`, `PeriodMap`); `Formalism/ThetaLiftIndependence/Statement.lean` (`kerOpM`, `chainOpM`); `Formalism/LocalRingCardinality/Params.lean` (`Ranks.N`, `Ranks.rankY`, `Ranks.sigW`, `Ranks.nV`, `Ranks.rankX'`, `FactXm`, `FactYm`); `Formalism/LocalToGlobal/KernelLattices/FirstKernelLawReading.lean` (`unfC`, `UnfIsAll`, `KerEntTied.UnfAll`); `Formalism/LocalToGlobal/Divisibility/TupUsed.lean` (`DcPtG`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`BesselId`); `Formalism/LocalRingCardinality/RhoDetPrimeEqMuTildeMulChiPow.lean` (`D7.besS`); `Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean` (`chainEx`); `Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean` (`chain_into`: the form of Proposition 1, used at the places above the level \(T_u\), where it bounds the denominators of the column map); `Formalism/SharpRestriction/SmoothDesignExistence/SumOverPrimesHypotheses.lean` (`sum_over_primes_service`, `SysTw`), `Formalism/SharpRestriction/GrowthBounds/JointsTw.lean` (`unit_bound_of_sum_over_primes`) and `Formalism/SharpRestriction/GrowthBounds/WeilJacquetShalikaLaw.lean` (`CmpV`): the divisibility of the composite at inert places, obtained on a model of the whole chain and carried over to the column map.
- Numerical values: the sums over inert primes are accumulated from the primes up to \(10^6\), and \(\log a!\) is computed as \(\log\Gamma(a+1)\).
