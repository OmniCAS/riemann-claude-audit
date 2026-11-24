## Statement

Let \(g\) be a prime, \(\mathbb F_g\) the field with \(g\) elements and \(\overline{\mathbb F}_g\) an algebraic closure.

Definition (label data). A **Teichmüller label datum** consists of a multiplicative map \(\tau\colon\overline{\mathbb F}_g\to\mathbb C\) that is injective on non-zero elements, and for every \(d\ge1\) an element \(\gamma_d\in\overline{\mathbb F}_g\) of order \(g^d-1\) (a generator of \(\mathbb F_{g^d}^\times\)), compatible under norms: \(\gamma_{de}^{(g^{de}-1)/(g^d-1)}=\gamma_d\). For \(x\in\mathbb F_{g^d}^\times\), let \(\theta_x\) be the character of \(\mathbb F_{g^d}^\times\) with \(\theta_x(\gamma_d^k)=\tau(x)^k\); it is well defined because \(x^{g^d-1}=1\) and \(\tau\) is multiplicative, so \(\tau(x)^{g^d-1}=1\).

An irreducible character \(\chi\) of \(\mathrm{GL}_d(\mathbb F_g)\) is **cuspidal** if for every \(0<a<d\) the mean of \(\chi\) over the unipotent radical of the parabolic subgroup with blocks \((a,d-a)\) vanishes ([[cuspidal-characters-gl-finite]]).

Statement (G) (Green's parametrisation). For every prime \(g\), every Teichmüller label datum and every \(d\ge1\), there is a map \(P\mapsto\chi_P\) from the monic irreducible polynomials in \(\mathbb F_g[X]\) of degree \(d\) with non-zero constant term to class functions on \(\mathrm{GL}_d(\mathbb F_g)\) such that:

(i) \(\chi_P\) is an irreducible cuspidal character with \(\chi_P(1)=\prod_{i=1}^{d-1}(g^i-1)\), and satisfies Green's formula: for every root \(x\) of \(P\), every \(y\in\mathrm{GL}_d(\mathbb F_g)\) with irreducible characteristic polynomial, and every root \(z\) of that characteristic polynomial,
\[
\chi_P(y)=(-1)^{d-1}\sum_{i=0}^{d-1}\theta_x\bigl(z^{g^i}\bigr);
\]

(ii) \(P\mapsto\chi_P\) is injective;

(iii) every irreducible cuspidal character is some \(\chi_P\).

This is Green's theorem on the cuspidal characters of \(\mathrm{GL}_d(\mathbb F_q)\) in the case where \(q=g\) is prime: the cuspidal characters correspond bijectively to the Frobenius orbits of regular characters of \(\mathbb F_{q^d}^\times\), and \(\theta_x\) is regular exactly when \(x\) has degree \(d\), the Frobenius orbit corresponding to the minimal polynomial \(P\) of \(x\).

Proposition (the irreducibility link). Assume (G), let \(\mathcal A\) be a family class and \(c_{Ic}>0\), and suppose that the following condition is closed on the design class \(D_3(\mathcal A)\) ([[global-link-proof]]): eventually every member has a row system whose label count is good and injective, which has the join property, and whose number of rows satisfies a lower bound with constant \(c_{Ic}\). Then (LIRR) is closed on \(D_3(\mathcal A)\): eventually \(0\le\delta\le\exp(-x^{\varepsilon/(7J)})\).

## Proof

In the formal statements (G) is not a hypothesis: it is derived from Green's published statement on regular characters, which is a formalised literature statement ([the formalised classical theorems](#/book/part-literature)).

The proof of the proposition goes as follows. \(\delta\) is the defect of the slope inequality, defined by the ratio of the dimension of the space of rows to the total dimension: \(D_{\mathrm{rows}}=(1-\delta)D_{\mathrm{all}}\). The rows carry labels, determined by the Teichmüller data of the host at the two auxiliary primes \(g_0,g_1\). By (G), the label weights of the selected types are admissible: every label corresponds to a cuspidal character whose degree is given by (i), and different polynomials give different characters. Combining this with the label count, the join property and the lower bound for the number of rows in the hypothesis, at large enough scales the space of rows fills almost all of the total dimension, which gives \(\delta\le\exp(-x^{\varepsilon/(7J)})\); the constraint \(\varepsilon\le1\) is closed on the design class automatically. The lower bound for the number of rows itself comes from counting discrete series and belongs to [the archimedean side](#/book/a-frame). Closedness follows from Proposition 1 of [[closed-conditions]]. ∎

## Example

\(d=1\): \(\mathrm{GL}_1(\mathbb F_g)=\mathbb F_g^\times\) has no proper parabolic subgroup, every character is cuspidal, and the degree is the empty product \(1\); the monic polynomials of degree one with non-zero constant term are \(X-c\) with \(c\in\mathbb F_g^\times\), \(g-1\) of them, matching the \(g-1\) characters.

\(g=2\), \(d=2\): \(\mathrm{GL}_2(\mathbb F_2)\cong S_3\). The only monic irreducible quadratic with non-zero constant term is \(X^2+X+1\). The number of cuspidal characters is \(\tfrac12q(q-1)=1\), of degree \(q-1=1\): it is the sign character of \(S_3\). Checking Green's formula: the elements with characteristic polynomial \(X^2+X+1\) are the elements of order \(3\) in \(S_3\), and their root \(z\) generates \(\mathbb F_4^\times\); \(\theta_x\) is a non-trivial character of \(\mathbb F_4^\times\), \(\theta_x(z)+\theta_x(z^2)=\omega+\omega^2=-1\), and multiplying by \((-1)^1\) gives \(1\), the sign of a \(3\)-cycle.

\(g=3\), \(d=2\): there are \((3^2-3)/2=3\) monic irreducible quadratics with non-zero constant term, and \(\tfrac12\cdot3\cdot2=3\) cuspidal characters, each of degree \(2\).

## Role in this problem

(G) is one of the three top-level hypotheses of the final assembly ([[g-v-h-imply-zf]]). It is used in one place only: the irreducibility link, that is the link condition (LIRR), which controls the defect \(\delta\) in the frame theorem and enters (H9) and (H11) of [[bookkeeping-lemma]]. [[shape-theorem]] takes (G) as a premise and passes the irreducibility link to [[assembly-theorem]] as one of its nine closed conditions. The formalisation covers only prime \(g\); the case of prime powers \(q\) is not used.

## Sources

- Green 1955 (the characters of the finite general linear groups); Digne–Michel 1991 (cuspidal characters in Deligne–Lusztig theory).
- paper-jaswal-zenodo §2.4 (Green's parametrisation is proved from the statement on regular characters and used in the proof of TopG).
- paper-adriazola-route §4.6 (the counting side of LinkS and LinkIRR: counting discrete series in spaces of cusp forms).
- alpoge-lean-archive: `Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/LabelDatum.lean` (`GlobalTheory.GLq.Green`, `LabelDatum`, `IsCusp`, `IsCuspOf`, `IsPrimeLab`, `thetaOf`); `Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SumRangeEqRoots.lean` (`green_of_regular`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LinkIrr.lean` (`GlobalTheory.Top.Irr.closed_linkIRR_of_join_count`, which calls `admissibleLabelWeights_of_greenCuspidalParametrisation`); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkIRR`).
