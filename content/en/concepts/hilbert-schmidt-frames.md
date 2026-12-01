## Content

Let \(\mathcal H\) be a complex inner product space of dimension \(D\). The **Hilbert–Schmidt norm** of a linear map \(A\colon V\to \mathcal H\) is \(\|A\|_{\mathrm{HS}}=\operatorname{tr}(A^*A)^{1/2}\), the \(\ell^2\) norm of its matrix in any orthonormal bases; it satisfies \(|\operatorname{tr}(A^*B)|\le\|A\|_{\mathrm{HS}}\|B\|_{\mathrm{HS}}\), and in particular \(|\operatorname{tr}(\pi E)|\le\sqrt{\operatorname{rk}\pi}\,\|E\|_{\mathrm{HS}}\) for an orthogonal projection \(\pi\).

A finite family of linear maps \(B_i\colon V_i\to \mathcal H\) (\(\dim V_i=d_i\)) with weights \(\gamma_i>0\) has the **frame operator** \(Q=\sum_i\gamma_iB_iB_i^*\), a positive semidefinite operator on \(\mathcal H\); put \(S=\sum_id_i\). The family is a **tight frame** if \(Q\) is a multiple of the identity. Two numbers measure the distance from a tight frame of isometries:
\[
\sum_i\bigl\|\gamma_iB_i^*B_i-1\bigr\|_{\mathrm{HS}}^2\le e\,S,\qquad \operatorname{tr}(Q^2)\le(1+\eta)\frac{(\operatorname{tr}Q)^2}D .
\]
The first says that each weighted Gram block \(\gamma_iB_i^*B_i\) is close to the identity; the second, the **trace ratio**, says that \(Q\) is close to a scalar.

Lemma 1 (trace ratio). For \(Q\ge0\), \(Q\neq0\), \(\operatorname{tr}(Q^2)\ge(\operatorname{tr}Q)^2/\operatorname{rk}Q\ge(\operatorname{tr}Q)^2/D\), and \(\operatorname{tr}(Q^2)=(\operatorname{tr}Q)^2/D\) exactly when \(Q\) is a non-zero scalar. Hence \(\eta\ge0\) always, \(\eta=0\) exactly for tight frames, and the image of \(Q\) has codimension at most \(\frac\eta{1+\eta}D\).

Proposition 2 (rank lemma). Suppose \(e\le\frac14\) and \(\eta\ge0\) as above, and let \(U_i\subset V_i\) be subspaces with \(\sum_i(d_i-\dim U_i)\le\alpha S\). Then
\[
\operatorname{codim}_H\sum_iB_iU_i\le\bigl(\eta+4\alpha+4\sqrt{\alpha e}\bigr)D\le\bigl(\eta+4\alpha+4\sqrt e\bigr)D .
\]

## Proof

Lemma 1. Let \(\lambda_1,\dots,\lambda_r>0\) be the non-zero eigenvalues of \(Q\), \(r=\operatorname{rk}Q\). By Cauchy–Schwarz, \((\sum\lambda_j)^2\le r\sum\lambda_j^2\), and \(r\le D\). If \(\operatorname{tr}(Q^2)=(\operatorname{tr}Q)^2/D\), both inequalities are equalities: \(r=D\), and all eigenvalues are equal by the equality case of Cauchy–Schwarz; conversely a non-zero scalar gives equality. The last claim is \(r\ge(\operatorname{tr}Q)^2/\operatorname{tr}(Q^2)\ge D/(1+\eta)\).

Proposition 2. Put \(A_i=\sqrt{\gamma_i}B_i\), \(K_i=A_i^*A_i=1+E_i\) and \(c_i=d_i-\dim U_i\); let \(P\) be the orthogonal projection onto the orthogonal complement of \(X=\sum_iA_iU_i\), of rank \(c\), and \(\pi_i\) the projection onto \(U_i^\perp\subset V_i\).

Upper bound. \(PA_i\) vanishes on \(U_i\), so \(PA_i=PA_i\pi_i\) and \(\|PA_i\|_{\mathrm{HS}}^2\le\|A_i\pi_i\|_{\mathrm{HS}}^2=\operatorname{tr}(\pi_iK_i)=c_i+\operatorname{tr}(\pi_iE_i)\le c_i+\sqrt{c_i}\,\|E_i\|_{\mathrm{HS}}\). Summing, with Cauchy–Schwarz,
\[
\operatorname{tr}(PQ)=\sum_i\|PA_i\|_{\mathrm{HS}}^2\le\alpha S+\sqrt{\alpha S}\sqrt{eS}=(\alpha+\sqrt{\alpha e})S .
\]
Lower bound. Let \(\lambda=\operatorname{tr}Q/D\). Then \(\|Q-\lambda\|_{\mathrm{HS}}^2=\operatorname{tr}(Q^2)-(\operatorname{tr}Q)^2/D\le\eta\lambda^2D\), so \(\operatorname{tr}(PQ)=\lambda c+\operatorname{tr}(P(Q-\lambda))\ge\lambda c-\sqrt c\,\lambda\sqrt{\eta D}\). Also \(\operatorname{tr}Q=\sum_i(d_i+\operatorname{tr}E_i)\ge S-\sqrt S\sqrt{eS}\), so \(\lambda\ge(1-\sqrt e)S/D\ge S/(2D)\).

With \(t=c/D\) the two bounds give \(t-\sqrt{\eta t}\le\beta\), \(\beta=2(\alpha+\sqrt{\alpha e})\). Solving the quadratic inequality in \(\sqrt t\), \(t\le\frac12\bigl(\eta+2\beta+\sqrt{\eta^2+4\eta\beta}\bigr)\le\eta+2\beta\), which is the first bound; the second follows from \(\alpha\le1\). ∎

## Example

Three lines in a plane. In \(\mathcal H=\mathbb C^2\) take the unit vectors \(v_1=(1,0)\), \(v_2=(-\frac12,\frac{\sqrt3}2)\), \(v_3=(-\frac12,-\frac{\sqrt3}2)\) and \(B_j\colon\mathbb C\to \mathcal H\), \(1\mapsto v_j\), with weights \(\gamma_j=1\). Then \(Q=\sum v_jv_j^*=\frac32\cdot1\) is a scalar (\(\eta=0\)) and each \(B_j^*B_j=1\) (\(e=0\)): a tight frame of isometries. Yet the three images are far from orthogonal, \(|\langle v_i,v_j\rangle|^2=\frac14\) for \(i\neq j\): their dimensions add up to \(S=3>D=2\), and Lemma 1 forces \(\sum_{i\neq j}\|B_i^*B_j\|_{\mathrm{HS}}^2=\operatorname{tr}(Q^2)-S\ge S^2/D-S=\frac32\), here with equality (six ordered pairs of \(\frac14\)). Replacing \(v_3\) by \(v_2\) gives \(\operatorname{tr}Q=3\), \(\operatorname{tr}(Q^2)=1+4+4\cdot\frac14=6\), so \(1+\eta=6/\frac92\) and \(\eta=\frac13\): the trace ratio detects that the frame is lopsided.

## Role in this problem

The spanning theorem of the main line (Theorem B) uses the language of this page, but draws a conclusion of a different form. Let a finite group \(\Gamma\) act unitarily on the target space \(T\), let \(T_0\) be a stable subspace with orthogonal projection \(\mathrm{pr}_0\), and let \(B\colon S\to T\) be the normalised Poincaré map. The frame operator of the family of translates \(\{sB\}_{s\in\Gamma}\) is \(Q=\sum_s sBB^*s^{-1}\), with \(\operatorname{tr}Q=\#\Gamma\,\|B\|_{\mathrm{HS}}^2\) and \(\operatorname{tr}(Q^2)=\#\Gamma\sum_s\|B^*sB\|_{\mathrm{HS}}^2\). One input of Theorem B is the second-moment bound \(\dim T_0\cdot\sum_s\|B^*sB\|_{\mathrm{HS}}^2\le\#\Gamma(1+\varepsilon)(\dim S)^2\); when \(\|B\|_{\mathrm{HS}}^2=\dim S\) this is the trace-ratio condition \(\operatorname{tr}(Q^2)\le(1+\varepsilon)(\operatorname{tr}Q)^2/\dim T_0\), that is, the second moment is nearly as small as the Cauchy–Schwarz bound of Lemma 1 allows ([[second-moment]]). The other input is a near isometry in mean square: \(\|\mathrm{pr}_0B\,\mathrm{pr}_U\|_{\mathrm{HS}}^2\ge\dim U-\varepsilon\dim S\) for every subspace \(U\subseteq S\), which takes the place of the condition \(e\) on the Gram blocks here ([[near-isometry]]). What follows from these two is not Proposition 2 but this: for every subspace \(F\subseteq T_0\) of dimension \(\alpha\dim T_0\), the preimage of \(F\) under some \(\mathrm{pr}_0sB\) has dimension at most \(\bigl(\tfrac{1+\alpha}2+\tfrac32\varepsilon\bigr)\dim S\); a greedy choice then gives a set \(\Sigma\) of translates with \(\#\Sigma\cdot\dim S\le\tfrac52\bigl(1+\log\tfrac1{16\varepsilon}\bigr)\dim T_0\) whose images span a subspace of dimension at least \((1-16\varepsilon)\dim T_0\) ([[few-translates-fill]], [[proof-of-theorem-b]]). Proposition 2 itself is not used by the main line.

## Sources

- Christensen 2016, Casazza–Kutyniok 2013 (finite frames, tight frames, the frame operator); Benedetto–Fickus 2003 (finite normalised tight frames and the frame potential); Bhatia 1997 (the Hilbert–Schmidt norm); Welch 1974 (rank bounds from second moments).
- Lean (commit `72fead10`): `New/Spanning/SecondMoment/FewTranslates.lean` (`New.hilbertSchmidtNorm`, `New.IsNearIsometry`, `New.isSpread_of_second_moment`, `New.IsSpread.exists_few_le_finrank_iSup_range`); `New/Spanning/SecondMoment/SpanningTheorem.lean` (`New.Data.isNearIsometry_e₀_comp_scaledPoincare`, `New.Data.targetDim_mul_sum_hilbertSchmidtNorm_sq_le`, `New.Data.isSpread_goodPoincare`).
- Liu, *The Rhythm of Primes*, §22.1, Lemma 22.1, Theorems 22.2 and 22.3, pp. 156–157; §22.2, Theorem 22.6, p. 159.
