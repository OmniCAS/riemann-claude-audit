## Statement

A guide that gives the location in the code step by step lists ten statements of the chain for which its author knows no reference: they have proofs in the archive and no counterpart in the published literature. It is the best single list of where the new mathematics is. Below, in the order of the original table, are the exact statement of each, where the route uses it, and the page of this book that treats it; the notation is that of those pages. Each is a theorem in the code, and what is written here is its statement; except for item 1, the book has no complete written proof of them.

### 1. "Divisibility at most size" on a 2-power cyclotomic tower, turned into a bound for smoothed prime sums

The Galois group of the host field is \(\mathcal G=(\mathbb Z/2)^2\times H\) with \(|H|\) a large power of \(2\). This item is two steps together. One is the balance identity: under the host facts, for any constants \(\ell(\psi)\), any \(a>0\), \(t\in H\) and \(w\colon\Phi\to(0,\infty)\),
\[
\mathrm{ASK}(a,t,w)-\mathrm{MAIN}(a,w)=\mathrm{De}(a,t,w).
\]
The other is the passage to a point: under the host conditions and the core hypotheses (K1)–(K8) there is an \(x_1\) independent of the host such that for \(x\ge x_1\)
\[
G_{\operatorname{cyc}\psi_0}(x)\le x^{1/2+(e_D+e_L+7)\varepsilon}.
\]
The route uses it to obtain the one-sided window bound for \(G_\psi\), from which the windowed Landau criterion excludes zeros. See [[balance-identity]], [[core-inequality]] and [[window-inequality-at-point]]; what the guide finds without reference is the deduction as a whole, while the individual lemmas are elementary.

### 2. Proportionality of theta integrals on a unitary group that is not quasi-split

Let \(V\), \(V'\), \(W\) be Hermitian and skew-Hermitian spaces of ranks \(a\), \(a'\), \(a+a'\) with signatures \((a-p,p)\), \((q,a'-q)\), \((a+a'-p-q,p+q)\), with \(a'<a\), \(a+a'\) even, \(2(p+q)+1<a'\) and \(2(p+q)+1<\tfrac{a-a'}2\). Then there is a unique \(c\ne0\) with \(I(\Phi)=c\,I'(\Phi')\) for all matching Schwartz functions, both sides being functions on \(U(W)(\mathbb A)\); when a hyperbolic plane is removed from \(V'\) and \(W\), the constants satisfy \(c\cdot L^{S_0}\bigl(\tfrac{a-b}2,\nu\bigr)=u\cdot c_1\). The route uses it in the construction of the records to compare theta integrals coming from two spaces; it enters the inputs of the final theorem through a statement of local matching. See [[theta-integral-agreement]].

### 3. Seesaw identities along the whole chain

For the theta chain on the records side, a continuous automorphic form \(F\) at level \(m\) and a form \(\varphi\) on the Bessel subgroup at level \(0\), the iterated integral of the column periods of \(F\) along the chain equals the Bessel period of the descended form:
\[
\operatorname{Iter}\bigl(\operatorname{colPer}(F,\varphi)\bigr)=\mathcal P_B\bigl(\operatorname{down}(F),\varphi\bigr),
\]
and a linear relation between periods at level \(m\) is transported to the same relation between Bessel periods at level \(0\). The route uses the first to write the Bessel period of the iterated lift as an iterated integral of column periods, and the second to transport relations from the top of the chain to the bottom. See [[seesaw-along-chain]].

### 4. Integrality of the corrected theta kernels at inert primes

Let \(p\ge5\) be inert in \(K\). On a Frobenius orbit, the kernel of the lift from level \(j\) to level \(j+1\) can be written \(\Theta=\exp(-\Upsilon)\,U\), where \(U\) has \(p\)-integral coefficients and \(\Upsilon\) is given by coboundary pairings on the formal group; in the parameter whose logarithm is \(\sum_jx^{p^{2j}}/p^j\) the pairing has a normal form with odd shifts only. The statement asserts this for CM fields of any degree and at every level of the chain; the case of one curve and one variable is known. The route uses it to prove that the actual periods are divisible by the ideals of the lattices, that is, the divisibility link condition with kernels. See [[theta-kernel-integrality-inert]].

### 5. Near-orthogonality between different chains of lifts (Theorem S)

There is an \(x_0\) such that for \(x\ge x_0\) and every member at scale \(x\) there are \(\eta_0,\eta_1,\sqrt{e_0}\le\exp(-x^{\varepsilon/8})\) with the following property: if every word satisfies \(C_0^{-1}\le d_u\Gamma_P^2/D_\ast\le C_0\), then
\[
\|K_{uu'}\|_{\mathrm{HS}}^2\le(1+\eta_0)\frac{d_ud_{u'}}{D_\ast}\ (u\ne u'),\qquad \|K_{uu}-1\|_{\mathrm{HS}}^2\le e_0\,d_u,\qquad D\le(1+\eta_1)D_\ast ,
\]
the degenerate orbits having been removed. The route uses it as the link condition (LS), which gives the hypotheses of the frame theorem. See [[near-orthogonality-theorem-s]].

### 6. A bound for the cost of all \(m\) lifts of a word

Each term of the orbital expansion of the kernel of a word with itself has a "point". For every finite set \(S\) of points of generic terms with non-zero invariant and non-zero vector, and every integer \(A\ge0\),
\[
\sum_{\gamma\in S}\mathrm{wt}(\gamma)\,n(\gamma)\bigl(N_G(\gamma)N_D(\gamma)\bigr)^{A(r_S+1)^2}J(\gamma)\le b^{C_Bm^5f}\,I_{\mathrm{re}},
\]
with \(C_B\ge0\) depending only on \(A\) and a few fixed constants; the quantities on the left are explicit products over the infinite places, and \(J(\gamma)\) is the squared Hilbert–Schmidt norm of an operator attached to \(\gamma\). The route uses it to bound the diagonal term of each word in near-orthogonality; its factor \(m^5\) is one source of the \(m^5\) in the constant \(\Gamma_P\). See [[near-orthogonality-theorem-s]].

### 7. The loss of integrality at the twisted places bounded by lengths of \(\text{Ш}\)

For the families of the construction there are constants \(C,x_0\) such that for \(x\ge x_0\), every member satisfying the finiteness condition and every lift \(j\), whenever the series \(V=\sum_\ell\log\ell\sum_{1\le e<t}\operatorname{len}\text{Ш}_\ell(E,e)\) converges, the weighted loss satisfies
\[
\bar\eta_j\le d_{Z,0}(j)\Bigl(C\bigl(f\,m\,b\,L^2+N_c(\log x)^2\bigr)+V\Bigr).
\]
This is the link condition (LN). The route combines it with the \(\text{Ш}\) window bound to obtain the defect bound, which enters the divisibility link condition. See [[loss-at-twisted-places]].

### 8. A lower bound for mean heights in signature \((p,q)\)

For \(q\ge1\), \(p\ge2q+1\), at most \(4f(p+q)^2\) bad primes, weights \(u\) with gaps and a prime cutoff \(B\ge128\) large relative to \(u\),
\[
\frac1{\#\mathrm{Comp}}\sum_c\widehat h_{B,c}(u)\ge-C\Bigl[\Bigl(\log(B\operatorname{rd}_E)+\Bigl|\frac{L'}L(1,\chi_{-d})\Bigr|\Bigr)\ell^1(u)+q\,\mathrm{spread}(u)\Bigr],
\]
with \(C\) independent of the field, the level and the weight. For \(q=1\) there are exact formulas; what has no reference is the case \(q\ge2\). The route uses it to obtain the covolume bound for lattices of cusp forms. See [[cusp-form-covolume-bound]].

### 9. A bound for plus parts polynomial in the modulus and the twist

For every number field \(K\) there are constants \(c_5,A\) such that, for \(e\), \(N\), a subgroup \(H\subseteq(\mathbb Z/N)^\times\), two distinct primes \(p,p'\) not dividing \(30N|d_K|\), and every finite set \(L\) of primes satisfying the conditions of case I,
\[
\sum_{\ell\in L}\log\ell\sum_{\ker\eta=H}V(e,\eta)\le2c_5\,\varphi\bigl([(\mathbb Z/N)^\times:H]\bigr)\,(N(e+1))^A\,(\log p+\log p').
\]
Grouping the characters by kernel, the route obtains from it the count (CI) of the plus parts, the main case of the plus parts in the \(\text{Ш}\) window bound. See [[one-character-congruence-oc]] and [[plus-part-bound-p]].

### 10. Effective finiteness of \(H^2\)

There is an absolute constant \(C_K\) such that for every prime \(\ell\), every totally complex field \(L\) containing \(\mu_\ell\) (\(\mu_4\) if \(\ell=2\)) and every \(e\ge1\),
\[
\log\#H^2\bigl(G_{L,S_\ell},\mathbb Z_\ell(e+1)\bigr)\le(2|d_L|)^{(2e[L:\mathbb Q])^{C_K}} .
\]
Since \(\mu_\ell\subset L\), it concerns only \(\ell\le[L:\mathbb Q]+1\), exactly the range of small primes that the known effective bounds do not cover. The route uses it for the windows of the \(\text{Ш}\) window bound and for the counts I, II, III and V of the plus parts. See [[effective-finiteness-k]].

## Evidence and scope

| Item | Declaration in the code | Used by the route for | Page of this book | Status in the book |
|---|---|---|---|---|
| 1 | `ch_balance`, `core_gm` | the window bound for \(G_\psi\) | [[balance-identity]], [[window-inequality-at-point]] | complete proof in the book, with (K1)–(K8) as hypotheses |
| 2 | `ThetaIntegralsAgree` | comparing two theta integrals in the records | [[theta-integral-agreement]] | not traced |
| 3 | `unfoldings_of_chain`, `iter_colPer`, `MainX` | iterated periods and the transport of relations | [[seesaw-along-chain]] | text reconstruction, stopping at PC-4 |
| 4 | `IntInert` | the divisibility link condition with kernels | [[theta-kernel-integrality-inert]] | not traced |
| 5 | `TheoremSSelected` | the link condition (LS) | [[near-orthogonality-theorem-s]] | not traced, stopping at PC-5 |
| 6 | `StepThmBG` | the diagonal term of near-orthogonality | [[near-orthogonality-theorem-s]] | statement read only |
| 7 | `LinkN` | the defect bound and the divisibility link condition | [[loss-at-twisted-places]] | text reconstruction, stopping at PC-3 |
| 8 | `VolumeTheoremX` | the covolume bound | [[cusp-form-covolume-bound]] | not traced, stopping at PC-1 and PC-2 |
| 9 | `CorGK` | the count (CI) of the plus parts | [[one-character-congruence-oc]] | not traced |
| 10 | `lemmaK` | the windows of the \(\text{Ш}\) window bound and the counts of the plus parts | [[effective-finiteness-k]] | not traced |

The book found all the declarations of the ten items in the archive and read their statements on the respective pages. For item 6 it also checked where the statement is used: it is a hypothesis of the derivation of the main term of the rows, on the side of near-orthogonality, not of the height of the period map. "No reference" is the guide author's judgment; the book did no literature search of its own. For item 1 the individual lemmas are elementary, and what the guide finds without precedent is the whole deduction.

Besides these ten, the end-to-end reconstruction says that for three ideas it found no precedent: the chain of theta lifts as a substitute for multiplicity ([[iterated-lifts-multiplicity-idea]]; it names the study of towers of theta lifts as the closest precedent), the choice of its length \(m\approx x^{1/2}\), which balances the errors \(x/m\) and \(m\) ([[three-error-shapes]]), and the weak form of Vandiver's conjecture ([[vandiver-weakening-idea]]). The guide to the case of \(\zeta\) also marks some further statements of the Galois-cohomology step as possibly new, provisionally, and says that it made no literature search.

## Role in this problem

If the route holds, its new mathematics lies mainly in these ten statements and the three ideas above; the rest is classical, or special cases and variants of classical results ([[argument-architecture]]). They are also where verification is most needed: each needs a conventional mathematical proof, compared with the formal one and refereed ([[open-questions]]). Of the ten, only item 1 has a complete proof in the book; the proofs of items 3, 5, 7 and 8 stop at unread internal packages ([[internal-packages-overview]]).

## Sources

- paper-jaswal-zenodo Table 1 (the ten statements, their declarations and uses), Remark 3.7 (item 1: the deduction as a whole has no reference), §§4.3–4.5, §5, §5.2 (the statements), §4.5 (the statement of item 6 and its role in the diagonal term).
- The three ideas without precedent: paper-adriazola-route §1, the last paragraph of the introduction; it names the study of towers of lifts (Rallis 1984) as the closest precedent. The statements of the Galois-cohomology step marked provisionally as new: paper-rubinstein-zeta §III.9.
- Archive (alpoge-lean-archive): `Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/ChBalance.lean`; `Development/AutomorphicArithmetic/PrimitiveCosets/CoreGm.lean`; `Development/AbelianVarietyTheory/BlockTheory/DivisorBase/WeilTensorModels.lean`; `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean`; `Development/AbelianVarietyTheory/Proofs/TwistedOperators/QEqColPer.lean`; `Development/AbelianVarietyTheory/Definitions/LatticeFrames/ValLastX.lean`; `Formalism/LocalToGlobal/InertKernelTheory/StatementInt.lean`; `Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/ThmSOwn.lean`; `Formalism/LocalToGlobal/SiegelLatticeTheory/FlagStabilizerTensors/RootLatticeThresholds/BDataOf.lean` (`StepThmBG`) and `Development/AbelianVarietyTheory/Proofs/FlagMeasures/RowMainEqPOfSiegelWeilConstants.lean` (its use); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkN`); `Development/AutomorphicSpectrum/Statements/TowerExistence/GoodTowerExistsX.lean`; `Development/AutomorphicArithmetic/AutomorphicVarieties/UnitaryThreeGroups/KatoUse.lean`; `Development/AutomorphicArithmetic/AutomorphicVarieties/ModularityArgument/ClassCounting/LemmaKOfLitN.lean`.
