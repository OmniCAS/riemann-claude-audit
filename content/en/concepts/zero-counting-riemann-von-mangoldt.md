## Statement

For \(T>0\), let \(N(T)\) be the number of non-trivial zeros \(\rho=\beta+i\gamma\) with \(0<\gamma\le T\), counted with multiplicity.

Theorem (the Riemann–von Mangoldt formula). For \(T\ge2\),
\[
N(T)=\frac T{2\pi}\log\frac T{2\pi}-\frac T{2\pi}+\frac78+S(T)+O\Bigl(\frac1T\Bigr),\qquad S(T)=O(\log T).
\]
Here, when \(T\) is not the imaginary part of a zero, \(S(T)=\frac1\pi\arg\zeta(\tfrac12+iT)\), the argument being obtained by continuous variation along the path \(2\to2+iT\to\tfrac12+iT\), starting from \(\arg\zeta(2)=0\). In particular \(N(T)=\frac T{2\pi}\log\frac T{2\pi}-\frac T{2\pi}+O(\log T)\).

More precisely, let \(\vartheta(T)\) be the argument of \(\pi^{-iT/2}\Gamma(\tfrac14+\tfrac{iT}2)\), varying continuously with \(\vartheta(0)=0\). Then for every \(T>0\) that is not the imaginary part of a zero,
\[
N(T)=\frac{\vartheta(T)}\pi+1+S(T).
\]
The function \(\vartheta\) appears again in the next section, [[hardy-z-function]].

Corollary. \(N(T+1)-N(T)=O(\log T)\); near height \(T\), the average spacing between consecutive zeros is \(2\pi/\log\frac T{2\pi}\); \(\sum_\rho|\rho|^{-1}\) diverges, while \(\sum_\rho|\rho|^{-1-\varepsilon}\) converges for every \(\varepsilon>0\).

## Proof

Let \(T\) not be the imaginary part of a zero, and let \(R\) be the rectangle with vertices \(2,\ 2+iT,\ -1+iT,\ -1\). By [[critical-strip-line]], \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) is entire, and its zeros inside \(R\) are exactly the non-trivial zeros with \(0<\gamma<T\); \(\xi\) is positive on the real axis (it is real, has no real zeros, and \(\xi(0)=\tfrac12\)). By the argument principle, \(2\pi N(T)\) is the change of \(\arg\xi\) once around \(\partial R\). On the bottom side the argument does not change. Since \(\xi(s)=\xi(1-s)=\overline{\xi(1-\bar s)}\), the change along the left half of the path, \(\tfrac12+iT\to-1+iT\to-1\), equals the change along the right half \(L:\ 2\to2+iT\to\tfrac12+iT\), so \(\pi N(T)=\Delta_L\arg\xi(s)\).

Write \(\xi(s)=(s-1)\pi^{-s/2}\Gamma(\tfrac s2+1)\zeta(s)\) and compute the change of argument of each factor along \(L\): \(\Delta_L\arg(s-1)=\arg(-\tfrac12+iT)=\tfrac\pi2+O(1/T)\); \(\Delta_L\arg\pi^{-s/2}=-\tfrac T2\log\pi\); by Stirling's formula ([[gamma-function]]),
\[
\Delta_L\arg\Gamma(\tfrac s2+1)=\operatorname{Im}\log\Gamma(\tfrac54+\tfrac{iT}2)=\frac T2\log\frac T2-\frac T2+\frac{3\pi}8+O\Bigl(\frac1T\Bigr);
\]
and finally \(\Delta_L\arg\zeta(s)=\pi S(T)\). Adding and dividing by \(\pi\) gives the formula of the theorem. At \(s=\tfrac12+iT\) we have \((s-1)\cdot\tfrac s2=-\tfrac12(\tfrac14+T^2)<0\), so the argument of the product of the first three factors is \(\vartheta(T)+\pi\), which gives the identity \(N(T)=\vartheta(T)/\pi+1+S(T)\).

It remains to show \(S(T)=O(\log T)\). Along the vertical segment \(2\to2+iT\), \(\operatorname{Re}\zeta(2+it)\ge1-\sum_{n\ge2}n^{-2}=2-\zeta(2)>0\), so the argument changes by less than \(\pi/2\). Along the horizontal segment one uses the partial fractions given by the [[hadamard-product]]: for \(-1\le\sigma\le2\),
\[
\frac{\zeta'}{\zeta}(\sigma+iT)=\sum_{|\gamma-T|<1}\frac1{\sigma+iT-\rho}+O(\log T),
\]
and only \(O(\log T)\) zeros satisfy \(|\gamma-T|<1\). Integrate the imaginary part as \(\sigma\) goes from \(2\) to \(\tfrac12\): each term \(\tfrac1{s-\rho}\) corresponds to a change of \(\arg(s-\rho)\) of at most \(\pi\), and the remainder contributes \(O(\log T)\). So \(S(T)=O(\log T)\). The first two statements of the corollary follow directly from the formula for \(N(T)\); by partial summation, \(\sum_{0<\gamma\le T}\gamma^{-1}\asymp\log^2T\), while \(\sum_{\gamma>0}\gamma^{-1-\varepsilon}=\int_1^\infty t^{-1-\varepsilon}dN(t)\) converges.

## Examples

At \(T=100\), \(T/2\pi\approx15.9155\) and \(\log(T/2\pi)\approx2.76730\), so the main term is
\[
15.9155\times2.76730-15.9155+0.875\approx29.002 ,
\]
while \(N(100)=29\). The table compares the main term with the actual count; \(S(T)\) is computed from the identity \(S(T)=N(T)-\vartheta(T)/\pi-1\):
\[
\begin{array}{ccccc}
T & 30 & 50 & 100 & 1000\\
\vartheta(T)/\pi+1 & 3.565 & 9.423 & 29.002 & 648.616\\
N(T) & 3 & 10 & 29 & 649\\
S(T) & -0.565 & 0.577 & -0.002 & 0.384
\end{array}
\]
Following \(\arg\zeta\) directly along the path gives the same values of \(S(30)\), \(S(50)\) and \(S(100)\). At these heights \(S(T)\) is smaller than \(1\): it grows extremely slowly, and the bound \(O(\log T)\) is far from sharp.

The density of zeros increases slowly with the height. Near \(T=1000\) the average spacing is about \(2\pi/\log(1000/2\pi)\approx1.24\); in fact \(N(900)=569\), so the interval \((900,1000]\) contains \(80\) zeros, against a difference of main terms of about \(79.87\). For the computation of the zeros up to height 1000 see [the computations page](#/computations?at=zeta-zeros-1000).

## Role in this problem

The formula for \(N(T)\) is a basic input to many arguments about zeros. By the corollary, \(\prod_\rho(1-s/\rho)\) does not converge absolutely, so the product expansion of \(\xi\) needs the convergence factors \(e^{s/\rho}\) or a pairing of conjugate zeros ([[hadamard-product]]); it also bounds the sum over zeros in the truncated [[explicit-formula]], for instance \(\sum_{|\gamma|\le T}|\rho|^{-1}=O(\log^2T)\) under the [[riemann-hypothesis]], which gives \(\psi(x)=x+O(\sqrt x\log^2x)\). In numerical verification, the sign changes of Hardy's function count the zeros on the critical line, while the formula for \(N(T)\) and the average behaviour of \(S(T)\) confirm the total number of zeros in the strip; when the two agree, all zeros up to that height lie on the line ([[numerical-verification-rh]]). The spacings of zeros must be normalised by \(\frac{\log(T/2\pi)}{2\pi}\) before their statistics can be compared ([[pair-correlation-random-matrices]]), and zero-density estimates count the zeros with \(\beta\ge\sigma\) and compare them with \(N(T)\) ([[zero-density-estimates]]). Under RH, \(S(T)=O(\log T/\log\log T)\).

For a primitive character \(\chi\) modulo \(q\), the same method gives \(\frac T\pi\log\frac{qT}{2\pi}-\frac T\pi+O(\log qT)\) zeros with \(|\gamma|\le T\), and a local count: there are \(O(\log(q(|t|+2)))\) zeros with \(|\gamma-t|\le1\). The code does not count zeros. [[choice-of-d]] counts the primes \(d\) for which some twist has a zero in a given rectangle; this comes from a mean value of theta series and the three-lines theorem, not from the zero-counting formula; the one-sided criterion uses only the poles of the transform of the prime remainder ([[one-sided-criterion]]). The book's proof of Theorem 3 of [[existence-of-data]] (primes in logarithmic windows) does use the local count above, through the [[siegel-walfisz|Siegel–Walfisz theorem]], whose proof bounds the sum over zeros in the truncated explicit formula with it; the code instead proves that theorem with Newman's contour method.

## Sources

- Riemann (1859) stated the formula; von Mangoldt (1895, 1905) proved it.
- Titchmarsh 1986; Davenport 2000; Edwards 1974: \(N(T)\), \(S(T)\) and the counting of zeros of Dirichlet L-functions.
- Lean, commit `72fead10`: no declaration of the code counts zeros; Theorem 3 of [[existence-of-data]] is `New.exists_prime_modEq_one_log_mem` (`Lib/Analytic/Primes.lean`), proved by Newman's method.
- The values in the table and \(N(900)\): computed with mpmath; for \(N(1000)=649\) see the computations page.
