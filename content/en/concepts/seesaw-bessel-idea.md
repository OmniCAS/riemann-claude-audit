## Content

**What the announcement says.** Item 12 of the timeline on pages 3–4 of the announcement (dated 11/15) is a single sentence: by seesaw, the period of the iterated lift is a Bessel period independent of the Hecke characters; the name Rallis follows. The announcement gives neither a statement nor a proof {{status:unverified}}. Below we first explain the classical mathematics in that sentence and then say what the development actually contains.

**Theta lifts.** Let \(W\) be a symplectic space over a number field \(F\) and \((G,G')\) a [[reductive-dual-pairs|reductive dual pair]] in \(\operatorname{Sp}(W)\). The [[weil-representation|Weil representation]] turns a Schwartz function \(\phi\) into a theta kernel \(\theta_\phi(g,g')\) on \(G(\mathbb A)\times G'(\mathbb A)\). The [[global-theta-lift|global theta lift]] of an automorphic form \(f\) on \(G'\) is
\[
\theta(f)(g)=\int_{[G']}\theta_\phi(g,g')\,f(g')\,dg',\qquad [G']=G'(F)\backslash G'(\mathbb A).
\]

**The seesaw principle.** Let \((G,G')\) and \((H,H')\) be two dual pairs in the same \(\operatorname{Sp}(W)\) with \(H\subset G\) and \(G'\subset H'\). Drawn as two crossing edges (\(G\) above \(H\), \(H'\) above \(G'\)) they look like a seesaw, hence the name. For \(f\) on \(G'\) and \(g\) on \(H\), let \(\theta(g)(g')=\int_{[H]}\theta_\phi(h,g')\,g(h)\,dh\) be the lift of \(g\) from \(H\) to \(H'\). Integrating the same kernel, restricted to \(H\times G'\), in the two orders gives (assuming absolute convergence)
\[
\int_{[H]}\theta(f)(h)\,g(h)\,dh=\int_{[H]}\int_{[G']}\theta_\phi(h,g')\,f(g')\,g(h)\,dg'\,dh=\int_{[G']}f(g')\,\theta(g)(g')\,dg' .
\]
The left side is a period of a form on the big group \(G\) along the subgroup \(H\), the right side a period on \(G'\): one period has been traded for another ([[seesaw-duality]]). The proof is just Fubini; the real difficulties are convergence and recognising the restricted kernel.

**Bessel periods.** For unitary groups \(U(W)\subset U(V)\) with \(V=W\oplus W^\perp\) and \(\dim W^\perp=2r+1\), the Bessel subgroup is the semidirect product of \(U(W)\) with a unipotent radical \(N\). The [[bessel-periods|Bessel period]] of \(\varphi\) on \(U(V)\) and \(\varphi'\) on \(U(W)\) is
\[
\mathcal B(\varphi,\varphi')=\int_{[U(W)]}\int_{[N]}\varphi(nh)\,\varphi'(h)\,\psi_N(n)^{-1}\,dn\,dh ,
\]
with \(\psi_N\) a generic character of \(N\); for \(r=0\) it is simply \(\int_{[U(W)]}\varphi(h)\varphi'(h)\,dh\) ([[periods-ggp]]).

**What the sentence means.** Apply seesaw step by step along the chain \(U(X_0)\to U(X_1)\to\cdots\to U(X_m)\) ([[iterated-theta-lifts]]): each use moves the Bessel period at the top of the chain one level down, and after \(m\) steps it becomes an iterated integral of column periods of the base data; the twist by a Hecke character \(\mu_j\) at each step contributes only a non-zero constant. Rallis's towers and inner product formula ([[theta-towers-stable-range]], [[rallis-inner-product-formula]]) are the closest classical precedent for lifting repeatedly.

**What the development contains.**

- The archive defines `BesselId D`: the stored pairings \(B_u\) take rational values (`BuRational`), and there are an isometry \(V\) common to all words \(u\), an isometry \(U_u\) for each \(u\) and non-zero constants \(a_u\) with \(B_u(\varphi,F)=a_u\,\mathrm{bes}_S(U_u\varphi,VF)\) ([[bessel-identity]]) {{status:code-review}}. It is the fourth conjunct of the divisibility link condition `LinkDIV_at` ([[divisibility-link-condition]]) {{status:code-review}}.
- The archive also has seesaw declarations along the whole chain. The type of `GlobalTheory.Unf.unfoldings_of_chain` is a conjunction of eight propositions, `UnfBF D ∧ EvalBF D ∧ UnfFB D ∧ DoubleStep D ∧ LastLaw D ∧ IT D ∧ ContrLaw D ∧ SeeLast D`, each supplied by a theorem named after Bessel periods, Fourier–Jacobi periods or theta identities (the last one is `lastSeeSaw_thetaIdentity`); `GlobalTheory.RowChain.iter_colPer` uses it {{status:code-review}}. Reading it as "the Bessel period of the iterated lift equals an iterated integral of column periods" is the reading of the code-map guide and the main-line paper, which we have not checked line by line {{status:unverified}}.
- Whether these declarations lie in the dependency cone of the five final theorems is not yet confirmed {{status:unverified}}. So the statement "the code has no such statement" is inaccurate: the statement is there, whether it carries weight is open ([[seesaw-statement-question]]).
- The order that the main-line paper reconstructs from the Lean text is: the Hilbert–Schmidt bounds `LinkS` for Poincaré series, their non-vanishing `PuNZ`, the identity of theta integrals `MIstar2` (the seesaw), `BesselId`, and finally `LinkDIV` and `FrameF`, without cycles; the seesaw value is computed by six exact identities, each step contributing a constant \(c_V(j)\); the harmonic analysis at finite places behind it is an internal package not yet read ([[package-pc4-finite-place-seesaw]]) {{status:unverified}}.
- "Independent of the Hecke characters": the code-map guide reports that the archive states independence of the tuple \(\mu\) of characters as a condition that is not on the route; the route uses a weaker statement, that the relevant constants are units at the designated places (`MIUnit2`) {{status:unverified}}.

## Intuition

The lattices \(N_u\) and pairings \(B_u\) of the chain are defined through the periods of the **last** lift, while divisibility is proved at the **first** lift. Seesaw connects the two ends: linear relations between periods can be carried from the top of the chain to the bottom. The Bessel identity says that after carrying them down they differ only by isometries and non-zero constants, so the slopes of the lattices at the two ends can be compared directly.

Independence of the Hecke characters is what makes gluing possible: item 15 of the announcement glues an integral structure across Hecke characters. If the periods depended on the characters in an uncontrolled way, the lattices for different characters could not be put into one integral structure.

In the definite case an integral over \([G]\) is a weighted sum over finitely many lattice classes, and seesaw is a finite double sum summed in the other order.

## Examples

**The kernel factorises.** Let \(V=V_1\oplus V_2\) be positive definite quadratic spaces; the dual pairs \((O(V),\mathrm{SL}_2)\) and \((O(V_1)\times O(V_2),\mathrm{SL}_2\times\mathrm{SL}_2)\) form a seesaw. The Weil representation of \(V\) is the tensor product of those of \(V_1\) and \(V_2\), so on the diagonal \(\mathrm{SL}_2\) the theta kernel factorises; for the constant form this is the product formula \(\theta_{L_1\oplus L_2}=\theta_{L_1}\theta_{L_2}\) for theta series ([[theta-series]]). For \(\mathbb Z^2=\mathbb Z\oplus\mathbb Z\), with \(r_k(n)\) the number of ways of writing \(n\) as a sum of \(k\) squares,
\[
r_2(5)=\sum_{a+b=5}r_1(a)\,r_1(b)=r_1(1)r_1(4)+r_1(4)r_1(1)=2\cdot2+2\cdot2=8 ,
\]
in agreement with the 8 points \((\pm1,\pm2)\), \((\pm2,\pm1)\) counted directly.

**The finite sum in the definite case.** Suppose one side has two lattice classes with automorphism groups of orders 2 and 4 (weights \(w=(\tfrac12,\tfrac14)\)), the other side two classes with weights \(v=(1,\tfrac13)\), and the restricted kernel is the matrix \(K=\begin{pmatrix}1&3\\2&0\end{pmatrix}\). Take \(f=(1,-1)\) and \(g=(2,1)\). Then
\[
\theta(f)=\Bigl(\tfrac12\cdot1-\tfrac14\cdot2,\ \tfrac12\cdot3\Bigr)=\bigl(0,\tfrac32\bigr),\qquad \langle\theta(f),g\rangle_v=1\cdot0\cdot2+\tfrac13\cdot\tfrac32\cdot1=\tfrac12 ;
\]
\[
\theta(g)=\bigl(1\cdot2+\tfrac13\cdot3,\ 2\cdot2\bigr)=(3,4),\qquad \langle f,\theta(g)\rangle_w=\tfrac12\cdot3-\tfrac14\cdot4=\tfrac12 .
\]
Both sides equal \(\sum_{i,j}w_iv_jK_{ij}f_ig_j\). The weights \(1/|\mathrm{Aut}|\) are those of the Siegel mass formula, and the archive's one-step operator has exactly the shape of such a weighted sum. The substance lies in proving that the restricted kernel along the chain really is such a matrix and in computing it; that is what the six identities do.

## Role in this problem

- **Place.** The starting point of the chapter [Seesaw identities along the chain](#/book/w-seesaw) of Part VII; the corresponding theorem is [[seesaw-along-chain]].
- **What it connects.** The archimedean side (Part V) proves Hilbert–Schmidt bounds for the Gram operators of Poincaré series; `BesselId` carries these bounds over to the maps \(B_u\) in `LinkDIV` and `FrameF`. In the main-line paper's reconstruction this is the only channel through which the bounds of Part V enter the divisibility inequality {{status:unverified}}. The divisibility inequality and its upstream construction are load-bearing point (B) ([[load-bearing-b-divisibility]]) {{status:unverified}}.
- **Old and new.** Seesaw identities for a single step are classical; for the version along the whole chain, with chain length \(m\approx\sqrt x\), the code-map guide knows no reference {{status:unverified}}.

## Common pitfalls

- **"Bessel period" is not a Bessel function.** Bessel here means a period in the sense of Gan–Gross–Prasad (an integral along a Bessel subgroup). The archimedean side also uses Bessel transforms on the unitary group; same name, different objects.
- **Thinking that the code has no seesaw.** The declarations `unfoldings_of_chain` and `iter_colPer` are in the archive; what is not settled is whether they lie in the dependency cone of the final theorems {{status:unverified}}.
- **Thinking that seesaw itself is a new theorem.** The seesaw principle is Fubini plus the identification of the restricted kernel; what is new is the bookkeeping along the chain and the constants.
- **Thinking that "independent of the Hecke characters" appears on the route in this form.** According to the code-map guide, the route uses a weaker unit statement {{status:unverified}}.

## Sources

- Announcement (alpoge-remark), timeline on pp. 3–4, item 12 (seesaw, Bessel period, Rallis) and item 15 (gluing an integral structure across Hecke characters).
- Main-line paper (paper-adriazola-route) §1 (Kudla's seesaw and Rallis's towers as precedents), §1.2 (records built from seesaw identities for theta integrals on definite unitary groups), §4.2 (`BesselId` identifies a period with a Bessel period), §4.6 (the order `LinkS`, `PuNZ`, `MIstar2`, `BesselId`, `LinkDIV`, `FrameF`), §4.7 (seesaw value, six identities, the constant \(c_V\), the finite-place seesaw package), §11 (list of internal packages).
- Code-map guide (paper-jaswal-zenodo) §4.3 (one lift and the seesaw; `unfoldings_of_chain`, `iter_colPer`, `lastSeeSaw_thetaIdentity`, `MIUnit2`), Table 1 (seesaw identities along the whole chain: no reference), Table 3 (correspondence of step 12 of the announcement).
- Zeta-case guide (paper-rubinstein-zeta) §I.9 (dictionary with the announcement; step 12 corresponds to §I.7, "Denominators").
- S. S. Kudla, Seesaw dual reductive pairs, 1984; S. Rallis, On the Howe duality conjecture, 1984, and Rallis 1987 (inner product formula); W. T. Gan, B. H. Gross, D. Prasad, Astérisque 346, 2012 (Bessel periods).
- Archive: `src/Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`Formalism.MainNotions.BesselId`, `LinkDIV_at`); `src/Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/UnfoldingsOfChain.lean` (`GlobalTheory.Unf.unfoldings_of_chain`); `src/Development/AbelianVarietyTheory/Proofs/TwistedOperators/QEqColPer.lean` (`GlobalTheory.RowChain.iter_colPer`); `src/Formalism/LocalToGlobal/IndefiniteReal/IsometricPeriodsOfUnitHypotheses.lean` (`MIstar2`).
- How the texts differ on this item: appendix C (the texts compared) of `paper/` in this repository.
