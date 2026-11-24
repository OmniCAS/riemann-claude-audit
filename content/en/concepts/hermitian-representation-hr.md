## Statement

Let \(K\) be a number field with an involution \(z\mapsto\bar z\) such that \(K\) is totally complex and \(\varphi(\bar z)=\overline{\varphi(z)}\) for every embedding \(\varphi\colon K\to\mathbb C\). Then \(K\) is a CM field ([[cm-fields]]), \(\bar{\ }\) is its complex conjugation, \(F=\{z\in K:\bar z=z\}\) is the totally real subfield, and \([K:F]=2\). An element \(c\in F\) is **totally positive** if \(\varphi(c)>0\) for every embedding \(\varphi\).

Proposition (HR). Let \(K/F\) be as above and suppose that \(K/F\) is unramified at every finite place. If \(a,b,n\in F\) are totally positive, there are \(s,t\in K\) with
\[
a\,s\bar s+b\,t\bar t=n .
\]
In other words, the binary Hermitian form \(\langle a,b\rangle\) represents every totally positive element. The proof does not use the hypothesis that \(K/F\) is unramified.

The proof uses a classical local–global theorem.

Theorem (isotropy of forms in five variables). Let \(F\) be a number field and \(c_1,\dots,c_r\in F^\times\) with \(r\ge5\), and suppose that for every real embedding \(\sigma\) of \(F\) the numbers \(\sigma(c_i)\) include both positive and negative ones. Then \(\sum_ic_ix_i^2=0\) has a non-zero solution in \(F\).

## Proof

The theorem is proved in three steps, the last of which uses Hasse's norm theorem for quadratic extensions (Theorem 2 of [[hermitian-forms-local-global]]). At a real place the coefficients have both signs; take \(c_i>0>c_j\), \(x_i=\sqrt{-c_j}\), \(x_j=\sqrt{c_i}\) and the other coordinates \(0\), which gives a real zero. At a finite place \(v\), every quadratic form in at least five variables over \(F_v\) is isotropic (Serre 1973 for \(\mathbb Q_p\), O'Meara 1963 for general local fields). From local to global isotropy, starting with four variables. A classical fact is used: a quaternary form of discriminant \(d\) is isotropic over \(F\) if and only if it is isotropic over \(F(\sqrt d)\). Write the form as \(X^2-\alpha Y^2-\beta Z^2+\gamma T^2\) (multiply by \(c_1\) and put \(\alpha=-c_1c_2\), \(\beta=-c_1c_3\), \(\gamma=c_1c_4\)); its discriminant is \(\alpha\beta\gamma\). Over \(L=F(\sqrt{\alpha\beta\gamma})\) the discriminant is a square, \(\gamma\) and \(\alpha\beta\) differ by a square, and the form is equivalent to \(\langle1,-\alpha\rangle\otimes\langle1,-\beta\rangle\), which is isotropic if and only if \(\beta\) is a value of \(X^2-\alpha Y^2\) over \(L\). Local isotropy gives this in every completion of \(L\), Hasse's norm theorem (for \(L(\sqrt\alpha)/L\)) gives a solution over \(L\), so the form is isotropic over \(L\), and by the classical fact above it is isotropic over \(F\) (with \(L=F\) when \(\alpha\beta\gamma\) is a square). For more than four variables, induct on the number of variables: split off from the first two variables a value \(\mu\) that they represent, choose \(\mu\) by approximation so that the remaining form is still isotropic at every place, and apply the induction hypothesis. ∎

Now the proof of (HR).

Step 1, a skew element. Since \(\bar{\ }\) is not the identity, take \(\theta\in K\setminus F\) and put \(w=\theta-\bar\theta\). Then \(w\neq0\) and \(\bar w=-w\). Put \(\delta=w^2\). Since \(\overline{w^2}=(-w)^2=w^2\), \(\delta\in F\), and \(\delta\neq0\). For every embedding \(\varphi\), \(\varphi(\bar w)=\overline{\varphi(w)}=-\varphi(w)\), so \(\varphi(w)\) is a non-zero purely imaginary number and \(\varphi(\delta)=\varphi(w)^2<0\): \(\delta\) is totally negative. Since \(w\notin F\), \(K=F\oplus Fw\). For \(s=x_1+x_2w\) (\(x_1,x_2\in F\)), \(\bar s=x_1-x_2w\) and
\[
s\bar s=x_1^2-\delta x_2^2 .
\]

Step 2, the form in five variables. Consider over \(F\)
\[
Q(x)=a\,x_1^2-a\delta\,x_2^2+b\,x_3^2-b\delta\,x_4^2-n\,x_5^2 .
\]
All five coefficients are non-zero. Under every real embedding \(\sigma\), \(\sigma(a),\sigma(-a\delta),\sigma(b),\sigma(-b\delta)>0\) and \(\sigma(-n)<0\). By the theorem, \(Q\) has a non-zero zero \(z\in F^5\).

Step 3, making the fifth coordinate non-zero. Lemma: let \(Q=\sum_kc_kx_k^2\) with all \(c_k\neq0\), and let \(z\neq0\) with \(Q(z)=0\). Then for every index \(i\) there is a zero \(y\) of \(Q\) with \(y_i\neq0\). Proof: if \(z_i\neq0\), take \(y=z\). Otherwise choose \(j\) with \(z_j\neq0\), put \(\tau=-(c_i+c_j)/(2c_jz_j)\) and \(y=e_i+e_j+\tau z\). Since \(z_i=0\), \(y_i=1\), and
\[
Q(y)=c_i+c_j(1+\tau z_j)^2+\tau^2\sum_{k\ne i,j}c_kz_k^2=c_i+c_j+2\tau c_jz_j+\tau^2Q(z)=0 .
\]
Applying the lemma with \(i=5\) gives a zero \(y\) with \(y_5\neq0\).

Step 4, division. Put \(s=(y_1+y_2w)/y_5\) and \(t=(y_3+y_4w)/y_5\). By Step 1,
\[
a\,s\bar s+b\,t\bar t=\frac{a(y_1^2-\delta y_2^2)+b(y_3^2-\delta y_4^2)}{y_5^2}=\frac{n\,y_5^2}{y_5^2}=n .
\]
∎

Step 3 can also be done by positivity instead of the lemma: if \(y_5=0\), then \(a(y_1^2-\delta y_2^2)+b(y_3^2-\delta y_4^2)=0\); since \(a,b,-\delta\) are totally positive, the left side is a sum of squares with positive coefficients under every real embedding, which forces \(y_1=\dots=y_4=0\). The lemma has the advantage of not using positivity.

A second proof. By Landherr's theorem (Theorem 3 of [[hermitian-forms-local-global]]), Hermitian spaces over \(K\) are determined by their dimension, the class of the discriminant in \(F^\times/N(K^\times)\) and the signatures at the real places. The discriminants \(ab\) and \(abn^2\) of \(\langle a,b\rangle\) and \(\langle n,abn\rangle\) differ by \(n^2=n\bar n\), a norm, and both spaces are positive definite at every real place. So there is an isometry \(\gamma\colon\langle n,abn\rangle\to\langle a,b\rangle\), and the vector \(\gamma(e_1)=(s,t)\) has norm \(n\), that is \(a\,s\bar s+b\,t\bar t=n\). Landherr's theorem is itself derived from Hasse's norm theorem through the isotropy of forms in five variables. The formal statements contain both proofs, and both are used to prove Siegel mass ratios: the proof with the form in five variables gives one form of the mass ratio, which other lemmas use; in the global link of the final route, (HR) enters through the proof by Landherr's theorem, and only through the mass ratio of consecutive ranks {{status:code-review}}.

## Example

Take \(F=\mathbb Q(\sqrt3)\) and \(K=F(i)=\mathbb Q(\zeta_{12})\). The discriminant of \(K\) is \(144\) and that of \(F\) is \(12\), so \(d_K=d_F^2\,N(\mathfrak d_{K/F})\) gives \(N(\mathfrak d_{K/F})=1\): \(K/F\) is unramified at every finite place, and all hypotheses of the proposition hold. Take \(w=i\), \(\delta=-1\); \(a=b=1\) and \(n=3+\sqrt3\), which is \(4.732\) and \(1.268\) under the two real embeddings, hence totally positive. The form in five variables is
\[
x_1^2+x_2^2+x_3^2+x_4^2-(3+\sqrt3)x_5^2 ,
\]
and under the second real embedding its last coefficient is \(-(3-\sqrt3)<0\), so it is indefinite. One of its zeros is \(y=\bigl(\tfrac{1+\sqrt3}2,\tfrac{1+\sqrt3}2,1,0,1\bigr)\): \(2\cdot\bigl(\tfrac{1+\sqrt3}2\bigr)^2=2+\sqrt3\), and adding \(1\) gives \(3+\sqrt3\). Hence \(s=\tfrac{1+\sqrt3}2(1+i)\), \(t=1\), and \(s\bar s+t\bar t=(2+\sqrt3)+1=3+\sqrt3\).

An example of the lemma: over \(\mathbb Q\) the form \(x^2-y^2+z^2\) has the zero \(z=(1,1,0)\), whose third coordinate vanishes. Take \(i=3\), \(j=1\), \(\tau=-(1+1)/2=-1\) and \(y=e_3+e_1-z=(0,-1,1)\): \(Q(y)=0-1+1=0\) and \(y_3=1\).

The local conditions cannot be dropped: over \(\mathbb Q\), \(x^2+y^2-3z^2\) is indefinite over the reals but anisotropic over \(\mathbb Q_3\) (see the example of [[hermitian-forms-local-global]]); that is a form in three variables, and for five variables this obstruction does not occur.

## Role in this problem

(HR) is a local–global input to the computation of masses of Hermitian lattices: it is an input of the proof of the mass ratio of unimodular definite lattices of consecutive ranks (the Siegel mass ratio, [[siegel-mass-formula]]), where in the induction on the rank it is used to find, in a totally definite space, a vector whose norm is a given totally positive element. In [[global-link-proof]], the mass ratio of consecutive ranks holds for every family, and it comes exactly from (HR); it is one of the eleven closed conditions, and from there it enters the witness of the tied-chain condition. The mass ratio under volume (MV) and the genus mass in rank \(2\) (GM) are used only for "base volume equals mass" and have nothing to do with (HR). (HR) depends only on Hasse's norm theorem for quadratic extensions, and it is one of the few local–global arguments of the route that can be written out completely.

## Sources

- Serre 1973 (isotropy of forms in five variables over \(\mathbb Q_p\), the Hasse–Minkowski theorem over \(\mathbb Q\)); O'Meara 1963 (quadratic forms over number fields and local fields); Cassels 1978 (rational quadratic forms); Lam 2005 (isotropy of quaternary forms and their discriminant); Landherr 1936; Washington 1997 (discriminants of cyclotomic fields).
- alpoge-lean-archive: `src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BinaryHermitianRepresents.lean` (`GlobalTheory.Mass.binary_hermitian_represents`, the proof with five variables); `src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/ExistsCongrIffTraceFormsIsometricCm.lean` (`isotropic_adicCompletion_of_five_le`, `exists_norm_over_extension`, `isotropic_four`, `isotropic_add_four`, `isotropic_of_locally_isotropic`, `isotropic_of_indefinite`, `landherr_of_hasseNormSt`); `src/Development/AbelianVarietyTheory/Proofs/AdelicLatticeProofs/ExistsZeroCoordNeZero.lean` (`GlobalTheory.LocalQuad.HermClass.exists_zero_coord_ne_zero`); `src/Development/AbelianVarietyTheory/PublishedTheorems/Landherr₂/ExistsNormTensor.lean` (`HasseNormSt`); `src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/MassLandSt.lean` (`HermRepUnram`, `TotPos`); `src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/MassLandA.lean` (`exists_skew`); `src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/SiegelMassRatioUnimodularDefinite.lean` (`siegelMassRatio_holds`, which uses the proof with five variables); `src/Formalism/GL3MeanSquares/GenusMeanAsymptotics/UnimodularClassRepresentatives/SiegelMassRatioOfLI.lean` (`massConst_all`, `siegelMassRatio_of_LI`); the second proof: `src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/BinaryHermitianFormRepresentsTotallyPositive.lean` (`GlobalTheory.BinaryRep.represents_totallyPositive`), `HermRepUnram.lean` (`GlobalTheory.hermRepUnram`), used in `src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LinkGl.lean`.
- Numbers: the identities of the example checked directly under both real embeddings.
