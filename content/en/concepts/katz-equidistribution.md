## Statement

For one elliptic curve the square-root bound determines the modulus of the two inverse roots. In a family one can also ask how their phases vary. Fix an odd prime power \(q\) and consider the family
\[
E_\lambda:y^2=x(x-1)(x-\lambda),\qquad \lambda\ne0,1.
\]
For \(\lambda\in\mathbb F_{q^r}\setminus\{0,1\}\) write
\[
t_\lambda=\frac{q^r+1-\#E_\lambda(\mathbb F_{q^r})}{q^{r/2}}
\]
for the normalised trace. By the [[weil-conjectures|weight theorem]] and duality, the normalised eigenvalues are \(e^{i\theta_\lambda},e^{-i\theta_\lambda}\) for \(0\le\theta_\lambda\le\pi\), and \(t_\lambda=2\cos\theta_\lambda\).

As the extension degree \(r\) tends to infinity, the angles in this family are **equidistributed** with density \(\tfrac2\pi\sin^2\theta\,d\theta\). More precisely, for every continuous \(f:[-2,2]\to\mathbb C\),
\[
\lim_{r\to\infty}\frac1{q^r-2}\sum_\lambda f(t_\lambda)
=\frac1{2\pi}\int_{-2}^2f(t)\sqrt{4-t^2}\,dt .
\]
Equivalently, the normalised conjugacy classes are distributed by the invariant probability measure of \(\mathrm{SU}(2)\). The parameters and the extension degree vary within the same family.

## Proof

First cohomology of the family gives a locally constant rank-two sheaf on the parameter line. Its monodromy group describes the linear transformations induced as the parameter varies. For this family the geometric monodromy group is \(\mathrm{SL}_2\), and duality controls the determinant of Frobenius, making the normalised determinant one. The \(m\)-th symmetric power sheaf has normalised pointwise trace
\[
\frac{\sin((m+1)\theta_\lambda)}{\sin\theta_\lambda},
\]
with the endpoints interpreted by continuity. These are the irreducible characters of \(\mathrm{SU}(2)\), and they are polynomials in \(t_\lambda\).

For \(m>0\), the symmetric power has no vectors fixed by geometric monodromy. By duality the top compactly supported term in the [[grothendieck-lefschetz-trace|trace formula]] vanishes, and weights bound the remaining terms. For fixed \(m\) the sum of the normalised traces is \(O_{m,q}(q^{r/2})\). Dividing by the number of parameters, of order \(q^r\), gives an average tending to zero. The constant character has average one. These are also the integrals of the characters against invariant measure. Density of polynomials on the compact interval proves the assertion for continuous tests.

One way to compute monodromy is to examine the degenerations. Near parameters \(0\) and \(1\), two branch points collide. The local monodromy on first cohomology contains nontrivial unipotent transformations fixing distinct lines. The algebraic closure of the generated group therefore contains two opposite unipotent subgroups, which generate the determinant-one group. This geometric fact determines which terms in the proof have invariant vectors. Averaging over a subfamily can change the moments if the monodromy group becomes smaller and representations that formerly had no invariants acquire some.

## Examples

Take \(q=5\) and \(r=1\). The three parameters are \(2,3,4\). Each has three inputs where the right side is zero. At the two remaining inputs the right sides are \((1,4)\), \((3,2)\), and \((1,4)\), respectively. Thus the point counts are \(8,4,8\) and the normalised traces are \(-2/\sqrt5,2/\sqrt5,-2/\sqrt5\). Their second moment is \(4/5\). The limiting second moment is \(1\), since \(t^2-1\) is the symmetric-square character and integrates to zero. Three values in a small field need not approximate the full limiting law.

For one curve fixed over the base field, passing up the extensions gives traces \(2\cos(r\theta)\) from multiples of a single angle. The family theorem ranges over all parameters at each level and needs the monodromy of that parameter space.

## Role in this problem

The theorem separates two questions with different inputs. The modulus gives the unit-circle phases, and monodromy gives their distribution. [[pair-correlation-random-matrices|Pair correlation]] in the next chapter likewise concerns statistics beyond zero location. The [part on host fields and auxiliary primes](#/book/part-host) of the proof route uses [[jacobi-sums-over-primes|character averages over primes]], obtained through prime counts in progressions and quadratic character estimates. Here the averaging takes place in a geometric family over finite fields.

## Sources

Deligne 1980 (*La conjecture de Weil. II*, for weights and equidistribution). Katz 1988 (*Gauss Sums, Kloosterman Sums, and Monodromy Groups*). Katz–Sarnak 1999 (*Random Matrices, Frobenius Eigenvalues, and Monodromy*).
