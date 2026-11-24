## Statement

Let \(I\) be a finite set; for \(u,v\in\mathbb C^I\) write \(\langle u,v\rangle=\sum_{n\in I}u(n)\overline{v(n)}\) and \(\|u\|^2=\langle u,u\rangle\).

Theorem 1 (the duality principle). Let \(A=(a_{rn})\) be a complex matrix with rows \(r\le R\) and columns \(n\in I\), and \(D\ge0\). The following are equivalent:

(a) for every \(b\in\mathbb C^I\), \(\sum_r\bigl|\sum_na_{rn}b_n\bigr|^2\le D\sum_n|b_n|^2\);

(b) for every \(c\in\mathbb C^R\), \(\sum_n\bigl|\sum_rc_ra_{rn}\bigr|^2\le D\sum_r|c_r|^2\).

Theorem 2 (the Halász–Montgomery inequality). For \(v_1,\dots,v_R\in\mathbb C^I\) and \(b\in\mathbb C^I\),
\[
\sum_{r=1}^R|\langle b,v_r\rangle|^2\le\|b\|^2\,\max_{r}\sum_{r'=1}^R|\langle v_r,v_{r'}\rangle| .
\]

Theorem 3 (the multiplicative large sieve). For complex numbers \(a_n\) (\(M<n\le M+N\)) and \(Q\ge1\),
\[
\sum_{q\le Q}\frac q{\varphi(q)}\sum_{\chi\bmod q}^{*}\Bigl|\sum_{M<n\le M+N}a_n\chi(n)\Bigr|^2\le(N+Q^2)\sum_n|a_n|^2 ,
\]
where \(\sum^*\) runs over the primitive characters modulo \(q\).

Lemma 4 (pair sums of two primitive characters). Let \(\chi\ne\chi'\) be primitive characters of conductors \(f,f'\). Then \(\bigl|\sum_{n\le x}\chi(n)\overline{\chi'(n)}\bigr|\le ff'\) for every \(x\), and for \(\operatorname{Re}w>0\) and \(U\ge1\)
\[
\Bigl|\sum_{U<n\le2U}\chi(n)\overline{\chi'(n)}\,n^{-w}\Bigr|\le2ff'(1+|w|).
\]

Incomplete sums of a single primitive non-principal character satisfy the stronger Pólya–Vinogradov bound \(\sum_{n\le x}\chi(n)\ll\sqrt f\log f\), and Burgess's bound on short intervals; the argument below uses only the trivial bound of Lemma 4.

## Proof

Theorem 1. (a) says that \(A\), as an operator \(\ell^2(I)\to\ell^2(\{1,\dots,R\})\), has norm at most \(\sqrt D\); (b) says the same of its transpose. The transpose is the complex conjugate of the adjoint, and an operator and its adjoint have the same norm.

Theorem 2. Put \(S_r=\langle b,v_r\rangle\). Since the inner product is conjugate-linear in its second argument,
\[
\sum_r|S_r|^2=\Bigl\langle b,\sum_rS_rv_r\Bigr\rangle\le\|b\|\,\Bigl\|\sum_rS_rv_r\Bigr\| .
\]
Expanding the square of the norm and using \(|S_r\overline{S_{r'}}|\le\tfrac12(|S_r|^2+|S_{r'}|^2)\) and \(|\langle v_r,v_{r'}\rangle|=|\langle v_{r'},v_r\rangle|\) gives \(\|\sum_rS_rv_r\|^2\le\Delta\sum_r|S_r|^2\), where \(\Delta\) is the maximum on the right of the theorem. Together, \((\sum|S_r|^2)^2\le\|b\|^2\Delta\sum|S_r|^2\).

Theorem 3 is classical: duality reduces it to the additive large sieve, and Gauss sums write a primitive character as a combination of additive characters.

Lemma 4. If \(\chi\overline{\chi'}\) were identically \(1\) on the integers prime to \(ff'\), then \(\chi\) and \(\chi'\) would agree there and induce the same character modulo \(ff'\); the primitive character inducing a given character is unique ([[induced-character]]), so \(\chi=\chi'\), a contradiction. Hence \(\chi\overline{\chi'}\) is a non-principal character modulo \(ff'\); its sum over every full period of length \(ff'\) vanishes ([[character-orthogonality]]), and the remaining part has fewer than \(ff'\) terms of absolute value at most \(1\). The second bound follows by partial summation: the partial sums over \((U,t]\) are at most \(2ff'\), and for \(\operatorname{Re}w>0\) one has \(|t^{-w}|\le1\) and \(|w|\int_U^{2U}t^{-\operatorname{Re}w-1}\,dt\le|w|\log2\).

## Example

Take the primitive real characters \(\chi_{-3},\chi_{-4}\) modulo \(3\) and \(4\), \(I=\{1,\dots,12\}\), \(v_1=\chi_{-3}\) and \(v_2=\chi_{-4}\). There are \(8\) integers \(n\le12\) prime to \(3\) and \(6\) prime to \(4\), so \(\langle v_1,v_1\rangle=8\) and \(\langle v_2,v_2\rangle=6\). On the \(n=1,5,7,11\) prime to \(12\), \(\chi_{-3}\) takes the values \(1,-1,1,-1\) and \(\chi_{-4}\) the values \(1,1,-1,-1\); the products sum to \(0\), so \(\langle v_1,v_2\rangle=0\). The maximum in Theorem 2 is \(\Delta=8\). For \(b=v_1\) the left side is \(8^2+0=64\) and the right side is \(\|b\|^2\Delta=8\cdot8=64\): equality. For \(b=v_1+v_2\), \(\|b\|^2=14\), the left side is \(8^2+6^2=100\) and the right side \(112\).

## Role in this problem

In the classical theory the large sieve is the starting point of zero-density estimates and of the Bombieri–Vinogradov theorem ([[zero-density-estimates]]). At the layer of the auxiliary primes the route uses Theorem 2 and Lemma 4 in two places. One is the proof of [[zero-density-box]]: each primitive character with a zero \(\rho_r\) in the box gets the vector \(v_r(n)=\chi_r(n)n^{\sigma_0-\rho_r}\) on a dyadic interval, and the off-diagonal inner products are controlled by Lemma 4 with \(w=\rho_r+\overline{\rho_{r'}}-2\sigma_0\). The other is the Lean proof of Theorem 1 of [[dev-pnt-relative-error]]: the zero-density estimate with a logarithmic loss used there counts large values on dyadic intervals with the same mollifier coefficients and the same duality inequality. The large sieve inequality itself (Theorem 3) does not occur: the mean square over the family of quadratic twists ([[quadratic-twist-families]]) could classically come from a large sieve for quadratic characters, and the route obtains it instead from quadratic reciprocity and primes in progressions ([[jacobi-sums-over-primes]]).

## Sources

- Montgomery 1971 (*Topics in Multiplicative Number Theory*, the chapters on the large sieve and on zero density); Montgomery–Vaughan 2007; Iwaniec–Kowalski 2004; Davenport 2000.
- paper-rubinstein-zeta §III.1, remark (3) after the proof of Theorem III.1.1: the mean value over the auxiliary primes is obtained without a large sieve inequality.
- alpoge-lean-archive: `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZDefs.lean` (`DualIneq`, `PairSum`, `PairTwist`, `PairTwistOf`, `BlockCountOf`); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/CountZAll.lean` (`zero_density_box`, assembled from these statements); `Formalism/GL3MeanSquares/GenusMeanAsymptotics/JacobiCharacterSums/PNTDensBlock.lean` (`dyadic_block_count`, which calls `duality_inequality` and `mco`).
