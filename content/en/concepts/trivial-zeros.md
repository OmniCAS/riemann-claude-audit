## Statement

For every integer \(n\ge1\), \(\zeta(-2n)=0\), and the zero is simple. The points \(-2,-4,-6,\dots\) are called the **trivial zeros** of \(\zeta\). In the closed half-plane \(\operatorname{Re}s\le0\), \(\zeta\) has no other zeros; in particular \(\zeta(0)=-\tfrac12\), and for \(n\ge1\)
\[
\zeta(1-2n)=-\frac{B_{2n}}{2n}\neq0 ,
\]
where \(B_{2n}\) are the [[bernoulli-numbers]].

## Proof

Let \(\Lambda(s)=\Gamma_{\mathbb R}(s)\zeta(s)\) be the [[completed-zeta]], and write \(\zeta\) as a product of meromorphic functions, \(\zeta(s)=\Lambda(s)\cdot\bigl(1/\Gamma_{\mathbb R}(s)\bigr)\). Here \(1/\Gamma_{\mathbb R}\) is entire, and its zeros are exactly \(0,-2,-4,\dots\), all simple.

At \(s=-2n\) with \(n\ge1\), \(\Lambda(-2n)=\Lambda(1+2n)=\Gamma_{\mathbb R}(1+2n)\zeta(1+2n)\) is a finite non-zero number, because \(\operatorname{Re}(1+2n)>1\) ([[euler-product]]). So the order of the zero of \(\zeta\) at \(-2n\) equals the order of the zero of \(1/\Gamma_{\mathbb R}\), namely 1. The condition that \(\Lambda(-2n)\) is finite and non-zero cannot be dropped: if \(\Lambda\) vanished there too, the order would be higher.

Let \(\operatorname{Re}s<0\) with \(s\) not a negative even integer. Then \(1/\Gamma_{\mathbb R}(s)\neq0\), and \(\Lambda(s)=\Lambda(1-s)=\Gamma_{\mathbb R}(1-s)\zeta(1-s)\neq0\) because \(\operatorname{Re}(1-s)>1\). On the imaginary axis with \(s\neq0\) likewise \(\Lambda(s)=\Lambda(1-s)\neq0\), using that \(\zeta\) does not vanish on \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]). At \(s=0\) the simple pole of \(\Lambda\) (residue \(-1\)) cancels the simple zero of \(1/\Gamma_{\mathbb R}\), and \(\zeta(0)=\lim_{s\to0}(-1/s)/(2/s)=-\tfrac12\).

The values at the negative odd integers come from the [[functional-equation-zeta]]. Take \(s=2n\) in the asymmetric form and use \(\zeta(2n)=(-1)^{n+1}B_{2n}(2\pi)^{2n}/\bigl(2(2n)!\bigr)\):
\[
\zeta(1-2n)=2(2\pi)^{-2n}(2n-1)!\cos(\pi n)\,\zeta(2n)=(-1)^n\frac{2(2n-1)!}{(2\pi)^{2n}}\cdot(-1)^{n+1}\frac{B_{2n}(2\pi)^{2n}}{2(2n)!}=-\frac{B_{2n}}{2n}.
\]

## Intuition

The trivial zeros come from the archimedean factor: \(\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)\) has poles at \(-2n\), while the symmetric function \(\Lambda\) is finite there, so \(\zeta=\Lambda/\Gamma_{\mathbb R}\) must vanish. Their positions are fixed by the Gamma function alone and have nothing to do with the primes, hence "trivial". The functional equation maps \(-2n\) to \(1+2n\), where \(\zeta\) does not vanish; the trivial zeros have no symmetric partners, because they belong to \(\Gamma_{\mathbb R}\) and not to \(\Lambda\).

For Dirichlet characters the archimedean factor depends on the parity of the character ([[character-parity]]): even characters use \(\Gamma_{\mathbb R}(s)\), odd ones \(\Gamma_{\mathbb R}(s+1)\), whose poles are at \(-1,-3,\dots\); so the trivial zeros of an odd character are at the negative odd integers.

In sums over primes the trivial zeros contribute little. Let \(x>1\) and let \(\psi_0(x)\) be the average of the left and right limits of \(\psi\) at \(x\). Then
\[
\psi_0(x)=x-\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|<T}\frac{x^\rho}\rho-\log2\pi-\frac12\log\bigl(1-x^{-2}\bigr),
\]
where \(\rho\) runs over the non-trivial zeros counted with multiplicity and the sum is truncated symmetrically in height before taking the limit ([[explicit-formula]]). The last term is the closed form of the sum over the trivial zeros, \(-\sum_{k\ge1}x^{-2k}/(-2k)\). For the smoothed Chebyshev function the trivial zero \(-2k\) contributes \(-x^{-2k}/\bigl(2k(2k+1)\bigr)\), and the total is \(O(x^{-2})\).

## Examples

\(B_3=0\), so \(\zeta(-2)=0\); \(B_4=-\tfrac1{30}\), so \(\zeta(-3)=-B_4/4=\tfrac1{120}\). The asymmetric functional equation at \(s=3\) also shows \(\zeta(-2)=0\): \(\cos(3\pi/2)=0\), and the other factors are finite and non-zero.

That the zeros are simple can be seen directly from the derivative. The classical formula \(\zeta'(-2n)=(-1)^n\dfrac{(2n)!}{2(2\pi)^{2n}}\zeta(2n+1)\) gives for \(n=1\)
\[
\zeta'(-2)=-\frac{\zeta(3)}{4\pi^2}\approx-\frac{1.2020569}{39.4784}\approx-0.0304485\neq0 ,
\]
and for \(n=2\) it gives \(\zeta'(-4)\approx0.0079838>0\); the slopes alternate in sign.

The values at the negative odd integers are
\[
\zeta(-1)=-\tfrac1{12},\quad \zeta(-3)=\tfrac1{120},\quad \zeta(-5)=-\tfrac1{252},\quad \zeta(-7)=\tfrac1{240},\quad \zeta(-9)=-\tfrac1{132},\quad \zeta(-11)=\tfrac{691}{32760},\quad \zeta(-13)=-\tfrac1{12}.
\]
Between two adjacent trivial zeros \(\zeta\) changes sign, consistent with the zeros being simple. The absolute values first decrease, are smallest at \(\zeta(-5)\), and then increase: since \(|B_{2n}|=2(2n)!\zeta(2n)/(2\pi)^{2n}\), as \(n\to\infty\) the value \(|\zeta(1-2n)|=2(2n-1)!\,\zeta(2n)/(2\pi)^{2n}\) grows factorially.

In the formula for \(\psi\), the total contribution of the trivial zeros at \(x=10\) is \(-\tfrac12\log(1-10^{-2})\approx0.00503\); in the formula for the smoothed Chebyshev function the term with \(k=1\) at \(x=10\) is \(-\tfrac{10^{-2}}6\approx-0.00167\). The zeros at the negative even integers and the Bernoulli values at the negative odd integers have been checked numerically, see [the computations](#/computations?at=functional-equations).

## Role in this problem

The Riemann Hypothesis speaks only of the non-trivial zeros, so every statement of it must exclude the trivial zeros; otherwise it fails because \(\zeta(-2)=0\). The first final statement of the Lean proof explained in this book is written exactly this way: if \(\zeta(s)=0\), \(s\) is not one of \(-2,-4,\dots\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\) ([[final-statement-rh]]). The point \(s=0\) need not be excluded, since \(\zeta(0)=-\tfrac12\).

In the last step of the main line ([[endgame-reduction]]), the trivial zeros are exactly the poles of \(\Gamma_{\mathbb R}\) at which \(\Lambda\) is finite: at \(s=-2k\) (\(k\ge1\)), \(\Lambda(s)=\Lambda(1+2k)\) is finite and non-zero, so \(\zeta(s)=\Lambda(s)/\Gamma_{\mathbb R}(s)=0\), and the functional equation does not reflect it to a zero in the right half-plane. The derivation is therefore run only for \(s\) that are not trivial zeros. The critical-line statements for Dirichlet \(L\)-functions concern only zeros in \(0<\operatorname{Re}s<1\), where there are no trivial zeros, so nothing has to be excluded there.

## Sources

- Titchmarsh 1986: the trivial zeros and the functional equation; the formula for \(\zeta'(-2n)\).
- Davenport 2000: the explicit formula for \(\psi\) with the term \(-\tfrac12\log(1-x^{-2})\).
- Washington 1997: \(\zeta(1-n)=-B_n/n\).
- Liu, *The Rhythm of Primes*, §1.1 (p. 3) and Theorem 9.8 (p. 38).
- Lean, commit `72fead10`: `riemannHypothesis` (`Main.lean`) and `New.zeta_zeros_on_line` (`New/Main.lean`); Mathlib's `riemannZeta_neg_two_mul_nat_add_one`.
- The values of \(\zeta'(-2)\) and \(\zeta'(-4)\): computed with mpmath; the check of the values at negative integers: the computation functional-equations.
