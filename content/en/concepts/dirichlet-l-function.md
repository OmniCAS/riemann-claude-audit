## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\). For \(\operatorname{Re}s>1\), the **Dirichlet L-function** of \(\chi\) is
\[
L(s,\chi)=\sum_{n=1}^\infty\chi(n)\,n^{-s}=\prod_p\bigl(1-\chi(p)p^{-s}\bigr)^{-1}.
\]
Since \(|\chi(n)|\le1\), the series and the product converge absolutely for \(\operatorname{Re}s>1\); the Euler product comes from the complete multiplicativity of \(\chi\), with the same proof as for \(\zeta\) ([[dirichlet-series]], [[euler-product]]). No factor of the product vanishes for \(\operatorname{Re}s>1\), so \(L(s,\chi)\) has no zeros there. The character of modulus \(1\) gives \(L(s,\mathbf 1_1)=\zeta(s)\).

For non-principal \(\chi\), the [[character-orthogonality|orthogonality relations]] show that the sum of \(\chi\) over any \(N\) consecutive integers is zero, so the partial sums \(\sum_{n\le x}\chi(n)\) are bounded. By partial summation, the series \(\sum\chi(n)n^{-s}\) converges (not absolutely) for \(\operatorname{Re}s>0\) and defines a holomorphic function there. For example, \(L(1,\chi)=\sum_n\chi(n)/n\) is a conditionally convergent series.

### Analytic continuation

Grouping \(n\) by residue classes modulo \(N\) gives, for \(\operatorname{Re}s>1\),
\[
L(s,\chi)=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta\Bigl(s,\frac aN\Bigr),
\]
where \(\zeta(s,x)=\sum_{n\ge0}(n+x)^{-s}\) is the [[hurwitz-zeta|Hurwitz zeta function]]. Each \(\zeta(s,x)\) continues to a meromorphic function on \(\mathbb C\) whose only pole is a simple pole at \(s=1\) with residue \(1\). So \(L(s,\chi)\) continues to a meromorphic function on \(\mathbb C\) with at most a simple pole at \(s=1\), with residue
\[
\operatorname*{Res}_{s=1}L(s,\chi)=\frac1N\sum_{a=1}^N\chi(a)=\begin{cases}\varphi(N)/N,&\chi=\mathbf 1_N,\\0,&\chi\neq\mathbf 1_N.\end{cases}
\]
Hence the \(L\)-function of a non-principal character is entire; that of the principal character is \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\), with a simple pole at \(s=1\).

### Primitive characters, the functional equation and the zeros

If \(\chi\) is induced by the [[primitive-character-conductor|primitive character]] \(\chi^*\) of conductor \(N^*\), comparing Euler products gives
\[
L(s,\chi)=L(s,\chi^*)\prod_{p\mid N}\bigl(1-\chi^*(p)\,p^{-s}\bigr).
\]
The extra factors vanish only on the imaginary axis \(\operatorname{Re}s=0\) ([[l-function-imprimitive-factors]]). So the analytic properties of \(L(s,\chi)\), apart from its zeros on the imaginary axis, are determined by \(L(s,\chi^*)\).

For a primitive character, adding the gamma factor \(\gamma_\chi(s)=\Gamma_{\mathbb R}(s+\mathfrak a)\) determined by the [[character-parity|parity]] and a power of the conductor gives the [[completed-dirichlet-l-function|completed L-function]] \(\xi(s,\chi)=N^{(s+\mathfrak a)/2}\gamma_\chi(s)L(s,\chi)\). It satisfies the [[functional-equation-dirichlet|functional equation]]
\[
\xi(s,\chi)=\varepsilon(\chi)\,\xi(1-s,\bar\chi),\qquad \varepsilon(\chi)=\frac{\tau(\chi)}{i^{\mathfrak a}\sqrt N},\quad|\varepsilon(\chi)|=1,
\]
where \(\tau(\chi)\) is the [[gauss-sum|Gauss sum]].

This describes the zeros. Let \(\chi\) be a non-principal primitive character. There are no zeros with \(\operatorname{Re}s>1\), and none on \(\operatorname{Re}s=1\) ([[l-nonvanishing-re-one]]); by the functional equation, the only zeros with \(\operatorname{Re}s\le0\) are the **trivial zeros** \(s=-\mathfrak a,-\mathfrak a-2,-\mathfrak a-4,\dots\) at the poles of the gamma factor. The other zeros are called **non-trivial zeros**; they all lie in the critical strip \(0<\operatorname{Re}s<1\). The non-trivial zeros have two symmetries: the functional equation sends a zero \(\rho\) of \(L(s,\chi)\) to the zero \(1-\rho\) of \(L(s,\bar\chi)\), and \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\) sends it to the zero \(\bar\rho\) of \(L(s,\bar\chi)\); combining the two, \(1-\bar\rho\) is again a zero of \(L(s,\chi)\), of the same multiplicity. So the non-trivial zeros of one \(L\)-function are symmetric about the critical line \(\operatorname{Re}s=\tfrac12\). For imprimitive \(\chi\), the zeros in the critical strip and their multiplicities are those of \(\chi^*\), and these symmetries are inherited; the only additional zeros are on the imaginary axis.

## Intuition

\(L\)-functions were introduced to study primes in arithmetic progressions. For \(\operatorname{Re}s>1\), the logarithmic derivative of the Euler product is \(-\tfrac{L'}{L}(s,\chi)=\sum_n\Lambda(n)\chi(n)n^{-s}\) ([[log-derivative-l]]), and orthogonality gives, for \(\gcd(a,N)=1\),
\[
\sum_{n\equiv a\ (\mathrm{mod}\ N)}\frac{\Lambda(n)}{n^s}=\frac1{\varphi(N)}\sum_\chi\bar\chi(a)\Bigl(-\frac{L'}{L}(s,\chi)\Bigr).
\]
The pole of the principal character at \(s=1\) gives the main term, the same \(1/\varphi(N)\) for every residue class; for non-principal characters, \(-L'/L\) is finite at \(s=1\) provided \(L(1,\chi)\neq0\). This is the idea of the proof of [[dirichlet-theorem-primes-ap|Dirichlet's theorem]]. The finer distribution is governed by the zeros: each non-trivial zero \(\rho\) contributes to the prime count an oscillating term of size about \(x^{\operatorname{Re}\rho}\), and the farther the zeros are from the critical line, the larger the error ([[twisted-chebyshev]]).

## Examples

The character \(\chi_{-4}\) modulo \(4\): \(\chi_{-4}(n)=0,1,0,-1\) for \(n\equiv0,1,2,3\pmod4\). It is odd and primitive, with conductor \(4\).
\[
L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\tfrac17+\cdots=\arctan1=\frac\pi4 ,
\]
the Leibniz series; the series converges conditionally at \(s=1\), and its sum is the value of the continuation at \(1\). The Euler product is \(\prod_{p\equiv1\ (4)}(1-p^{-s})^{-1}\prod_{p\equiv3\ (4)}(1+p^{-s})^{-1}\), and \(\zeta(s)L(s,\chi_{-4})\) is the Dedekind zeta function of \(\mathbb Q(i)\), whose \(n\)-th coefficient is a quarter of the number of representations of \(n\) as a sum of two squares. The Gauss sum is \(\tau(\chi_{-4})=i-(-i)=2i\), with \(|\tau|=2=\sqrt4\), and the root number is \(\varepsilon=2i/(i\cdot2)=1\). At \(s=0\), \(L(0,\chi_{-4})=-\tfrac14(1\cdot1+3\cdot(-1))=\tfrac12\); as \(\chi_{-4}\) is odd, its trivial zeros are at \(s=-1,-3,-5,\dots\).

An imprimitive example. Let \(\chi\) be the character modulo \(12\) induced by \(\chi_{-4}\): \(\chi(n)=\chi_{-4}(n)\) for \(3\nmid n\) and \(\chi(n)=0\) for \(3\mid n\). The factor at \(p=2\) is \(1\) (since \(\chi_{-4}(2)=0\)), so
\[
L(s,\chi)=L(s,\chi_{-4})\bigl(1-\chi_{-4}(3)3^{-s}\bigr)=L(s,\chi_{-4})\bigl(1+3^{-s}\bigr).
\]
At \(s=1\), \(L(1,\chi)=\tfrac\pi4\cdot\tfrac43=\tfrac\pi3\approx1.047198\). The extra factor vanishes where \(3^{-s}=-1\), that is, at \(s=(2k+1)\pi i/\log3\) (\(k\in\mathbb Z\)), all on \(\operatorname{Re}s=0\): \(L(s,\chi)\) has infinitely many more zeros than \(L(s,\chi_{-4})\), but not a single additional one in the critical strip.

The principal character modulo \(3\). \(L(s,\mathbf 1_3)=\zeta(s)(1-3^{-s})\). The factor \(1-3^{-s}\) vanishes at \(s=2\pi ik/\log3\), including \(s=0\): although \(\zeta(0)=-\tfrac12\), we have \(L(0,\mathbf 1_3)=0\). These, too, are zeros on the imaginary axis.

![Absolute values of some L-functions on the critical line](figures/l-functions-line.svg)

*Figure: \(|L(\tfrac12+it,\chi)|\) for \(0\le t\le30\), with \(\chi\) the primitive characters modulo \(4\), modulo \(5\) (real) and modulo \(3\); the curves drop to \(0\) at the zeros on the critical line. See the [computations](#/computations?at=zero-free-boxes).*

## Role in this problem

The [[grh-dirichlet|generalised Riemann Hypothesis]] asserts that for every Dirichlet character \(\chi\) the non-trivial zeros of \(L(s,\chi)\) lie on the critical line \(\operatorname{Re}s=\tfrac12\). By the symmetries above, this is equivalent to: for every character, \(L(s,\chi)\) has no zeros with \(\operatorname{Re}s>\tfrac12\) (excluding \(s=1\) for principal characters). Through orthogonality it gives a square-root error term for the count of primes in arithmetic progressions; the case of modulus \(1\) is the Riemann Hypothesis.

The proof route discussed in the proof route states its final conclusions for all moduli and all characters, primitive or not: non-vanishing for \(\operatorname{Re}s>\tfrac12\), and all zeros in the critical strip on the critical line ([[final-statement-nonvanishing]], [[final-statement-critical-line-all]], [[final-statement-critical-line-primitive]]). The deep statement it claims to prove concerns only primitive characters ([[zf-statement]]); the passage from it to the final statements uses only three classical facts of this chapter: the Euler factors of imprimitive characters do not vanish for \(\operatorname{Re}s>0\), the gamma factors do not vanish for \(\operatorname{Re}s>0\), and the functional equation of primitive characters ([[zf-implies-zf-star]], [[endgame-reduction]]).

The proof of the deep statement starts from the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]]. For a non-principal character \(\chi\),
\[
G_\chi(x)=\sum_{n\le x}\Lambda(n)\operatorname{Re}\chi(n)\Bigl(\frac xn-1\Bigr)+x\operatorname{Re}\frac{L'}{L}(1,\chi),
\]
whose Mellin transform is \(\tfrac12\bigl(F_\chi(s)+F_{\bar\chi}(s)\bigr)\) with \(F_\chi(s)=-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\). The linear term cancels the pole at \(s=1\) (this uses \(L(1,\chi)\neq0\)), so in \(\operatorname{Re}s>0\) the poles of the transform are exactly at the zeros of \(L(s,\chi)\) and \(L(s,\bar\chi)\). The functions \(G_\chi\) of \(\zeta\) and of a family of primitive characters are added with positive weights ([[weighted-g-lambda]]), and the [[windowed-landau-criterion|windowed Landau criterion]] turns an upper bound for this combination into the absence of zeros in a half-plane for all members at once.

## Common pitfalls

For \(N>1\), \(L(s,\mathbf 1_N)\) is not \(\zeta(s)\): it lacks the Euler factors at \(p\mid N\) and therefore has additional zeros on the imaginary axis, for instance \(L(0,\mathbf 1_N)=0\).

The series and the continuation must be kept apart. For non-principal characters the series converges for \(\operatorname{Re}s>0\) and diverges for \(\operatorname{Re}s\le0\); there \(L(s,\chi)\) means the continuation, and that is where the trivial zeros are. For the principal character the series converges only for \(\operatorname{Re}s>1\).

The difference between primitive and imprimitive characters does not lie in the critical strip. The functional equation in standard form is stated for primitive characters, and the extra Euler factors of an imprimitive character are not symmetric under \(s\mapsto1-s\); but they affect only zeros on the imaginary axis, and the zeros in the critical strip, their multiplicities and their symmetry about the critical line are those of the primitive character.

The generalised Riemann Hypothesis here concerns only Dirichlet L-functions, not Dedekind zeta functions, Hecke L-functions or general automorphic L-functions ([[extended-riemann-hypothesis]]).

## Sources

- Davenport 2000: Dirichlet L-functions, Dirichlet's theorem, primitive characters, completed L-functions and the functional equation.
- Montgomery–Vaughan 2007: analytic continuation and zeros of \(L(s,\chi)\).
- Washington 1997: \(L(1-n,\chi)=-B_{n,\chi}/n\).
- paper-adriazola-route §2.1, the definition (2.2) of \(G_\chi\) and its Mellin transform (2.3)–(2.5).
