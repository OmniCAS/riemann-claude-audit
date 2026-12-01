## Definition

The **completed zeta function** is
\[
\Lambda(s)=\Gamma_{\mathbb R}(s)\,\zeta(s)=\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s),
\]
where \(\Gamma_{\mathbb R}\) is as in [[gamma-function]]. By the [[functional-equation-zeta]], \(\Lambda\) is meromorphic on \(\mathbb C\) with exactly two simple poles, at \(s=1\) with residue 1 and at \(s=0\) with residue \(-1\); moreover \(\Lambda(1-s)=\Lambda(s)\) and \(\Lambda(\bar s)=\overline{\Lambda(s)}\). Multiplying by \(\tfrac12s(s-1)\) removes the two poles and gives Riemann's **\(\xi\) function**
\[
\xi(s)=\tfrac12s(s-1)\Lambda(s),
\]
an entire function with \(\xi(1-s)=\xi(s)\) and \(\xi(0)=\xi(1)=\tfrac12\).

### Zeros

The zeros of \(\Lambda\) (equivalently, of \(\xi\)) are exactly the non-trivial zeros of \(\zeta\), with the same multiplicities, and they all lie in the open strip \(0<\operatorname{Re}s<1\).

The proof goes through four regions. For \(\operatorname{Re}s>1\), \(\Gamma_{\mathbb R}(s)\) is finite and non-zero and \(\zeta(s)\neq0\) ([[euler-product]]), so \(\Lambda(s)\neq0\). On the line \(\operatorname{Re}s=1\), \(s\neq1\), we have \(\zeta(s)\neq0\) ([[zeta-nonvanishing-re-one]]), so again \(\Lambda(s)\neq0\). By \(\Lambda(1-s)=\Lambda(s)\), \(\Lambda\) does not vanish for \(\operatorname{Re}s<0\), nor on \(\operatorname{Re}s=0\) with \(s\neq0\). At \(s=0,1\), \(\Lambda\) has poles, and \(\xi(0)=\xi(1)=\tfrac12\neq0\). So the zeros of \(\xi\) all lie in \(0<\operatorname{Re}s<1\); there \(\Gamma_{\mathbb R}\) and \(\tfrac12s(s-1)\) are holomorphic and non-zero, so \(\xi\), \(\Lambda\) and \(\zeta\) have the same order of vanishing at every point.

Recovering \(\zeta\) from \(\Lambda\) should be written as an identity of meromorphic functions,
\[
\zeta(s)=\Lambda(s)\cdot\frac1{\Gamma_{\mathbb R}(s)},
\]
where \(1/\Gamma_{\mathbb R}\) is entire with simple zeros at \(0,-2,-4,\dots\). At these points one cannot divide pointwise. At \(s=-2n\) with \(n\ge1\), \(\Lambda\) is finite and non-zero and \(\zeta\) has a simple zero, a [[trivial-zeros|trivial zero]]; at \(s=0\) the simple pole of \(\Lambda\) cancels the simple zero of \(1/\Gamma_{\mathbb R}\), and \(\zeta(0)=\lim_{s\to0}(-1/s)/(2/s)=-\tfrac12\).

There is another way to remove the poles: \(\Lambda(s)+\tfrac1s+\tfrac1{1-s}\) is also entire and invariant under \(s\mapsto1-s\). But its zeros have nothing to do with those of \(\zeta\); the zeros are studied through \(\Lambda\) or \(\xi\).

## Intuition

The representation obtained from the theta function,
\[
\Lambda(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\,\omega(x)\,\frac{dx}x,\qquad \omega(x)=\sum_{n\ge1}e^{-\pi n^2x},
\]
shows three things: both poles come from \(\tfrac1{s(s-1)}\); the integral term is invariant under \(s\mapsto1-s\); and the integral term is bounded in every vertical strip.

\(\Gamma_{\mathbb R}(\sigma+it)\) decays like \(e^{-\pi|t|/4}\), while \(\zeta\) grows only polynomially in vertical strips, so \(\Lambda\) becomes small quickly in the vertical direction. On the critical line, by \(\Lambda(\bar s)=\overline{\Lambda(s)}\) and the symmetry,
\[
\Lambda(\tfrac12+it)=\Lambda(\tfrac12-it)=\overline{\Lambda(\tfrac12+it)},
\]
so \(t\mapsto\Lambda(\tfrac12+it)\) is a real function. It differs from the [[hardy-z-function]] \(Z(t)\) only by a positive factor: \(\Lambda(\tfrac12+it)=\pi^{-1/4}|\Gamma(\tfrac14+\tfrac{it}2)|\,Z(t)\). Each sign change of this real function is a zero of odd order on the critical line; counting zeros on the line means counting these sign changes.

## Examples

Near \(s=1\), \(\Lambda(s)=\tfrac1{s-1}+O(1)\), so \(\xi(s)=\tfrac12s(s-1)\Lambda(s)\to\tfrac12\). Near \(s=0\), \(\Lambda(s)=\Lambda(1-s)=-\tfrac1s+O(1)\), so \(\xi(s)\to\tfrac12\cdot(-1)\cdot(-1)=\tfrac12\). This also shows that the residue at \(s=0\) is \(-1\).

At \(s=\tfrac12\), \(\pi^{-1/4}\approx0.751126\), \(\Gamma(\tfrac14)\approx3.625610\) and \(\zeta(\tfrac12)\approx-1.460355\), so
\[
\Lambda(\tfrac12)\approx-3.976966,\qquad \xi(\tfrac12)=\tfrac12\cdot\tfrac12\cdot\bigl(-\tfrac12\bigr)\Lambda(\tfrac12)\approx0.497121 .
\]

That \(\Lambda\) has no real zeros in \((0,1)\) can be proved directly from the representation above. For real \(0<s<1\) and \(x\ge1\), both \(x^{s/2}\) and \(x^{(1-s)/2}\) are at most \(x^{1/2}\); and \(\omega(x)\le\sum_{n\ge1}e^{-\pi nx}\le e^{-\pi x}/(1-e^{-\pi})\). So the integral term lies between 0 and
\[
2\int_1^\infty x^{-1/2}\omega(x)\,dx\le\frac{2}{1-e^{-\pi}}\int_1^\infty e^{-\pi x}\,dx=\frac{2e^{-\pi}}{\pi(1-e^{-\pi})}\approx0.0288 ,
\]
while \(\tfrac1{s(s-1)}\le-4\). Hence \(\Lambda(s)\le-4+0.0288<0\) on all of \((0,1)\), and so \(\zeta(s)<0\). At \(s=\tfrac12\) the actual value of the integral term is about \(0.0230\), consistent with \(-4+0.0230\approx-3.9770\).

On the critical line take \(t=14\): \(\Lambda(\tfrac12+14i)\approx-2.0514\times10^{-6}\) and \(Z(14)\approx-0.10563\) have the same sign, and their ratio is \(\pi^{-1/4}|\Gamma(\tfrac14+7i)|\approx1.942\times10^{-5}\). At the first zero, \(t\approx14.1347\), \(\Lambda(\tfrac12+it)\) changes from negative to positive. For a numerical check of \(\xi(s)=\xi(1-s)\) see [the computations](#/computations?at=functional-equations).

## Role in this problem

The Riemann Hypothesis can be stated entirely in terms of \(\xi\): all zeros of \(\xi\) lie on \(\operatorname{Re}s=\tfrac12\). Put \(\Xi(z)=\xi(\tfrac12+iz)\), an even entire function of the complex variable \(z\) that is real on the real axis; the Riemann Hypothesis is equivalent to all zeros of \(\Xi\) being real. \(\xi\) is an entire function of order 1 and can be written as a product over its zeros ([[hadamard-product]]), which leads to the [[explicit-formula]].

The last step of the main line uses \(\Lambda\) ([[endgame-reduction]]). If \(\zeta(s)=0\) and \(s\) is not one of \(1,0,-2,-4,\dots\), then \(\Gamma_{\mathbb R}(s)\) is finite, so \(\Lambda(s)=0\), \(\Lambda(1-s)=0\) and \(\zeta(1-s)=0\). Thus \(s\) and \(1-s\) are both zeros, at least one of them has real part \(\ge\tfrac12\), with equality only when \(\operatorname{Re}s=\tfrac12\); so if \(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac12\) other than at \(s=1\), then \(\operatorname{Re}s=\tfrac12\). The point \(s=0\) needs separate treatment: there both \(\Lambda\) and \(\Gamma_{\mathbb R}\) have poles, and their ratio \(\zeta(0)=-\tfrac12\) is not zero. For a non-principal primitive character the completed \(L\)-function is entire ([[completed-dirichlet-l-function]]), and the same derivation reflects zeros in the critical strip from \(\chi\) to \(\bar\chi\).

## Common pitfalls

The notation \(\Lambda\) is overloaded: \(\Lambda(s)\) is the completed zeta function, \(\Lambda(n)\) the von Mangoldt function; the argument tells them apart. Some books write \(\xi(z)\) for \(\xi(\tfrac12+iz)\); check the convention when reading the literature.

## Sources

- Riemann 1859: the function \(\xi\) and the form \(\Xi\).
- Titchmarsh 1986: the function \(\xi\), the theta function representation, realness on the critical line.
- Davenport 2000: the completed zeta function and \(\xi(s)\).
- Edwards 1974: the notations \(\xi\) and \(\Xi\).
- Liu, *The Rhythm of Primes*, Theorem 9.8 (p. 38).
- Lean, commit `72fead10`: `New.zeta_zeros_on_line` (`New/Main.lean`); Mathlib's `completedRiemannZeta`, `completedRiemannZeta_one_sub`, `riemannZeta_def_of_ne_zero`.
- The values of \(\Lambda(\tfrac12)\), \(\Lambda(\tfrac12+14i)\), \(Z(14)\) and the integral term: computed with mpmath; the check of \(\xi(s)=\xi(1-s)\): the computation functional-equations.
