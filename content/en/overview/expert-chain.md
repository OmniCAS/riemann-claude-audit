The integers have no derivative in the arithmetic direction, and a single integer or a single lattice map supplies no multiplicity. The route composes many lifts: the exponents of divisibility add along the chain, so do the archimedean sizes, and the cost at the two ends of the chain is paid only once. This page says what the chain is, how it supplies multiplicity, and which of its properties are in the code and which are not yet written.

## Why one object is not enough

One object, a lattice map or an integer, gives a Chebyshev-type bound. Its errors are of order \(x\), from two sources: rounding ([zeros against poles over a number field](#/expert-bost)), and the one-time cost of the sizes of the lattices at its two ends. Stepanov removes the corresponding error by vanishing to order \(M\) at a cost of order \(M\) in dimension rather than in degree ([the template](#/expert-stepanov)). The route imitates this by composing many lifts.

## The chain

Let \(E/F\) be a CM field and \(X_0\subset X_1\subset\dots\subset X_m\) totally definite Hermitian spaces with \(\dim X_j=k+j(t+1)\). A chain is a sequence of lifts \(\Theta_j\) from automorphic forms on \(\mathrm U(X_{j-1})\) to forms on \(\mathrm U(X_j)\), the \(j\)-th of weight \(\kappa_j=\tfrac12\bigl(k+(2j-1)(t+1)\bigr)\). Since the groups are definite, forms are finite vectors of polynomials on frames, and a lift is a finite matrix whose entries are values at \(0\) of polynomial differential operators applied to the corrected theta kernels of [the new integer](#/expert-integer). The lift formula of the code is
\[
\Theta_j\varphi(c')=\sum_c|\mathrm{Stab}(c)|^{-1}\,(\text{determinant factors})\cdot P(\partial)\,\Theta^{\mathrm{ker}}_{c,c'}(0)\cdot\varphi(c)
\]
([[column-chain]]) {{status:definition}}.

Exponents add. Suppose \(\Theta_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\) at an inert \(p\), where the target lattice of each step is the source lattice of the next. Then the composite maps \(\Lambda_0\) into \(p^{e_1+\dots+e_m}\Lambda_m\), less the denominators of any Hecke operators inserted between the steps. With [the credit](#/expert-integer) at each step, the composite of \(m\) lifts is divisible to \(m\) times the credit. This is the analogue of vanishing to order \(m\) ([[valuation-estimate-inert]]) {{status:reconstruction}}.

The cost adds as well. At each archimedean place the norm of the composite is at most the product of the norms, so its logarithm, the height, grows additively along the chain. With \(\mathrm{ph}(y)=y\log y-y\), each step contributes \(\sum_i\bigl(\mathrm{ph}(\nu_i)-\nu_i\log\Omega\bigr)\), where the \(\nu_i\) are the kernel degrees, and the total compares with \(\sum_tm\bigl(\mathrm{ph}(a_t)-a_t\log\Omega\bigr)\). Divisibility and size both scale with \(m\), as in Stepanov's comparison map. What does not scale with \(m\) is the one-time cost at the two ends of the chain; divided by \(m\), it gives the error \(x/m\) of [the accounting](#/expert-accounting). The budget of each step accumulates and gives the error \(m\) ([[period-map-height]]) {{status:reconstruction}}.

## The period pairing and the seesaw

For each word \(u\) in a large finite set \(W\) there is a Hermitian lattice \(N_u\) of forms at the bottom of the chain, and a pairing \(B_u\) of \(N_u\otimes\mathbb L\) with a lattice \(R\otimes\mathbb L\) of forms at the top on a second unitary group. Here \(\mathbb L\) is a Galois CM field containing the host field, not the quadratic field \(K\) of [the new integer](#/expert-integer). \(B_u\) is the composite of the \(m\) lifts of the chain of \(u\), followed by a period pairing. The divisibility is proved at the bottom and the pairing is taken at the top. If the lifts are theta lifts in the sense of the Weil representation, Kudla's seesaw principle expresses the Bessel period of the iterated lift as an iterated integral of the periods of the columns, so relations between periods pass along the chain {{status:classical}}.

In the code the corresponding statement is a Bessel identity, derived from a theta-integral identity ([[seesaw-along-chain]]) {{status:reconstruction}}. What it does and does not identify is the subject of the next section.

## What is new, and what is not written

New. None of the texts compared reports a precedent for the chain. The nearest classical device is Rallis's tower of theta lifts of one form to groups of growing rank, used for non-vanishing; here the composite of the lifts is used for divisibility. No reference has been found for the integrality of the kernels, the near-orthogonality or the seesaw identities (see the sources). This is a judgement about the literature, not a statement of the code.

Not written: the identification of the kernels. On the side of the divisibility the kernels are explicit Taylor expansions of theta functions of pairs of lattices, and the only structure of Weil type there is the Heisenberg action. On the side of the records the code has an axiomatic Weil representation, proved to exist, with theta kernels, theta integrals and Bessel periods. This book traced in the code how the two sides are tied on the route of the final theorem:

- The chain's abstract unfolding map equals the theta-derivative operator of the kernel by construction: the map is defined as the jet operator of the same theta function.
- The tie of the period on the side of the divisibility to the column pairing on the side of the records is proved from the construction; the proof of one of its fields was not read here.
- The Bessel identity \(B_u=a_u\langle s(VF),P_u(U_u\varphi)\rangle\), with a Poincaré series \(P_u\), is derived from a theta-integral identity, which is proved {{status:reconstruction}}.
- No statement of the code identifies the kernels or the pairing with theta kernels of the Weil representation.

So “theta lift” is a reading, and an apt one. The texts agree on the shape: a lift is a matrix of derivatives of theta series attached to pairs of lattices (see the sources). But the code does not prove that the chain is a chain of theta lifts in the sense of the Weil representation.

## Where this is in the book

- [The chain of theta lifts](#/book/c-chain): [[column-chain]], [[words-and-codes]], [[rank-scale-relation]].
- Background: [the Weil representation and the theta correspondence](#/book/c-bg-theta), [[global-theta-lift]], [[iterated-theta-lifts]], [[theta-towers-stable-range]]; [Howe duality and seesaw duality](#/book/w-bg), [[seesaw-duality]].
- The divisibility at each step: [the gain at inert primes](#/book/i-gain), [[valuation-estimate-inert]], [[divisibility-link-condition]].
- Heights adding along the chain: [heights of the period maps and the CM period](#/book/a-heights), [[period-map-height]].
- The seesaw and the ties traced above: [seesaw identities along the chain](#/book/w-seesaw), [[seesaw-along-chain]], [[bessel-identity]], [[theta-integral-agreement]]; [integral structures and the records](#/book/w-records), [[cm-point-theta-kernels]].
- The ideas in outline: [[iterated-lifts-multiplicity-idea]], [[seesaw-bessel-idea]]; for a general reader: [a chain of theta lifts in place of multiplicity](#/ideas-chain-slopes).

## Sources

- Kudla 1984 (seesaw dual reductive pairs); Rallis 1984 (towers of theta lifts).
- Announcement (alpoge-remark) p. 1 (a chain of about \(\sqrt X\) lifts imitating multiplicity), timeline items 8–10.
- Main-line paper (paper-adriazola-route) §1 and §10 (Rallis's tower as the nearest precedent; no precedent found for the chain), §4.5 (the gain of one lift in the code), §4.7 (the records and the seesaw identities).
- Zeta-case guide (paper-rubinstein-zeta) §I.7 (composed lifts add exponents; a lift as a matrix of derivatives of theta series attached to pairs of lattices).
- Code-map guide (paper-jaswal-zenodo) Table 1 (no reference for the integrality of the kernels, the near-orthogonality and the seesaw identities), §4.2 (a lift written as derivatives of theta functions).
- Archive (alpoge-lean-archive): `lift_formula`, `kerOpM`, `chainOpM` (the lift formula); `chain_into` (exponents add); `height_chain_atR` (heights add along the chain); `BesselId`, `MIstar2` (the Bessel identity and the theta-integral identity); `UnfAll`, `objOf_unf` (the unfolding map equals the jet operator by construction); `DcPtG`, `exists_readC`, whose field `pt` is proved by `face_pt`, whose proof we did not read; `besselId_of_joins`, `miStar2_at_realisation_alt`; `IsWeilDatumO` (the axiomatic Weil representation).
