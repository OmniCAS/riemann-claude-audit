## Statement

This page is about the \(\ell\)-adic interpolation in the construction of the weak local–global statement (LG): lacunary congruences (Lac), the congruence statement (Cong), the limit statement (Lim) and closedness (Cl). Among the seven stages their places are \((\mathrm{Lac})\Rightarrow(\mathrm{Cong})\) and \((\mathrm{Init})\wedge(\mathrm{Cong})\Rightarrow(\mathrm{Lim})\), while (Cl) enters (Core) together with (Lim) ([[lg-construction-architecture]]). The notation is that of [[geometric-statement-geo]]: \(U\) is an automorphic representation of a definite unitary group \(U_a\), and \(w_0,v'\) are two split places above \(\ell\) that are apart.

### (Lac): lacunary congruences

**(Lac)**: let \(K\) be a level away from \(w_0\) containing the maximal compact subgroup at \(v'\), \(K_v\) an open subgroup at \(v'\), \(\lambda\) a weight, and \((t_j)\) a family of integral Hecke operators supported away from \(w_0,v'\). Then for every automorphic representation \(U\) of level \(K\cap K_v\) and weight \(\lambda\), the vector of Hecke eigenvalues of \(U\) is an \(\ell\)-adic limit (in the sense of polynomial approximation) of the eigenvalue vectors of automorphic representations \(U'\) of level \(K\), whose weight differs from \(\lambda\) only at the embeddings above \(v'\) and is lacunary at some embedding \(\tau_0\) above \(v'\). In short: every eigensystem is an \(\ell\)-adic limit of eigensystems of the same level and lacunary weight, the weight changing only at \(v'\).

### (Cong): the congruence statement

**(Cong)**: let \(a\) be odd and \(U\) automorphic outside a finite set \(T\) of non-split places. Then \(U\) has a level (the maximal compact subgroup at the split places apart from \(w_0,v'\) where \(U\) is spherical) such that, for a finite set \(Z\) of auxiliary split places and a finite set \(W\) of split places above \(\ell\), there are non-zero constants \(c(w,n)\) such that for every set of local Hecke operators at this level the vector
\[
\Bigl(\text{Hecke eigenvalues of }U,\ \ c(w,n)\sum_i\beta_{w,i}^{\,n}\ (w\in W,\ n\in\mathbb Z)\Bigr)
\]
is an \(\ell\)-adic limit of the corresponding vectors of \(U'\) of the same level that are automorphic outside \(T\), spherical at \(v'\), of the same weight as \(U\) away from \(w_0,v'\), of lacunary weight, of elliptic type at \(w_0\), with generic Satake parameters at \(Z\) and \(W\); when the operators have rational coefficients, the values lie in a finite extension of \(\mathbb Q_\ell\). Here \(\beta_{w,i}\) are the Satake parameters of \(U\) at \(w\), so (Cong) also interpolates the power sums of Satake parameters at places above \(\ell\), which will become the traces of the crystalline Frobenius.

### (Lim): the limit statement

**(Lim)**: let \(a\) be odd and \(U\) automorphic outside \(T\). Then there is an \(a\)-dimensional continuous semisimple representation \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) such that: at good split places away from \(\ell\) the Frobenius eigenvalues are the arithmetic Satake parameters; at the places above \(\ell\) apart from \(w_0,v'\) where \(U\) is spherical, \(r\) is crystalline and de Rham; and at such places, for every period-ring model and every element \(\sigma\) of the Weil group, there is a family of representations \(\rho\), crystalline at \(w\) with fixed Hodge–Tate jumps, such that \(\operatorname{tr}r\) and the power sums of the Satake parameters of \(U\) at \(w\) are approximated, with the same coefficients \(c_\rho\), by \(\sum c_\rho\operatorname{tr}\rho\) and by \(\sum c_\rho\cdot(\text{crystalline Frobenius power sums of }\rho\text{ at }\sigma)\).

### (Cl): closedness

**(Cl)**: let \(r\) be continuous and semisimple, and \(C\) a family of representations crystalline at \(w\) whose Hodge–Tate jumps there are one and the same multiset \(J\). Suppose there is a sequence of numbers \(S(n)\) such that for every \(n\) and \(\epsilon>0\) there are finitely many \(\rho\in C\) and coefficients \(c_\rho\) for which \(\operatorname{tr}r\) and \(\sum c_\rho\operatorname{tr}\rho\) differ by at most \(\epsilon\) everywhere on \(G_E\), and \(S(j)\) differs by at most \(\epsilon\) from the same combination of the \(j\)-th power sums of the crystalline Frobenius of the \(\rho\) at an element \(\sigma\) of the Weil group (\(j\le n\)). Then the crystalline Frobenius power sums of \(r\) at \(\sigma\) are the \(S(n)\). That is, with fixed weights, the crystalline Frobenius is continuous under \(\ell\)-adic limits.

## Proof

These four statements are theorems in the code, and we have read only their statements; the following is the mechanism read off from them.

The classical source of (Lac): forms of weight \(\lambda\) on a definite unitary group are functions on a finite set with values in the algebraic representation \(V_\lambda\); at a split place above \(\ell\), the algebraic representations of all weights embed \(\ell\)-adically into one space of continuous functions, so eigensystems of different weights are congruent modulo high powers of \(\ell\) at deep levels. That (Lac) implies (Cong) is a theorem in the code.

The argument for (Lim): (Seed) gives \(a\)-dimensional representations \(r_{U'}\) of the approximants \(U'\) ([[geometric-statement-geo]]); by (Cong) their traces converge \(\ell\)-adically; the limit is a pseudo-character, realised by a semisimple representation \(r\) ([[l-adic-galois-representations]]); the Frobenius characteristic polynomials at good split places pass to the limit by continuity. At a place \(w\) above \(\ell\) the key is that the weights of the approximants change only at the embeddings above \(w_0,v'\): at a place \(w\) apart from them, the Hodge–Tate jumps of \(r_{U'}\) are those of \(U\), hence fixed, so (Cl) applies: it turns the joint approximation of (Lim) into the statement that the crystalline Frobenius power sums of \(r\) at \(w\) are the power sums of the Satake parameters of \(U\), that is, the crystalline Frobenius of \(r\) is given by the Satake parameters. This is why two auxiliary places are needed and the weight changes only at \(v'\).

The classical counterpart of (Cl) is Berger's theorem: a \(p\)-adic limit of crystalline representations with Hodge–Tate weights in a fixed bounded interval is crystalline ([[wach-modules]], [[de-rham-crystalline-semistable]]). Without a bound on the weights, crystallinity is in general not preserved in the limit; see the example below.

## Examples

Congruences between eigensystems of different weights. The Hecke eigenvalue at a prime \(q\) of the Eisenstein series of weight \(k\) is \(1+q^{k-1}\). Take \(p=5\), \(k=4\), \(k'=24\), \(k'-k=20=(p-1)p\): for \(q=2\), \(1+2^3=9\) and \(1+2^{23}=8388609\); since \(2^{10}\equiv-1\pmod{25}\), \(2^{23}\equiv2^3\pmod{25}\), and the two are congruent modulo \(25\). In general they are congruent modulo \(p^{N+1}\) when \(k\equiv k'\pmod{(p-1)p^N}\): the eigenvalues are \(p\)-adically continuous functions of the weight.

Why (Cl) fixes the weights. Let \(p\) be odd, \(\chi\) the cyclotomic character, and \(\langle\chi\rangle\) its component in \(1+p\mathbb Z_p\). Take a \(p\)-adic integer \(s\notin\mathbb Q\), let \(a_n\) be its \(p\)-adic truncations and \(k_n=(p-1)a_n\). Each \(\chi^{k_n}=\langle\chi\rangle^{(p-1)a_n}\) is crystalline with Hodge–Tate weight \(-k_n\); they converge to \(\langle\chi\rangle^{(p-1)s}\), whose Sen weight \(-(p-1)s\) is not an integer, so the limit is not even Hodge–Tate. With unbounded weights \(k_n\), the limit has lost crystallinity.

## Role in this problem

(Lim) is the source of all odd-rank cases of (LG); even rank follows by the subtraction principle ([[lg-construction-architecture]]). This \(\ell\)-adic interpolation takes the place of eigenvarieties and \(p\)-adic families in the classical routes. It is one of the stages of the load-bearing point (E) read only at the level of statements ([[load-bearing-e-galois-bc]]).

## Sources

- Congruences between weights and \(p\)-adic families: Serre 1973 (\(p\)-adic modular forms); Hida 1986; Emerton 2006 (completed cohomology). Limits of crystalline representations: Berger 2004. Sen theory: Sen 1980.
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/CongruenceOddLevel/WtDefs.lean` (`WtTo`, `GapWt`, `WtLacEx`: (Lac)); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/WeightCharacters/LadicWeightEmbeddingOverPlace.lean` (`wtLacEx_holds`); `src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/LimWU4OfLimWU3.lean` (`CongUW4`, `CongFinOdd`, `LimWU4`, `LimFinOdd`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/CongruenceOddLevel/CongFinOddOfLvLac.lean` (`congFinOdd_of_ex`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TraceLimits/LimFinOddOf.lean` (`limFinOdd_of`); `src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/JointApproxOfMem.lean` (`GlobalTheory.CongPhi.ClosedPhi`, `JointApprox`: the (Cl) used on the route); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ClosedPhiFunctoriality/ClosedPhiHolds.lean` (`congPhi_holds`: derived from a closedness statement for traces).
