## Statement

Fix admissible data ([[sizes-of-data]]). The **target** \(\mathcal T\) is the finite-dimensional inner product space of good forms of principal level on the definite unitary group \(\mathrm U(Y_0)\) ([[target-forms]]). For each \(m\)-fold twist \(\xi\) ([[sizes-of-data]], Definition 3), \(\Theta_\xi\) is the chain \(Y_0\to Y_1\to\dots\to Y_m\) of \(m\) theta lifts, the \(j\)-th twisted by \(\xi^j\) ([[lift-chain]]). Twisted lattices, their integral vectors and the volumes \(Z(\xi)\) are those of Definitions 1 and 2 of [[twist-for-each-prime]], and its notation is used here: spaces \(V_\xi\), maps \(\Theta_\xi\), modules \(\Lambda_{\xi,\iota}\), and coordinates \(\operatorname{coord}\colon V_1\to\mathbb C^C\) in which the inner product has a rational positive definite matrix \(\Gamma\). Prime places \(\iota\mid\ell\), their conjugates \(\bar\iota\), the absolute values \(|\cdot|_\iota\) and the rings \(\mathcal O_\iota\) are as in [[product-formula]].

Write \(G=\mathrm U(Y_m)\), with \(G(\mathbb Q)\) its group of rational points and \(G(\mathbb A_f)\) that of finite adelic points. The space \(Y_m\) is the standard definite hermitian space over \(E\) of rank \(n=r+mt<n_m\), so \(G(\mathbb Q)\) consists of the matrices \(\gamma\in\mathrm{GL}_n(E)\) with \(\gamma^*\gamma=1\). For \(g\in G(\mathbb A_f)\) and \(\iota\mid\ell\), \(g_\iota\) is the \(\ell\)-adic matrix of \(g\) through \(\iota\).

**Definition (the twisted lattice of target forms).** The twisted lattice \(L_{\mathcal T}\) on \(\mathcal T\) has the following data.

- The twists are the \(m\)-fold twists, with the trivial twist \(1\); \(\xi\) is **allowed** at \(\ell\) if and only if \(\ell\nmid\mathrm{Nm}\,Q(\xi)\).
- \(V_\xi\) is the space of algebraic modular forms on \(G\) ([[algebraic-modular-forms]]) of level \(K_\xi\), the group of elements of \(G(\mathbb A_f)\) that are integral at every finite place, reduce to \(1\) at the chosen places ([[chosen-places]]) and to block upper triangular matrices at the places of \(Q(\xi)\); the character is made of the tame characters of the lifts on the diagonal blocks, and the weight is that of the last space of the chain. The map is \(\Theta_\xi\).
- \(\Lambda_{\xi,\iota}\) consists of the forms integral at \(\iota\): for every \(g\), the vector \(\rho(g_\iota)^{-1}\,\iota(\varphi(g))\) has coordinates in \(\mathcal O_\iota\), where \(\rho\) is the Weyl module of the weight.
- \(C\) is the set of pairs of a class \(c\in G(\mathbb Q)\backslash G(\mathbb A_f)/K_1\) and an index of the standard basis of the Weyl module; \(\operatorname{coord}(\varphi)\) lists the coordinates of the values \(\varphi(g_c)\) at fixed representatives \(g_c\) of the classes; and \(\Gamma\) is block diagonal, with one block for each class, each equal to the Gram matrix \(G_W\) of the invariant form of the Weyl module.

**Proposition.**

- (a) These data form a twisted lattice: for every \(m\)-fold twist \(\xi\), every prime place \(\iota\), \(\varphi\in\Lambda_{\xi,\bar\iota}\) and \(\varphi'\in\Lambda_{\xi,\iota}\), \(|\langle\varphi,\varphi'\rangle|_\iota\le1\); and for \(\varphi,\varphi'\in V_1\), \(\langle\varphi,\varphi'\rangle=\sum_c\varphi(g_c)^*G_W\varphi'(g_c)=\operatorname{coord}(\varphi)^*\,\Gamma\,\operatorname{coord}(\varphi')\), with \(\Gamma\) rational and positive definite.
- (b) \(y\in\mathcal T\) is integral at \(\iota\mid\ell\) if and only if \(\Theta_\xi y\in\Lambda_{\xi,\iota}\) for every \(m\)-fold twist \(\xi\) with \(\ell\nmid\mathrm{Nm}\,Q(\xi)\).
- (c) For \(y\in\mathcal T\) and \(\sigma\in\operatorname{Aut}\mathbb C\), \(\|\Theta_1y\|_\sigma^2=\sum_c\|\sigma(\Theta_1y(g_c))\|_{G_W}^2\), where \(\|v\|_{G_W}^2=v^*G_Wv\); this is the squared \(\sigma\)-norm of the algebraic modular form \(\Theta_1y\).

*An input used with this lattice.* Every \(\Theta_\xi\) is injective, so \(Z(\xi)=\det(\Theta_\xi^*\Theta_\xi)\) is a positive real number (Lemma 4 of [[twist-for-each-prime]]). This is assumption 1 of Theorem 3 of [[twist-for-each-prime]] when that theorem is applied to \(L_{\mathcal T}\) in the proof of Theorem C ([[proof-of-theorem-c]]). It is stated on [[chain-norm-factorisation]] and not proved in this book: Liu (Proposition 20.6) argues through the norm factorisation of the chain, which writes \(\|\Theta_\xi y\|^2\) as a product of non-zero constants times \(\|y\|^2\); the code's argument is named in Sources.

The index and covolume of [[main-inequality]], and Theorem C, are relative to this lattice: the covolume reads only the untwisted lift \(\Theta_1\) (by (c)), and integrality at each prime \(\ell\) is decided by all the twists allowed at \(\ell\) together (by (b)).

## Proof

**Lemma 0 (classical).** For algebraic modular forms \(\varphi,\varphi'\) of level \(K\),
\[
\langle\varphi,\varphi'\rangle=\sum_c\frac{\varphi(g_c)^*G_W\varphi'(g_c)}{\#\operatorname{St}_c},\qquad\|\varphi\|_\sigma^2=\sum_c\frac{\|\sigma(\varphi(g_c))\|_{G_W}^2}{\#\operatorname{St}_c},
\]
where \(\operatorname{St}_c=G(\mathbb Q)\cap g_cKg_c^{-1}\) is a finite group; and the Gram matrix \(G_W\) of the Weyl module is integral, positive definite and contravariant: \(\rho(A^{\mathsf T})^{\mathsf T}G_W=G_W\rho(A)\) for every invertible matrix \(A\).

The formula for the inner product, with the weights \(1/\#\operatorname{St}_c\), is the standard inner product on algebraic modular forms; the properties of \(G_W\) are those of the contravariant form on the integral Weyl module. Both are classical and are not proved in this book (Sources).

**Lemma 1** (of Minkowski's type). For every \(m\)-fold twist \(\xi\) and every \(g\in G(\mathbb A_f)\), the group \(G(\mathbb Q)\cap gK_\xi g^{-1}\) is trivial.

*Proof.* Since \(q_1d\mid p_0-1\) ([[sizes-of-data]], Theorem 4) and \(E\subseteq\mathbb Q(\zeta_{q_1d})\), the prime \(p_0\) splits completely in \(E\) ([[cyclotomic-fields]], Theorem 1 (b)); the chosen places above \(p_0\) are \(f\) of these places, \(w_1,\dots,w_f\), no two of them conjugate, each of norm \(p_0\) ([[chosen-places]]). Let \(\gamma\in G(\mathbb Q)\cap gK_\xi g^{-1}\) and \(k=g^{-1}\gamma g\in K_\xi\). The number \(\operatorname{tr}\gamma=\operatorname{tr}k\) lies in \(E\) and is integral at every finite place, so it lies in \(\mathcal O_E\); and as \(k\) reduces to \(1\) at each \(w_i\), \(\operatorname{tr}\gamma-n=\operatorname{tr}(k-1)\) lies in each \(w_i\), hence in the ideal \(\mathfrak a=w_1\cdots w_f\), of norm \(p_0^{\,f}\). Every embedding \(\sigma\colon E\to\mathbb C\) commutes with complex conjugation, as \(E\) is a CM field, so \(\sigma(\gamma)\) is a unitary matrix and its entries have absolute value at most \(1\); hence \(|\sigma(\operatorname{tr}\gamma-n)|\le\sum_i|\sigma(\gamma_{ii})-1|\le2n\). If \(\operatorname{tr}\gamma\ne n\), then \(\mathfrak a\) divides the ideal generated by \(\operatorname{tr}\gamma-n\), and, as \([E:\mathbb Q]=2f\),
\[
p_0^{\,f}=N\mathfrak a\le\bigl|N_{E/\mathbb Q}(\operatorname{tr}\gamma-n)\bigr|=\prod_\sigma|\sigma(\operatorname{tr}\gamma-n)|\le(2n)^{2f}.
\]
But \(n<n_m\le e^{12}x^{5.5}\), so \((2n)^2\le4e^{24}x^{11}<b^{10}\le p_0\) ([[sizes-of-data]], Theorem 4), a contradiction. So \(\operatorname{tr}\gamma=n\). At any embedding \(\sigma\), the sum of the squared absolute values of the entries of \(\sigma(\gamma)-1\) is
\[
\operatorname{tr}\bigl((\sigma(\gamma)-1)^*(\sigma(\gamma)-1)\bigr)=2n-2\operatorname{Re}\sigma(\operatorname{tr}\gamma)=0,
\]
so \(\gamma=1\). \(\blacksquare\)

*Proof of (a).* The level \(K_1\) is the \(K_\xi\) of the trivial twist, so by Lemma 1 every \(\#\operatorname{St}_c\) is \(1\), which gives the formula for the inner product on \(V_1\); \(\Gamma\) is rational and positive definite because \(G_W\) is. For integrality, fix \(g\) and write \(A=g_\iota\). As \(g\) is unitary, the matrix of \(g^{-1}\) through \(\bar\iota\) is \(A^{\mathsf T}\), so by hypothesis both \(v=\rho(A^{\mathsf T})\,\bar\iota(\varphi(g))\) and \(v'=\rho(A)^{-1}\iota(\varphi'(g))\) have coordinates in \(\mathcal O_\iota\). By contravariance \(\rho(A^{\mathsf T})^{\mathsf T}G_W\rho(A)^{-1}=G_W\), so
\[
v^{\mathsf T}G_W\,v'=\bar\iota(\varphi(g))^{\mathsf T}\rho(A^{\mathsf T})^{\mathsf T}G_W\rho(A)^{-1}\iota(\varphi'(g))=\iota\bigl(\varphi(g)^*G_W\varphi'(g)\bigr),
\]
and the left side lies in \(\mathcal O_\iota\), as \(G_W\) is integral. Summing over the classes, where every \(\#\operatorname{St}_c\) is \(1\) by Lemma 1, \(\langle\varphi,\varphi'\rangle\) lies in \(\mathcal O_\iota\), that is \(|\langle\varphi,\varphi'\rangle|_\iota\le1\). This does not use that \(\xi\) is allowed.

*Proof of (b).* This is the definition of the integral vectors of a twisted lattice ([[twist-for-each-prime]], Definition 1), with the relation of being allowed of \(L_{\mathcal T}\).

*Proof of (c).* By definition \(\|\Theta_1y\|_\sigma^2=(\sigma\Theta_1y)^*\,\Gamma\,(\sigma\Theta_1y)\), which for the block diagonal \(\Gamma\) is \(\sum_c\|\sigma(\Theta_1y(g_c))\|_{G_W}^2\). By Lemma 1 every \(\#\operatorname{St}_c\) is \(1\), so this is the squared \(\sigma\)-norm of \(\Theta_1y\). \(\blacksquare\)

## Sources

- Lemma 0: B. H. Gross, *Algebraic modular forms*, Israel J. Math. 113 (1999), for the inner product on forms of level \(K\) with the weights \(1/\#\operatorname{St}_c\); J. C. Jantzen, *Representations of Algebraic Groups*, 2nd ed. (2003), Part II, Chapter 8, for the contravariant form on the Weyl module and its integral form.
- Lean, commit `72fead10`: `New.Data.targetLattice` (the definition; its fields `norm_inner_le_one` and `inner_eq` are (a)), `New.Data.mem_integralVectors_targetLattice` ((b)), `New.Data.normSqAt_targetLattice` ((c)), `New.Data.volume_targetLattice` and `New.Data.injective_lift_targetLattice` (the input), in `New/Reduction/IntegralTargetForms.lean`. Lemma 1: `New.Data.classAut_lastResidueLevel_eq_bot`, through `New.Data.levelOf_lastResidueLevel_le_chosenLevel` and `New.Data.classAut_eq_bot_of_le_chosenLevel` (`New/UpperBound/Objects/LiftChains.lean`), which apply `New.Variety.classAut_eq_bot` and `New.Variety.eq_one_of_reduceAt_eq_one` (`Lib/Shimura/HeckeTower/HeckeData.lean`). The code asks that the norms of the places multiply to more than \((2n)^{[E:\mathbb Q]}\), and checks \((8n_m)^2<p_0\), which covers ranks up to \(4n_m\); the rank of \(Y_m\) is at most \(n_m\) (`New.Data.card_Y_le`), and the chosen places above \(p_0\) are \(f\) in number (`New.Data.card_chosenPlace`). Like the proof above, the code uses that \(\gamma\) is unitary for a definite form, not that it has finite order. Integrality and coordinates: `New.LevelPlaces.LevelForm.integralForms`, `New.LevelPlaces.LevelForm.norm_nsmul_inner_le_one`, `New.gramForm_mem_embValRing`, `New.LevelPlaces.LevelForm.inner_eq_valueCoord`, `New.LevelPlaces.LevelForm.normSqAt_eq_re_valueCoord`, `New.LevelPlaces.LevelForm.posDef_valueMetric` (`Lib/Adelic/AutomorphicForms/PAdicGauge.lean`). The input: `New.Data.lowerChainAtLevel_injective` (`New/Determinant/Chain/ChainNorms.lean`), which derives the injectivity of \(\Theta_\xi\) from that of the chain of lifts, and `New.Data.chainDeterminant_pos` (`New/Determinant/Chain/NormOfChain.lean`). The structure of a twisted lattice: `New.TwistedLattice` (`New/Reduction/Lattices/TwistedLattice.lean`). The statements were compared with these declarations.
- Liu, *The Rhythm of Primes*, §20.4 (p. 141), Proposition 20.6 and its proof; this page follows it. Lemma 1 is Lemma 16.3 (Minkowski for definite unitary groups, p. 91), applied as in the proof of Proposition 16.2. The definition of a twisted lattice: §7.3, Definition 7.7 (p. 26). The beginning of §9.2 summarises the target and the twists.
- Lemma 1 is a unitary form of Minkowski's lemma of 1887 on finite subgroups of \(\mathrm{GL}_n(\mathbb Z)\) and its extensions to number fields ([[minkowski-finite-subgroups]]).
