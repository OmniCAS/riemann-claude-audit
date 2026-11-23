## Content

The spectral proposal begins with a change of variable in the completed function. Write \(\Xi(z)=\xi(\tfrac12+iz)\), where \(\xi\) is the completed Riemann zeta function with the poles removed. It is entire and even, and \(\Xi(\bar z)=\overline{\Xi(z)}\). A non-trivial zero \(\rho=\beta+i\gamma\) corresponds to the zero
\[
z=\gamma+i(\tfrac12-\beta).
\]
Thus the Riemann Hypothesis says that \(\Xi\) has only real zeros. The **spectral realisation proposal** is to construct a self-adjoint operator from arithmetic or geometry whose spectrum consists of these \(z\), with multiplicity.

One precise goal is to construct a self-adjoint operator with compact resolvent on a complex Hilbert space. Suppose its nonzero spectrum comes in pairs \(\pm\lambda_n\), with \(\lambda_n>0\) and \(\sum_n\lambda_n^{-2}<\infty\). If one also establishes the entire-function identity
\[
\Xi(z)=\Xi(0)\prod_{n\ge1}\left(1-\frac{z^2}{\lambda_n^2}\right),
\]
the product converges locally uniformly and is nonzero away from the factor zeros. The reality of the spectrum given by self-adjointness is then exactly the required reality of the zeros of \(\Xi\). A suitable trace identity could also identify the spectrum, provided its test functions detect every zero and its spectral multiplicities agree with the zero multiplicities.

There are two difficulties. For an unbounded operator, a formal inner-product symmetry shows only that it is symmetric on the stated domain. Self-adjointness requires control of the adjoint domain or a proof that the chosen closure is self-adjoint. Even with a self-adjoint operator, identifying its full spectrum with the zeros of \(\Xi\) requires an identity involving primes or the function itself. Putting the ordinates of the zeros on a diagonal would give real numbers while discarding the coordinate \(\tfrac12-\beta\). The Frobenius spectrum of the preceding chapter is informative precisely because a trace formula links the entire spectrum to the point count.

## Examples

Take the two-dimensional self-adjoint matrix
\[
H=\begin{pmatrix}0&1-2i\\1+2i&0\end{pmatrix},\qquad H^2=5I.
\]
It has trace zero, so its eigenvalues are \(\sqrt5\) and \(-\sqrt5\). Normalising the determinant by its value at \(z=0\) gives
\[
\frac{\det(H-zI)}{\det H}=1-\frac{z^2}{5}.
\]
Using \(\rho=\tfrac12+iz\) to move the two roots back to the complex plane gives \(\tfrac12\pm i\sqrt5\). This finite-dimensional computation shows how a spectral identity would yield a critical line. The problem is to obtain an equally exact identity for \(\Xi\).

The domain issue can be calculated with a differential operator. On \([0,1]\), integration by parts for \(-i\,d/dx\) on functions with square-integrable first weak derivative leaves the boundary term \(-i[f(x)\overline{g(x)}]_0^1\). Requiring the functions to vanish at both endpoints kills the boundary term, but functions in the adjoint domain can have arbitrary endpoint values. The operator is only symmetric on this domain. With \(f(1)=e^{i\theta}f(0)\), the same integration formula gives the same boundary condition on the adjoint domain, so the operator is self-adjoint. Solving \(-if'=\lambda f\) gives \(f(x)=ce^{i\lambda x}\) and eigenvalues \(\theta+2\pi n\) for \(n\in\mathbb Z\). At \(\theta=\pi\) the nearest eigenvalues to zero are \(\pm\pi\). The differential expression stayed the same, while its domain determined the spectrum. Even after calculating a real spectrum, one still has to establish that it has the required zero distribution.

## Role in this problem

The hope of placing primes and eigenvalues on opposite sides of a trace identity echoes the [[explicit-formula|explicit formula]]. The next section considers the local spacings expected of such a spectrum. The [[windowed-landau-criterion|windowed criterion]] in the [analytic framework](#/book/part-statement) of the proof route also seeks to exclude off-line zeros from the prime side, using a one-sided bound on a sequence of windows.

## Sources

Edwards 1974. Berry–Keating 1999 (*The Riemann zeros and eigenvalue asymptotics*). Connes 1999 (*Trace formula in noncommutative geometry and the zeros of the Riemann zeta function*).
