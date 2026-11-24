The Hexagon preprint 2611.00789 writes out the sign-only proof that footnote 3 of the announcement sketches for the theorems of Weil and Deligne; it is the finite-field form of the same idea. This page checks it step by step to answer one question: does the step that obtains a definite sign from middle-dimensional cohomology and weak Lefschetz use weights, which would make the argument circular? What is checked here is not the code of the route, so no status marks are used.

## What was checked

The preprint and the site that hosts it label the text as primarily AI-generated, with no part checked by a human. This book read the LaTeX source of version 1 and checked every step. The check is itself the work of an AI model, and no human has checked it either. Katz's article was not re-read.

The claim. Let \(X/\mathbb F_q\) be separated of finite type and \(\mathcal F\) a constructible \(\overline{\mathbb Q}_\ell\)-sheaf whose Frobenius eigenvalues at each closed point \(x\) have absolute value at most \(|\kappa(x)|^{w/2}\) (for one fixed \(\iota\colon\overline{\mathbb Q}_\ell\to\mathbb C\)).

- (a) Every eigenvalue of \(F\) on \(H^i_c(X,\mathcal F)\) has absolute value at most \(q^{(w+i)/2}\).
- (b) If \(X\) is smooth and proper and \(\mathcal F\) is lisse and pure of weight \(w\), equality holds on \(H^i\).

The claimed inputs are the trace formula, Künneth, Poincaré duality, Artin vanishing, the excision sequence, and a weak Lefschetz theorem for generic hyperplane sections, taken from Deligne's proof in the appendix of Katz 1993.

The question. Does the step that obtains a definite sign from middle-dimensional cohomology and weak Lefschetz use weights? The elementary version of the same footnote needs a sign statement \((S_k)\): the compactly supported cohomology of a quadric cone is concentrated in one degree. That statement is false for some coefficients, and its known proofs use purity ([what the mechanism gives](#/expert-gives)).

## Step by step

1. Power sums of an actual module (Lemma 2). Suppose \(\varepsilon_kR_{k,n}=\operatorname{Tr}(F^{e_kn}\mid V^{\otimes k})+\operatorname{Tr}(\Phi_k^n\mid K_k)\) with \(|R_{k,n}|\le C_kq^{e_kn(ka+c_k)}\) and \(c_k/k\to0\). Then every eigenvalue of \(F\) on \(V\) has absolute value at most \(q^a\). The generating function \(\sum_n\varepsilon_kR_{k,n}z^n\) converges for \(|z|<q^{-e_k(ka+c_k)}\) and equals \(\sum_jm_j\mu_jz/(1-\mu_jz)\), with distinct \(\mu_j\) and multiplicities \(m_j\ge1\). Partial fractions with distinct poles cannot cancel, so no \(1/\mu_j\) lies in the disc, and \(\alpha^{ke_k}\) is one of the \(\mu_j\). Correct. The “sign” is exactly here: the right side must be the trace on a genuine space, a direct sum, not on a virtual one. If a difference of traces were allowed, eigenvalues could cancel and nothing would follow.
2. The character sum (Lemma 3). For non-degenerate bilinear forms \(b_i\) on \(A=E^d\), \(|t_i|\le T\) and \(h\neq0\), the path sum is at most \(T^kQ^{d(k+1)/2}\). The matrices \(K_i=\bigl(\psi(hb_i(x,y))\bigr)\) satisfy \(K_iK_i^*=Q^d\), the sum is \(\psi(hc)\,t_1^{\mathsf T}K_1D_2K_2\cdots D_{k-1}K_{k-1}t_k\), and Cauchy–Schwarz gives the bound. Correct.
3. The remainder identity (Proposition 4). Let \(U\) be smooth affine of pure dimension \(d\), \(X=U^k\), \(D=kd\), and \(Y\subset X\) smooth of pure dimension \(D-1\). Assume that restriction \(H^a(X,\mathcal F_k^\vee)\to H^a(Y,\mathcal F_k^\vee)\) is bijective for \(a<D-1\) and injective for \(a=D-1\). Then
\[
(-1)^{D-1}\bigl(r^nN_n-M_n^k\bigr)=\operatorname{Tr}\bigl(F^n\mid H^d_c(U,\mathcal F)^{\otimes k}\bigr)+\operatorname{Tr}(F^n\mid K),
\]
with \(K\) the kernel of the Gysin map \(H^{D-1}_c(Y,\mathcal F_k)(-1)\to H^{D+1}_c(X,\mathcal F_k)\). The following points were checked. Poincaré duality transposes the restriction hypothesis into “Gysin bijective for \(j>D-1\), surjective for \(j=D-1\)”. Artin vanishing and duality give \(H^j_c(X)=0\) for \(j<D\) and \(H^j_c(Y)=0\) for \(j<D-1\) (\(Y\) is affine). In the alternating sums of the trace formula, the \(Y\)-term in degree \(D-1+a\) enters with sign \((-1)^a\) and the \(X\)-term in degree \(D+b\) with \((-1)^b\), so the terms matched by the Gysin isomorphisms cancel. What remains is \(\operatorname{Tr}(H^{D-1}_c(Y)(-1))-\operatorname{Tr}(H^{D+1}_c(X))+\operatorname{Tr}(H^D_c(X))\), and the first two give \(\operatorname{Tr}(K)\) because the Gysin map is onto. Künneth and the vanishing below \(d\) give \(H^D_c(X)=H^d_c(U)^{\otimes k}\). The example \(U=\mathbb A^1\), \(k=2\), with \(Y\) the conic \((x+b)(y+a)=ab-c\), gives \(R_n=-r^n\) and \(K=H^1_c(\mathbb G_m)(-1)\) of dimension one with eigenvalue \(r\), as claimed. Correct. Nothing about the higher cohomology of \(U\) or \(Y\) is assumed, and nothing about the size of \(K\): its eigenvalues are bounded by the argument, not used in it.
4. Weak Lefschetz (Theorem 7, Deligne). Let \(\varphi\colon Z\to\mathbf P^N\) be quasi-finite and \(\mathcal K\) perverse. Then for a dense open set of hyperplanes, restriction \(H^a(Z,\mathcal K)\to H^a(\varphi^{-1}H,\mathcal K)\) is bijective for \(a<-1\) and injective for \(a=-1\). This is cited, not proved. The preprint summarises the proof as follows: the statement is equivalent to \(H^a(Z,\alpha_!\alpha^*\mathcal K)=0\) for \(a<0\), where \(\alpha\) is the inclusion of \(Z\smallsetminus\varphi^{-1}H\); generic base change over the space of hyperplanes reduces this to compactly supported cohomology of the affine \(\mathbf P^N\smallsetminus H\), where duality and Artin vanishing apply. That summary uses no weights. Generic base change and Artin vanishing are in SGA 4 and SGA 4½, which precede Deligne 1974. Accepted as cited, and not re-read here. This is the one input on which the verdict depends.
5. Hypersurfaces with the weak Lefschetz property (Lemma 8). Let \(\Gamma\colon V\to\mathbb A^M\) be a closed immersion of a smooth affine \(V\). For generic hyperplanes, and also generically among those with coefficient \(1\) on the last coordinate, \(V\cap H\) is smooth, of pure dimension \(D-1\) or empty, and has the restriction property. The restriction property comes from step 4, since a closed immersion is quasi-finite. Smoothness follows from the dimension count: pairs (point, tangent hyperplane) have dimension at most \(M-1\); this is valid in every characteristic because \(\Gamma\) is an immersion. The dense open set of all good hyperplanes meets the dense open set where the last coefficient is non-zero, and scaling brings that coefficient to \(1\). Correct.
6. The lowest degree (Theorem 9). Let \(U\) be smooth affine of dimension \(d\), with \(|\operatorname{Tr}(F_{u,n})|\le Cq^{nw/2}\). Then the eigenvalues on \(H^d_c(U,\mathcal F)\) are at most \(q^{(w+d)/2}\). The following points were checked. Choose a finite \(\pi\colon U\to\mathbb A^d\) (fibres of at most \(B\) points) and a closed immersion \(z\colon U\to\mathbb A^s\); the hypersurface is \(\sum_ib\bigl(\pi(u_i),\pi(u_{i+1})\bigr)+\sum_{i,j}a_{ij}z_j(u_i)+c=0\). The map \(\Gamma=\bigl(z(u_1),\dots,z(u_k),\sum_ib(\pi u_i,\pi u_{i+1})\bigr)\) is a closed immersion, so step 5 gives a smooth \(Y\) with the restriction property, over some finite field \(\mathbb F_r\). Counting with additive characters, the term \(h=0\) is exactly \(M_n^k\). For \(h\neq0\), the linear terms \(a_{ij}z_j(u_i)\) depend on one \(u_i\) at a time, so they are absorbed into weights \(t_{i,h}(x)\) with \(|t_{i,h}|\le BCQ^{w/2}\), and step 2 applies to the bilinear coupling. This gives \(|R_n|\le(BC)^kQ^{k(w+d)/2+d/2+1}\), and step 3 with step 1 gives the bound, with \(c_k=d/2+1\) independent of \(k\). Correct. This is where the preprint avoids \((S_k)\): it does not need the cohomology of \(Y\) to be concentrated in one degree, only weak Lefschetz for a generic hyperplane of the right shape, and the generic perturbation costs nothing in the character sum.
7. Proof of the theorem (the preprint's Section 8). Smooth affine \(X\) and lisse \(\mathcal F\), by induction on \(d\): degrees below \(d\) vanish, and degree \(d\) is step 6 with \(C\) the rank of \(\mathcal F\). Degrees above \(d\): a generic hyperplane section \(Y\) gives Gysin maps \(H^{i-2}_c(Y)(-1)\to H^i_c(X)\), surjective for \(i=d+1\) and bijective above, and the twist raises the bound by a factor \(q\). General \(X\): a dense smooth affine open \(U\) on which \(\mathcal F\) is lisse, induction on dimension, and the exact sequence \(H^i_c(U)\to H^i_c(X)\to H^i_c(Z)\). Part (b): Poincaré duality with \(\mathcal F^\vee\), pure of weight \(-w\). Correct.

## Verdict

Of the three possible outcomes (holds, has a gap, circular), the verdict is that it holds, conditional on the cited weak Lefschetz theorem of step 4. The sign does not come from weights. It is the statement that \((-1)^{D-1}R_n\) is the trace of Frobenius on an actual space, \(H^d_c(U,\mathcal F)^{\otimes k}\oplus K\). It follows from four weight-free facts: vanishing below the middle degree for compactly supported cohomology of smooth affine schemes (Artin vanishing and Poincaré duality), Künneth, generic weak Lefschetz, and the exactness that leaves a kernel at the border. The weights of \(K\) are never used; they come out bounded by the same lemma. No use of purity, of the weight filtration, of Lefschetz pencils or of monodromy was found, and no circularity. The proof yields the absolute-value statements of Theorem 1.6 of Deligne 1974 and of Theorem 3.3.1 of Deligne 1980 for one embedding \(\iota\). It says nothing about integrality, independence of \(\ell\), the weight filtration or hard Lefschetz, and the preprint says so.

Minor points, none affecting the verdict:

- The parameters \((a,c)\), the field \(\mathbb F_r\) and the space \(K\) depend on \(k\); Lemma 2 is stated to allow this.
- The constant \(c_k=d/2+1\) does not depend on \(k\), so the loss disappears completely as \(k\to\infty\).
- The text says that the proof's “only estimate” is Cauchy–Schwarz. This is accurate for the inequalities, but the depth sits in the cited weak Lefschetz theorem and in the cohomological formalism, as the text also says.

## Relation to the route

The finite-field proof has the shape of the number-field design, and it shows the one difference that matters.

- The count identity \(QN=M^k+R\) is the product-formula comparison.
- The bound for \(R\) by Parseval along a path is the size side.
- The non-virtuality of \(H^{\otimes k}\oplus K\) is the positivity of the criterion for positive combinations in [the inequality to prove](#/expert-criterion).
- The \(k\)-fold product is the chain.

Here the one-time cost \(c_k=d/2+1\) does not grow with \(k\), so there is no balance and the exponent is exact in the limit. On the integers each lift has a cost, and the balance at \(m\approx\sqrt x\) in [the accounting and the exponent one half](#/expert-accounting) is what remains of this limit.

## Where this is in the book

- The prototype over finite fields: [Stepanov's method over finite fields](#/book/o-stepanov), [[stepanov-method]], [[function-field-analogy]]; the path quadric of the announcement: [[path-quadric-idea]].
- Background on the Riemann Hypothesis over finite fields and étale cohomology: [the analogue over finite fields](#/book/p-function-field), [[weil-conjectures]], [[etale-cohomology-basics]], [[weil-bound-character-sums]].
- The balance and the finite-field limit: [the seven inequalities and the exponent one half](#/book/c-accounting), [[three-error-shapes]].
- For a general reader: [further: toy models, by-products and generalisations](#/ideas-explorations).

## Sources

- Hexagon preprint (paper-hexagon-deligne), version 1, 2026-11-21, CC0 1.0; the LaTeX source read for the check is `deligne_sign_only_v5.tex`, 38 KiB, with SHA-256 beginning `52d5e171cf7ec01d`.
- Announcement (alpoge-remark) footnote 3.
- Deligne 1974 (Theorem 1.6); Deligne 1980 (Theorem 3.3.1); Katz 1993 (Deligne's weak Lefschetz theorem for generic hyperplane sections, in the appendix); SGA 4 and SGA 4½ (generic base change, Artin vanishing).
- The sign statement \((S_k)\) for a quadric cone and its counterexamples: see the sources of [further: toy models, by-products and generalisations](#/ideas-explorations).
