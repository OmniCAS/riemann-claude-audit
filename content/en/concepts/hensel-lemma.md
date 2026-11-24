## Statement

Theorem (Hensel's lemma). Let \(F\) be a complete non-archimedean field with valuation ring \(\mathcal O\), \(f\in\mathcal O[X]\), and \(a\in\mathcal O\) with
\[
|f(a)|<|f'(a)|^2 .
\]
Then there is a unique \(\alpha\in\mathcal O\) with \(f(\alpha)=0\) and \(|\alpha-a|<|f'(a)|\); moreover \(|\alpha-a|=|f(a)/f'(a)|\) and \(|f'(\alpha)|=|f'(a)|\). In particular a simple root modulo \(p\) lifts uniquely to a root in \(\mathbb Z_p\).

## Proof

Newton's iteration \(a_{n+1}=a_n-f(a_n)/f'(a_n)\), \(a_0=a\). Put \(t=|f(a)|/|f'(a)|^2<1\). From the Taylor expansion \(f(x+h)=f(x)+f'(x)h+h^2g(x,h)\) (with \(g\) having coefficients in \(\mathcal O\)), induction gives \(|f'(a_n)|=|f'(a)|\) and \(|f(a_n)|\le|f'(a)|^2t^{2^n}\). Hence \(|a_{n+1}-a_n|=|f(a_n)|/|f'(a)|\le|f'(a)|t^{2^n}\to0\), \((a_n)\) is a Cauchy sequence, and its limit \(\alpha\) satisfies \(f(\alpha)=0\) and \(|\alpha-a|=|a_1-a|=|f(a)/f'(a)|<|f'(a)|\). Uniqueness: if \(\beta\) is another such root, then \(0=f(\beta)-f(\alpha)=(\beta-\alpha)\bigl(f'(\alpha)+(\beta-\alpha)c\bigr)\) with \(|c|\le1\), and \(|\beta-\alpha|<|f'(\alpha)|\) makes the bracket non-zero, so \(\beta=\alpha\).

## Examples

The square roots of \(-1\) in \(\mathbb Z_5\): \(f=X^2+1\), \(a=2\), \(f(2)=5\), and \(f'(2)=4\) is a unit. The iteration gives \(a_1=2-5/4\equiv7\pmod{25}\), with \(7^2+1=50\equiv0\pmod{25}\); one more step gives \(57\), with \(57^2+1=3250=125\cdot26\). So the two places of \(\mathbb Q(i)\) above \(5\) correspond to \(i\equiv7\) and \(i\equiv-7\pmod{25}\). These are the congruences that separate the two places in the computation of \(\text{Ш}^1_5(\mathbb Q(i),4)\).

## Role in this problem

This part uses Hensel's lemma only in local computations, for example to tell apart the two places of \(\mathbb Q(i)\) above \(5\) as above, a step of the direct proof that \(\text{Ш}^1_5(\mathbb Q(i),4)=0\) ([[sha-of-tate-twist]]).

## Sources

- Neukirch 1999 (*Algebraic Number Theory*); Serre 1973 (*A Course in Arithmetic*); Cassels 1986 (*Local Fields*).
- The two places of \(\mathbb Q(i)\) above \(5\) and the proof that \(\text{Ш}^1_5(\mathbb Q(i),4)=0\): paper-rubinstein-zeta §III.9.5.
- Mathlib: `hensels_lemma`.
