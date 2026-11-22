## Content

**What the announcement says.** Three steps of the timeline concern determinants: step 1 (10-06) just says “Stepanov determinant”; step 4 (from 10-06) says that a determinant gives the positivity \(W(1_S)\ge0\) of some Weil functional, interpreted as “Stepanov's argument with multiplicity one”, followed by bootstrapping; step 7 (10-14) speaks of determinants of the \(W(\cdot)\) containing the desired periods (GGP periods), with values 0 and 1 corresponding to interlacing weights. Page 3 adds: once a “natively automorphic” determinant showed multiplicity two on \(O(2,n)\) — a determinant sought by analogy with the definite sign of the left side of the identity \(q^N=M^k+R\) over a function field — and more theta lifts won more multiplicity, they knew they would succeed. Page 2 also says that the author recognised a Siegel-type auxiliary-function argument in another piece of work as “Stepanov's argument without multiplicity” {{status:unverified}}.

**In the code.** The code-map guide marks steps 1 and 4 as “not found”: the sign on the chain comes from the top inequality `ch_top` — divisibility minus size is at most an error, with ramp test functions — and not from the positivity of some determinant; step 7 has only a partial counterpart: `comult_unitary` says that the space of intertwiners for \(U(n)\subset U(n+1)\) is one-dimensional for interlacing weights and zero otherwise {{status:unverified}}. The zeta-case guide matches step 1 with a principle: a non-zero integer divisible by \(\prod p^{e_p}\) is at least that large, with Stepanov's count of points as the model; steps 4 and 6 were not found in Lean and are read as an early form of the first step (“an upper bound excludes zeros”) {{status:unverified}}. So no reconstruction has located “the Stepanov determinant” as a specific object; what remains is the principle behind it, which appears in the development in the form of the slope inequality for lattices ([[bost-slope-idea]]).

**The classical mathematics.** The following two things are classical.

1. *Stepanov's method* ([[stepanov-method]], [[bombieri-stepanov]]). Let \(X\) be a curve of genus \(g\) over \(\mathbb F_q\) and \(N\) its number of rational points. In an auxiliary space choose \(f=\sum_ia_i^Mb_i^q\neq0\) that the linear map \(\delta(f)=\sum_ia_i^Mb_i\) sends to 0; such an \(f\) exists when there are more unknowns than equations, which is a determinant (linear algebra) argument. At a rational point \(P\) we have \(b_i(P)^q=b_i(P)\), so \(f(P)=\delta(f)(P)=0\); and \(f\) is an \(M\)-th power, so it vanishes to order \(M\) at every rational point. Zeros are at most poles, which gives \(M(N-1)\le\ell M+nq\), i.e. \(N-1\le\ell+nq/M\), and the two terms balance at \(M\approx\sqrt q\).
2. *The “determinant principle” over the integers* ([[divisibility-versus-size]]). If a non-zero integer \(\Delta\) is divisible by \(p^{e_p}\) for every prime \(p\) in a set \(S\), then
\[
\sum_{p\in S}e_p\log p\le\log|\Delta| .
\]
\(\Delta\) is often the determinant of an integer matrix; being non-zero means \(|\Delta|\ge1\), the arithmetic version of “zeros at most poles”. Each prime contributes its divisibility once, without amplification: this is “multiplicity one”.

The [[weil-positivity-criterion|Weil positivity criterion]] says that RH is equivalent to the non-negativity of the Weil functional of the explicit formula on all test functions of the form \(f*\tilde f\). Our reading of step 4's “\(W(1_S)\ge0\) from a determinant” is: write the Weil functional at some test function as the logarithm of a non-zero determinant, and deduce its sign from that {{status:unverified}}.

## Intuition

The determinant of an integer matrix is an integer; if it is non-zero, its absolute value is at least 1. If one also knows that it is divisible by many prime powers, one gets an upper bound for a sum over primes, in exactly the direction RH needs. The difficulty is strength: with “non-zero” alone each prime contributes to first order, the error is as large as the main term, and only Chebyshev-type constant precision results. Stepanov's trick is in step 3: the Frobenius map makes \(f\) agree at rational points with the much smaller \(\delta(f)\), so vanishing to order \(M\) is paid for by the dimension of a space rather than by \(M\) times the degree. Over the integers there is no Frobenius and no differentiation in the arithmetic direction, which is why the announcement says that multiplicity is hard to find over the integers; the route's answer is to win multiplicity with a chain of theta lifts ([[iterated-lifts-multiplicity-idea]]).

## Examples

**Multiplicity one: Hilbert determinants.** Let \(H_n=\bigl(1/(i+j+1)\bigr)_{0\le i,j<n}\) and \(d_n=\operatorname{lcm}(1,\dots,2n-1)\). Then \(d_nH_n\) is an integer matrix with non-zero determinant, so \(d_n^n\det H_n\) is a positive integer:

| \(n\) | \(\det H_n\) | \(d_n\) | \(d_n^n\det H_n\) |
|---|---|---|---|
| 2 | \(1/12\) | 6 | 3 |
| 3 | \(1/2160\) | 60 | 100 |
| 4 | \(1/6048000\) | 420 | 5145 |
| 5 | \(1/266716800000\) | 2520 | 381024 |

From “at least 1” we get \(n\log d_n\ge\log(1/\det H_n)\); since \(\log d_n=\psi(2n-1)\), for example \(4\psi(7)=24.16\ge15.62\) at \(n=4\). With the classical formula for \(\det H_n\) this gives \(\psi(N)\ge(\log2)N-O(1)\): a lower bound, with the constant \(\log2\), smaller than the constant 1 of the prime number theorem. §4.2 of the main-line paper tests further that raising the auxiliary polynomial to the \(m\)-th power does not improve this constant, because the degree and the order of vanishing grow in the same proportion.

**The balance over a finite field.** Take an elliptic curve (\(g=1\)) and \(q=7^4=2401\), \(q_0=49>(g+1)^2\). Stepanov–Bombieri with \(M=q_0\) gives \(N\le q+3\sqrt q=2548\) (the sharp Hasse–Weil bound is \(q+1+2\sqrt q=2500\)). With multiplicity one only (\(M=1\)), the same argument gives \(N-1\le3q+2=7205\), and the main term is already too large.

## Role in this problem

This is the starting point of Part II, “Where the idea comes from”: the chapters [Stepanov's method over finite fields](#/book/o-stepanov) and [Chebyshev's divisibility argument and integer determinants](#/book/o-chebyshev) treat the two pieces of classical mathematics above, and the chapter [Slopes of lattices and Bost's slope inequality](#/book/o-slopes) generalises “a non-zero determinant” to maps between lattices. In the development this role is played by the slope inequality and the top inequality, not by any named determinant.

## Common pitfalls

- **Thinking “the Stepanov determinant” is an object of the development.** No reconstruction has found it; it is a phrase from the process of discovery.
- **Taking “multiplicity one” for a useless argument.** It gives Chebyshev-type bounds, correct but not strong enough; the question is how to amplify it.
- **Taking Weil positivity for a step of the proof.** The positivity of steps 4 and 6 is replaced in the final proof by the windowed Landau criterion.

## Sources

- Announcement (alpoge-remark), p. 2 (the Siegel-type argument), p. 3 (the “natively automorphic” determinant), timeline steps 1, 4, 7.
- Code-map guide (paper-jaswal-zenodo) §7 Table 3, steps 1, 4, 7 (`ch_top`, `comult_unitary`).
- Zeta-case guide (paper-rubinstein-zeta) §I.2 (inequality (I.6)), §I.9.
- Main-line paper (paper-adriazola-route) §3.1 Theorem 3.1 (the five-step proof of Stepanov–Bombieri), §3.3 Proposition 3.4 (Hilbert determinant), §4.2 Proposition 4.3 (the test with Selberg integrals).
- Stepanov 1969; Bombieri's reformulation of Stepanov's method (1973), by the standard literature.
- Numerical values: \(\det H_n\) computed by us with sympy.
