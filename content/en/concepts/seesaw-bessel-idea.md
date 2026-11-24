## Content

The two ends of the chain do different things. In the route's construction, divisibility is obtained at the first lift of the chain, while the lattices \(N_u\) and the period pairings \(B_u\) compared by the accounting are defined through the periods at the last lift. What connects the two ends is a family of seesaw identities.

First the periods. Let \(U(V)\) be a unitary group, \(V'\subset V\) a subspace of codimension \(1\), and \(H\subset U(V)\) the corresponding subgroup. The **Bessel period** of a form \(\varphi\) along \(H\) against a form \(F\) is the integral of \(\varphi\cdot\overline F\) over \([H]\) ([[bessel-periods]]). For totally definite groups \([H]\) is a finite set of lattice classes, and the integral is a finite sum with weights \(1/|\mathrm{Aut}|\); there are no analytic period integrals anywhere in the tower. On each pair of irreducible representations such a period is unique up to a constant, because of the multiplicity one of the branching law:

Proposition (branching). For \(U(n)\subset U(n+1)\), the space of intertwiners between two irreducible representations is one-dimensional if their highest weights interlace, and zero otherwise {{status:classical}}.

So "equal up to a non-zero constant" is the natural form of the identities here.

Then the seesaw. If \(G\subset H\) and \(H'\subset G'\) form two dual pairs, the theta correspondence satisfies \(\langle\theta(f),g\rangle_{H'}=\langle f,\theta(g)\rangle_G\): a period of one lift equals a period of another lift ([[seesaw-duality]]). Applying this repeatedly along the chain, the route asserts:

The image \(\Theta_m\circ\dots\circ\Theta_1(\varphi)\) of a form \(\varphi\) under all \(m\) lifts of the chain is called its **column**.

Claim (seesaw along the chain). The Bessel period of a column at the top of the chain can be written as an iterated integral of the periods along the successive steps of the chain, up to a non-zero constant given explicitly by local data; and this period does not depend on the Hecke characters used for twisting.

The independence of the Hecke characters is useful. At the places where the local type is twisted, the lattices lose integrality; one may twist by different characters without changing the period, so that only the part of the denominators that twisting cannot remove needs separate control, and that part is measured by the Tate–Shafarevich groups of the next section.

There is a point of care here. On the side of the divisibility, a lift is a matrix of derivatives at the origin of the theta functions of pairs of lattices; the side of the periods, where \(N_u\) and \(B_u\) are defined, uses a Weil representation given by axioms, whose existence has a formal proof, with theta kernels, theta integrals and Bessel periods. The two sides are connected by the "tied-chain conditions": the map of the chain is by definition the derivative operator of the same theta function, and the pairing \(B_u\) is a constant multiple of an inner product with a Poincaré series, derived from an identity of theta integrals that has been proved. But the kernels or the pairing on the divisibility side have not been proved to agree with theta kernels of the Weil representation. Reading the chain as classical theta lifts is an interpretation, and every use of that identification should be read as a conditional statement.

## Examples

The branching law can be counted in small cases. The representation of \(U(3)\) with highest weight \((2,1,0)\) has dimension \(8\) (it is the adjoint representation). The interlacing condition \(2\ge\mu_1\ge1\ge\mu_2\ge0\) gives four highest weights of \(U(2)\), namely \((2,1)\), \((2,0)\), \((1,1)\), \((1,0)\), of dimensions \(\mu_1-\mu_2+1=2,3,1,2\), with sum \(8\). On restriction to \(U(2)\) each irreducible constituent occurs exactly once, so for each constituent the \(U(2)\)-invariant bilinear functional is unique up to a constant: the smallest example of the uniqueness of Bessel periods.

On totally definite groups periods are finite sums. If \([H]\) consists of two lattice classes \(L_1,L_2\) with automorphism groups of orders \(|\mathrm{Aut}(L_1)|\) and \(|\mathrm{Aut}(L_2)|\), the period is \(\varphi(L_1)\overline{F(L_1)}/|\mathrm{Aut}(L_1)|+\varphi(L_2)\overline{F(L_2)}/|\mathrm{Aut}(L_2)|\), and the total weight \(\sum_i1/|\mathrm{Aut}(L_i)|\) is the mass of the Siegel mass formula ([[siegel-mass-formula]]).

## Role in this problem

The seesaw identities along the chain, the proportionality of theta integrals and the Bessel identity are in the chapter [seesaw identities along the chain](#/book/w-seesaw); the background on the Weil representation and seesaw duality in [Howe duality and seesaw duality](#/book/w-bg); integral structures and records in [integral structures and the records](#/book/w-records). In the accounting, the integrality of the pairing \(B_u\) and its averaged slope inequality are (A3), and the seesaw identities are the reason why (A3) and the divisibility (A1), (A2) can be compared on the same lattices ([[seesaw-along-chain]], [[bessel-identity]]).

## Sources

- Kudla 1984 (seesaw dual pairs); Rallis 1984 (towers of theta lifts); Gan–Gross–Prasad 2012 (Bessel periods and multiplicity one); the branching law after Weyl and Goodman–Wallach 2009.
- paper-rubinstein-zeta §I.7 ("Denominators": the period does not depend on the twisting characters), §I.9, item 12 of the table.
- paper-adriazola-route §4.7 (periods on totally definite groups are finite sums; records and seesaw identities).
- paper-jaswal-zenodo §4, §4.3, Table 1 (proportionality of theta integrals, no reference), Table 3, item 7 (`comult_unitary`).
- alpoge-remark, items 7 and 12 of the timeline.
- alpoge-lean-archive: `src/Development/AbelianVarietyTheory/Proofs/FoundationProofs/BranchesAlongOfIrreducible.lean` (`comult_unitary`, the branching law); `src/Development/AbelianVarietyTheory/Statements/HeckeThetaIntegrals/ThetaIntegralsAgree.lean` (`ThetaIntegralsAgree`).
