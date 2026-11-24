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

This is the language of the [[frame-theorem]]: its hypotheses are the two bounds above at one complex place, and Proposition 2 is the linear algebra in its proof; the code states it as a separate lemma, with \(\eta\) and not \(2\eta\). The bounds are supplied by Theorem S and its proposition ([[near-orthogonality-theorem-s]]), with \(e\) at most \(\exp(-2x^{\varepsilon/8})\) and \(\eta\) of the size of a negative power of \(x\). As in the example, the maps of the different words are not nearly orthogonal, since their dimensions add up to much more than that of the target; what is controlled is each block \(B_u^*B_{u'}\) and the trace ratio.

## Sources

- Christensen 2016 and Casazza–Kutyniok 2013 (finite frames, tight frames, frame operators); Bhatia 1997 (Hilbert–Schmidt norms).
- paper-rubinstein-zeta Part II §6.9, (II.47)–(II.49) (the rank lemma, stated with \(2\eta\) and proved with \(\eta\)); §III.8, Lemma T1 and Remark (1) (the blocks are not small and the images are not nearly orthogonal).
- paper-adriazola-route §4.6 (the two assumptions of the frame theorem).
- alpoge-lean-archive: `Formalism/HarderNarasimhan/StatementFrameF.lean` (`FrameLA1`); `Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameLinearAlgebraFirst.lean` (`frame_linear_algebra_first`).
