## Statement

Let \(E\) be a CM field with maximal totally real subfield \(E^+\), and \(\eta\) the quadratic character of \(E/E^+\). The base data consist of the standard additive character \(\psi\) of \(\mathbb A_{E^+}/E^+\) and embeddings at the real places, subject to: \(E/E^+\) is unramified at all finite places; \(E\) contains some \(\sqrt{-D}\) with \(D\) a positive integer; at every place \(v\) of \(E^+\) inert in \(E\), \(v\nmid2\), \(Nv>3\), and \(\psi\) is unramified at \(v\). Let \(X\) be the \(n\)-dimensional Hermitian space over \(E\) with Gram matrix the identity (the standard definite space), \(W\) the \(d\)-dimensional skew-Hermitian space with Gram matrix \(\delta\cdot1_d\) (\(\delta\in E\), \(\bar\delta=-\delta\)), and \(\chi_X,\chi_W\) Hecke characters of \(E\) whose restrictions to \(\mathbb A_{E^+}^\times\) are \(\eta^n\) and \(\eta^d\) (the splitting characters of the Weil representation, [[weil-representation]]), with infinity types \(m_X,m_W\).

Theorem (existence of theta lifts between definite unitary groups, in the form of the code). Under these conditions, for every \(n\ge1\) and \(X\) there is \(d_0\) such that for every \(d\ge d_0\), every \(W,\chi_X,\chi_W\) as above, and every automorphic representation \(U\) of \(\mathrm U(X)\) whose highest weight \(\lambda_v\) at each real place \(v\) satisfies
\[
2\lambda_{v,k}\ge d+m_W(v)\qquad(1\le k\le n),
\]
there is an automorphic representation \(U'\) of \(\mathrm U(W)\) such that:

(i) at each real place \(v\), the highest weight \(\lambda'\) of \(U'\) satisfies
\[
2\lambda'_k=2\lambda_{v,k}-d-m_W(v)+n+m_X(v)\quad(k\le n),\qquad2\lambda'_k=n+m_X(v)\quad(n<k\le d);
\]

(ii) at each place \(v\) of \(E^+\) split in \(E\) (\(E_w\cong E^+_v\)), for any local components \(\tau,\tau'\) of \(U\) and \(U'\) at \(w\), there is a non-zero linear map \(\beta\) from the Schwartz space \(\mathcal S(M_{n\times d}(E^+_v))\) to the conjugate-linear maps \(\tau\to\tau'\) that turns the action of the Weil representation of the split dual pair \((\mathrm{GL}_n,\mathrm{GL}_d)\) (twisted by \(\chi_W^{-1},\chi_X\)) into the actions of \(\tau\) and \(\tau'\).

This is a non-vanishing statement: \(U'\) is in substance the global theta lift of \(U\); (i) is the correspondence for compact dual pairs at the real places, and (ii) says that \(\tau\) and \(\tau'\) are paired by the Weil representation of the split dual pair ([[local-theta-correspondence]]). It is not Howe duality: (ii) does not assert that \(\tau'\) is determined by \(\tau\), and nothing is asserted at the inert places.

### Place in the route

The theorem is used once on the route: to produce the two odd-rank enlargements of the subtraction principle ([[lg-construction-architecture]]). For even \(n\) the code takes \(t=2(d_0+n)+1\), lifts \(U\) to \(\mathrm U(n+t)\), chooses two pairs of splitting characters \((\chi_X,\chi_W)\) by a lemma on character pairs, and chooses \(m_W\) so that the weight condition holds; the Satake parameters of the two lifts at split places are those of \(U\) together with a family of auxiliary characters, and the two families are disjoint. It is a hypothesis of the theorems that construct the Galois representations, and it is proved in the code, so the final theorem does not depend on it as a hypothesis.

Non-vanishing occurs on the route in three forms, which should not be confused: this one, on the Galois side; the non-vanishing of the theta function of a lattice pair, whose single derivatives may vanish, on the side of divisibility ([[column-chain]]); and the non-vanishing of Poincaré series from the diagonal dominance of their Gram matrix, on the archimedean side ([[frame-theorem]]).

### The classical counterpart

In the stable range, global theta lifts are non-zero: this follows from the theory of theta towers, and also from the Rallis inner product formula and the doubling method, [[theta-towers-stable-range]], [[rallis-inner-product-formula]]. For two definite spaces, all finite places are in the stable range when \(d\ge2n+2\), and the condition at the real places is the weight condition, the inequality above. The \(d_0\) of the code is existential, and its relation to \(2n+2\) is not given.

### How far it has been traced

We checked the first layer of the proof: it is derived from two components, a package of tools and the compactness of stabilisers (through the existence of a height function). The package of tools collects: the full Siegel–Weil formula (obtained from the anisotropic case, the standard form, conjugation of frames, finite level and the compactness of stabilisers), the continuation of Eisenstein series, the Siegel–Weil sections on the doubled group obtained from tensor products of Schwartz functions through the doubled Weil representation (exponent \((d-n)/2\)), the doubling method, the compactness of stabilisers and quotients (Siegel sets, finite volume, unimodularity), the basic properties of theta functions, polynomials in the Schrödinger model, unfolding, the existence of Weil models in towers, split models, the invariance of the vacuum vector, the action of the local Weil representation on Schwartz spaces (well defined, unique and smooth), and the lifting of Lie algebras at the real places. The proofs below the components of the package and the compactness of stabilisers have not been traced {{status:unverified}}.

## Examples

The weight formula. \(n=2\), \(d=5\), \(m_X=0\), \(m_W=1\), \(\lambda=(6,4)\). The condition \(2\lambda_k\ge d+m_W=6\) holds (\(12\ge6\), \(8\ge6\)). By (i), \(2\lambda'_1=12-6+2=8\), \(2\lambda'_2=8-6+2=4\), and the remaining \(2\lambda'_k=2\), so \(\lambda'=(4,2,1,1,1)\), a dominant weight of \(\mathrm U(5)\). If \(d\) is replaced by \(9\), the condition becomes \(2\lambda_k\ge10\), which \(\lambda=(6,4)\) no longer satisfies: for a fixed \(U\), the larger \(d\), the larger the weights needed, which is why the code chooses \(m_W\) at the same time.

An example of ranks. If \(n=2\) and \(d_0=10\), then \(t=2(10+2)+1=25\), and both enlargements live on \(\mathrm U(27)\), of odd rank.

## Role in this problem

On this route, theta lifts take the place that endoscopic transfer has in the classical routes: Galois representations of even rank are obtained from odd rank by two theta lifts and a subtraction. They are not the same thing as the theta lifts of the chain: whether the steps of the chain are theta lifts of a Weil representation is the condition (W), see [[column-chain]]; the theta lifts here are written in the code explicitly through the Weil representation.

## Sources

- Non-vanishing in the stable range: Rallis 1984; Li 1992. The correspondence for compact dual pairs: Kashiwara–Vergne 1978. Howe duality: Howe 1989; Waldspurger 1990; Gan–Takeda 2016.
- paper-jaswal-zenodo §5.3 (the theta lift statement: for an automorphic representation of the standard definite \(\mathrm U(n)\) and every \(d\) beyond a threshold, one of \(\mathrm U(d)\) with the weights of a theta lift and, at each split place, local components linked by a non-zero map from the Weil representation).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean` (`UpperTheory.TP.TLiftK`: the statement); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/TLiftK.lean` (`UpperTheory.TP.K.tLiftK`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/TPGHolds.lean` (line 39 `tools_holds_k`; line 58 `tLift_holds_k := tLift_of_tools_k tools_holds_k (hgtEx_of_k stab2Cpt_k)`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/GalTPDefs.lean` (`Tools_k`, `TLift_k`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/TPGTop.lean` (`tLift_of_tools_k`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/Stab2CptK.lean` (`stab2Cpt_k`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/ThetaKernels/ThkBaseHgtInt.lean` (`hgtEx_of_k`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/SchurStep.lean` (`IsLift`, `IsLiftWt`, `LocPair`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/SplitStab.lean` (`GoodK`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/TwoUpOKOfSteps.lean` (`twoUpOK_of_steps`).
