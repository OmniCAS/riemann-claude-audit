## Content

The function \(\zeta\) of the previous sections is defined by a series that converges only for \(\operatorname{Re}s>1\), and yet it is spoken of as a function on \(\mathbb C\setminus\{1\}\). This section explains what that means and why it is justified. Below, a **domain** is a non-empty connected open set.

### The identity theorem and uniqueness of continuation

The identity theorem ([[identity-theorem-isolated-zeros]]): let \(U\) be a domain and \(f,g\) holomorphic on \(U\). If \(f=g\) on a set with an accumulation point in \(U\), for example on some non-empty open subset, then \(f=g\) on all of \(U\). The point of the proof is that the set of points at which all Taylor coefficients of \(f-g\) vanish is both open and closed, and \(U\) is connected.

Let \(V\subset U\) be a non-empty open set, \(U\) a domain and \(f\) holomorphic on \(V\). If \(F\) is holomorphic on \(U\) and \(F|_V=f\), then \(F\) is called an **analytic continuation** of \(f\) to \(U\). There is at most one such \(F\): two continuations agree on the non-empty open set \(V\), hence on \(U\) by the identity theorem. Meromorphic continuations are unique as well, because the poles of two meromorphic functions together form a discrete set, and \(U\) with these points removed is still a domain.

Uniqueness does not give existence. On \(V=\{|z-1|<1\}\) the principal logarithm \(\operatorname{Log}z\) can be continued along any path in \(\mathbb C\setminus\{0\}\), but it has no holomorphic continuation to the domain \(U=\mathbb C\setminus\{0\}\): such a continuation \(F\) would satisfy \(F'=1/z\), so that \(\oint_{|z|=1}dz/z=0\), whereas this integral equals \(2\pi i\). So to say that \(\zeta\) continues to \(\mathbb C\setminus\{1\}\) one has to exhibit a representation that makes sense on a larger domain, such as the partial summation formula and the theta integral of [[riemann-zeta-function]], or the integral representation of [[hurwitz-zeta]].

### Values outside the series

The holomorphic function defined by \(\sum n^{-s}\) on \(\operatorname{Re}s>1\) has a meromorphic continuation to \(\mathbb C\), holomorphic on \(\mathbb C\setminus\{1\}\) with a pole at \(s=1\). By uniqueness, every construction gives the same function. For \(\operatorname{Re}s\le1\) and \(s\neq1\), \(\zeta(s)\) means the value of this function; at \(s=1\) there is no value. The same holds for Dirichlet \(L\)-functions ([[dirichlet-l-function]]).

Uniqueness also preserves identities: an identity proved on \(\operatorname{Re}s>1\) from the series or the Euler product holds on a whole domain as soon as both sides are meromorphic there. Conjugation symmetry is an example. The function \(s\mapsto\overline{\zeta(\bar s)}\) is holomorphic on \(\mathbb C\setminus\{1\}\) (conjugating both the argument and the value of a holomorphic function gives a holomorphic function), and on \(\operatorname{Re}s>1\) it equals \(\zeta(s)\) term by term, because the coefficients of the series are real. By the identity theorem, \(\zeta(\bar s)=\overline{\zeta(s)}\) everywhere on \(\mathbb C\setminus\{1\}\), so the zeros of \(\zeta\) are symmetric about the real axis.

## Examples

The geometric series \(\sum_{n\ge0}z^n\) converges only for \(|z|<1\), but the function it defines, \(1/(1-z)\), is holomorphic on \(\mathbb C\setminus\{1\}\). Its value at \(z=2\) is \(-1\); this does not mean that \(1+2+4+\cdots\) converges to \(-1\). In the same way \(\zeta(-1)=-\tfrac1{12}\) is a value of the continuation, not the sum of \(1+2+3+\cdots\).

The alternating zeta function \(\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) gives an elementary continuation of \(\zeta\). For \(\operatorname{Re}s>1\), subtracting twice the even terms from \(\zeta(s)\) gives
\[
\eta(s)=\zeta(s)-2\cdot2^{-s}\zeta(s)=\bigl(1-2^{1-s}\bigr)\zeta(s).
\]
The coefficients \((-1)^{n-1}\) of \(\eta\) have bounded partial sums, so its series converges and is holomorphic for \(\operatorname{Re}s>0\) ([[dirichlet-series]]). Hence \(\zeta(s)=\eta(s)/(1-2^{1-s})\) continues \(\zeta\) to \(\operatorname{Re}s>0\), with possible exceptions at the points \(s=1+2\pi ik/\log2\) where \(1-2^{1-s}=0\). By uniqueness this continuation coincides with the one obtained by partial summation; the latter is holomorphic away from \(s=1\), so the points with \(k\neq0\) are removable, that is, \(\eta\) vanishes there.

At \(s=1\), \(1-2^{1-s}=(s-1)\log2+O\bigl((s-1)^2\bigr)\) and \(\zeta(s)=\tfrac1{s-1}+O(1)\), so \(\eta(1)=\log2\), which is \(1-\tfrac12+\tfrac13-\cdots=\log2\). At \(s=\tfrac12\), numerically \(\eta(\tfrac12)\approx0.604899\) and \(1-2^{1/2}\approx-0.414214\), so \(\zeta(\tfrac12)\approx-1.460355\). This value is not the sum of the divergent series \(\sum n^{-1/2}\) but a value of the continuation.

## Role in this problem

The Riemann Hypothesis is a statement about the continuation: the non-trivial zeros all lie in \(0<\operatorname{Re}s<1\), where the series of \(\zeta\) diverges. That the functional equation, the identities coming from the Euler product and conjugation symmetry can be used on the whole plane rests on the uniqueness of continuation.

The main line uses this in three places. The final statements are about the continued \(\zeta\) and \(L(s,\chi)\) ([[final-statement-rh]]). Lemma 4 of [[endgame-reduction]] compares \(L(s,\chi)\) with the \(L\)-function of the primitive character inducing it through the Euler products on \(\operatorname{Re}s>1\), and uniqueness extends the identity to the whole plane. In [[one-sided-criterion]], \(G_q\) is built from logarithmic derivatives and is meromorphic on \(\mathbb C\), while the transform \(\Phi\) of the prime remainder is at first defined by an integral only on \(\operatorname{Re}s>2\); the conclusion of the criterion is about the poles of the continuation of \(\Phi\), and Lemma 6 and Proposition 9 both use uniqueness to carry identities that the integral satisfies where it converges over to the continuation.

## Sources

- Ahlfors 1979 (L. V. Ahlfors, *Complex Analysis*, 3rd ed.): the identity theorem, analytic continuation, the multivaluedness of the logarithm.
- Titchmarsh 1986: the various continuations of \(\zeta\) and the function \(\eta\).
- Liu, *The Rhythm of Primes*, Lemmas 4.5–4.6 (p. 17), Proposition 5.5 (p. 20), Lemma B.16 (p. 463).
- Lean, commit `72fead10`: `New.ofReal_re_logDerivMean_one` (`New/Reduction/Zeros/PrimeError.lean`); `New.eventuallyEq_of_eq_far_right` (`Lib/Analytic/Landau.lean`); Mathlib's `DirichletCharacter.LFunction_changeLevel`.
