## Statement

All matrices on this page are complex. A Hermitian matrix \(A\in M_N(\mathbb C)\) is **positive semidefinite**, written \(A\succeq0\), if \(x^*Ax\ge0\) for all \(x\in\mathbb C^N\); it is **positive definite**, written \(A\succ0\), if moreover \(x^*Ax>0\) for \(x\ne0\). We write \(P\preceq Q\) for \(Q-P\succeq0\). The eigenvalues of a positive semidefinite matrix are non-negative, so its determinant is a non-negative real number, and its principal submatrices are again positive semidefinite. For a positive semidefinite \(\Gamma\in M_C(\mathbb C)\) and a family \(v=(v_1,\dots,v_n)\) of vectors of \(\mathbb C^C\), put
\[
\operatorname{Gram}_\Gamma(v)=\bigl(v_i^*\Gamma v_k\bigr)_{1\le i,k\le n}.
\]
For \(x\in\mathbb C^n\) and \(w=\sum_kx_kv_k\) we have \(x^*\operatorname{Gram}_\Gamma(v)\,x=w^*\Gamma w\ge0\), so \(\operatorname{Gram}_\Gamma(v)\) is positive semidefinite.

**Theorem 1.** Let \(A\succeq0\), written in block form
\[
A=\begin{pmatrix}P&B\\B^*&Q\end{pmatrix}
\]
with square matrices \(P\) and \(Q\).

(a) (Fischer) \(\det A\le\det P\cdot\det Q\).

(b) (Hadamard) \(\det A\le a_{11}a_{22}\cdots a_{NN}\).

(c) (Cauchy–Schwarz for determinants) If \(P\), \(B\) and \(Q\) are all \(n\times n\) matrices, then \(|\det B|^2\le\det P\cdot\det Q\).

**Corollary 2.** Let \(\Gamma\in M_C(\mathbb C)\) be positive semidefinite, let \(v_1,\dots,v_n\) and \(w_1,\dots,w_{n'}\) be vectors of \(\mathbb C^C\), and let \((v,w)\) be the family obtained by joining the two.

(a) If \(v_i^*\Gamma v_i\le e^{\mu}\) for every \(i\), then \(\det\operatorname{Gram}_\Gamma(v)\le e^{n\mu}\).

(b) \(\det\operatorname{Gram}_\Gamma(v,w)\le\det\operatorname{Gram}_\Gamma(v)\cdot\det\operatorname{Gram}_\Gamma(w)\).

(c) If \(n'=n\), then \(\bigl|\det\bigl(v_i^*\Gamma w_k\bigr)_{i,k}\bigr|^2\le\det\operatorname{Gram}_\Gamma(v)\cdot\det\operatorname{Gram}_\Gamma(w)\).

For \(\Gamma=1\), \(\det\operatorname{Gram}_\Gamma(v)\) is the squared volume of the parallelotope spanned by \(v_1,\dots,v_n\), and (a) says that the volume is at most the product of the lengths of the sides. The positive semidefinite Hermitian form that \(\Gamma\) induces on the exterior power \(\Lambda^n\mathbb C^C\) satisfies \(\langle v_1\wedge\dots\wedge v_n,\,w_1\wedge\dots\wedge w_n\rangle=\det(v_i^*\Gamma w_k)\), so (c) is the Cauchy–Schwarz inequality in the exterior power.

## Proof

All three inequalities follow from one lemma.

**Lemma 3** (Ostrowski–Taussky). Let \(H\in M_N(\mathbb C)\) be positive semidefinite and \(S\in M_N(\mathbb C)\) such that \(S+S^*-H\succeq0\). Then \(\det H\le2^N|\det S|\).

*Proof.* If \(\det H=0\) there is nothing to prove. Otherwise \(H\succ0\). Let \(\lambda\) be an eigenvalue of \(M=2H^{-1}S\) with eigenvector \(v\ne0\), so that \(2S v=\lambda Hv\). Then \(2v^*S v=\lambda\,v^*Hv\) with \(v^*Hv>0\). Taking real parts,
\[
\operatorname{Re}\lambda\cdot v^*Hv=v^*S v+v^*S^*v=v^*(S+S^*)v\ge v^*Hv ,
\]
so \(\operatorname{Re}\lambda\ge1\) and hence \(|\lambda|\ge1\). As \(\det M\) is the product of the eigenvalues of \(M\), counted with multiplicity, \(2^N|\det S|/\det H=|\det M|\ge1\). \(\blacksquare\)

**Corollary 4.** If \(0\preceq P\preceq Q\), then \(\det P\le\det Q\).

*Proof.* Apply Lemma 3 to \(H=2P\) and \(S=Q\): \(S+S^*-H=2(Q-P)\succeq0\), so \(2^N\det P\le2^N\det Q\). \(\blacksquare\)

*Proof of Theorem 1.* (a) Let \(H=2A\) and
\[
S=\begin{pmatrix}P&2B\\0&Q\end{pmatrix}.
\]
Then \(S+S^*=2A=H\), so Lemma 3 applies, and \(\det H=2^N\det A\), \(\det S=\det P\cdot\det Q\).

(b) Induction on \(N\). For \(N=1\) there is equality. For \(N\ge2\) take for \(P\) the upper left \((N-1)\times(N-1)\) block and \(Q=(a_{NN})\). By (a), \(\det A\le\det P\cdot a_{NN}\); \(P\) is positive semidefinite, so \(\det P\le a_{11}\cdots a_{N-1,N-1}\) by induction, and \(a_{NN}\ge0\).

(c) First, if \(A\succeq0\) and \(x^*Ax=0\), then \(Ax=0\): for real \(t\) and every \(y\), \(0\le(x+ty)^*A(x+ty)=2t\operatorname{Re}(y^*Ax)+t^2y^*Ay\), so \(\operatorname{Re}(y^*Ax)=0\), and \(y=Ax\) gives \(Ax=0\).

If \(\det Q=0\), take \(v\ne0\) with \(Qv=0\) and \(x=(0,v)\). Then \(x^*Ax=v^*Qv=0\), so \(Ax=(Bv,Qv)=0\); hence \(Bv=0\) and \(\det B=0\).

If \(\det Q\ne0\), then \(Q\succ0\). For \(x\in\mathbb C^n\) put \(y=-Q^{-1}B^*x\); expanding,
\[
(x,y)^*A(x,y)=x^*Px+x^*By+y^*B^*x+y^*Qy=x^*\bigl(P-BQ^{-1}B^*\bigr)x\ge0 .
\]
So \(0\preceq BQ^{-1}B^*\preceq P\), the left inequality because \(x^*BQ^{-1}B^*x=(B^*x)^*Q^{-1}(B^*x)\ge0\). By Corollary 4, \(|\det B|^2/\det Q=\det(BQ^{-1}B^*)\le\det P\). \(\blacksquare\)

*Proof of Corollary 2.* (a) is Theorem 1 (b) for \(\operatorname{Gram}_\Gamma(v)\), whose diagonal entries are at most \(e^{\mu}\). The diagonal blocks of \(\operatorname{Gram}_\Gamma(v,w)\) are \(\operatorname{Gram}_\Gamma(v)\) and \(\operatorname{Gram}_\Gamma(w)\), and its upper right block is \((v_i^*\Gamma w_k)_{i,k}\); Theorem 1 (a) for it gives (b), and Theorem 1 (c) gives (c). \(\blacksquare\)

## Examples

*Order two.* For \(A=\begin{pmatrix}p&b\\\bar b&q\end{pmatrix}\succeq0\), (a) and (b) both read \(pq-|b|^2\le pq\), and (c) reads \(|b|^2\le pq\), the Cauchy–Schwarz inequality in \(\mathbb C^2\).

*Three vectors.* Take \(\Gamma=1\), \(v_1=(1,1,0)\), \(v_2=(0,1,1)\), \(v_3=(1,0,1)\). Then
\[
\operatorname{Gram}(v_1,v_2,v_3)=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix},\qquad\det=4 .
\]
Hadamard's bound is \(2\cdot2\cdot2=8\); Fischer's bound, for the split into \(\{v_1,v_2\}\) and \(\{v_3\}\), is \(\det\begin{pmatrix}2&1\\1&2\end{pmatrix}\cdot2=6\). For \(v=(v_1,v_2)\) and \(w=(v_2,v_3)\),
\[
\det\bigl(v_i^*w_k\bigr)=\det\begin{pmatrix}1&1\\2&1\end{pmatrix}=-1,
\]
while \(\det\operatorname{Gram}(v)=\det\operatorname{Gram}(w)=3\), so (c) gives \(1\le9\).

## Role in this problem

In the main line, \(\Gamma\) is the rational positive definite matrix of the inner product of the space of lifts in fixed coordinates, and a family of vectors is the family of coordinate vectors of lifts, with one automorphism \(\sigma\) of \(\mathbb C\) applied to every coordinate.

- Corollary 2 (a) is the upper bound for the covolume: if every member of a family has squared length at most \(e^B\) at every conjugate, the family has covolume at most \(nB\). The proof of the main inequality applies it to the short forms of Theorem A, with \(B=h-m\,\mathrm{rem}+E_0\) ([[main-inequality]]).
- Corollary 2 (b) together with (a): a family of covolume at most \(c\), completed by \(n'\) vectors of squared length at most \(e^{\mu}\), has covolume at most \(c+n'\mu\). Corollary 2 (c) turns the bounds for the Gram determinants at all conjugates into bounds for every conjugate of the Gram determinant itself; the two families to be paired are the coordinate vectors acted on by \(\sigma\) and by \(z\mapsto\overline{\sigma(\bar z)}\), since an automorphism of \(\mathbb C\) need not commute with complex conjugation. Both are used in the theorem on a twist for each prime ([[twist-for-each-prime]]), the lower bound behind Theorem C.
- Lemma 3 of [[gram-determinant-squeeze]] is Theorem 1 (b), proved there by the inequality between the arithmetic and geometric means of the eigenvalues.

## Sources

- Lean, compared at commit `72fead10`: `New.ostrowski_taussky` (Lemma 3, in `Lib/General/Analysis/GaussianIntegral.lean`); `New.norm_det_le_norm_det_of_posSemidef` (Corollary 4) and `New.norm_det_sq_le_of_posSemidef` (Theorem 1 (c)), in `Lib/General/LinearAlgebra/HermitianMatrices.lean`; `New.fischer_det_inequality` (Theorem 1 (a)) and `New.hadamard_det_inequality` (Theorem 1 (b), also by induction from Fischer's inequality), in `Lib/General/LinearAlgebra/MinorProducts.lean`; `New.formGram`, `New.posSemidef_formGram`, `New.norm_det_formGram_le` (Corollary 2 (a)) and `New.norm_det_pairing_sq_le` (Corollary 2 (c)), in `Lib/General/LinearAlgebra/GramDeterminant.lean`. The code states these inequalities for complex matrices with absolute values on both sides; for positive semidefinite matrices the determinants and diagonal entries are non-negative reals, as above.
- The file that uses these results is `New/Reduction/Lattices/TwistedLattice.lean`: `New.TwistedLattice.covolumeLe_of_normSqAt_le` (Corollary 2 (a)), `New.TwistedLattice.CovolumeLe.sumElim` (Corollary 2 (a) and (b)), `New.TwistedLattice.CovolumeLe.norm_map_det_gram_le` (Corollary 2 (c)); and `New/Reduction/MainInequality.lean` calls `New.TwistedLattice.covolumeLe_of_normSqAt_le` for the short forms.
- Liu, *The Rhythm of Primes*, §7.3, Lemma 7.10 (Hadamard and Fischer) and Lemma 7.11 (the Cauchy–Schwarz inequality in the exterior power), p. 27. Rubinstein, *An outline of the shortened proof*, Step 8, “A Gram determinant”.
- J. Hadamard, *Résolution d'une question relative aux déterminants*, Bull. Sci. Math. 17 (1893); E. Fischer, *Über den Hadamardschen Determinantensatz*, Arch. Math. Phys. (3) 13 (1908); A. Ostrowski and O. Taussky, *On the variation of the determinant of a positive definite matrix*, Indag. Math. 13 (1951); R. A. Horn and C. R. Johnson, *Matrix Analysis*, second edition, Cambridge University Press (2013).
