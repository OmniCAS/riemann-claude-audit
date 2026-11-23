## Definition

Let \(C\) be a smooth, projective, geometrically connected curve over \(\mathbb F_q\), and put \(N_r=\#C(\mathbb F_{q^r})\). Its **zeta function** is
\[
Z(C,T)=\exp\!\left(\sum_{r\ge1}N_r\frac{T^r}{r}\right)
=\prod_{P\ \mathrm{closed}}(1-T^{\deg P})^{-1}.
\]
The equality initially holds for formal power series. The logarithm of the factor at a closed point contributes \(\sum_{k\ge1}T^{k\deg P}/k\). The coefficient of \(T^r\), multiplied by \(r\), is \(\sum_{d\mid r}dB_d=N_r\), the orbit count from earlier in the chapter. Expanding the factors as geometric series instead shows that the coefficient of \(T^n\) counts effective divisors of degree \(n\). In the variable \(T=q^{-s}\), the factor at a closed point is \((1-(q^{\deg P})^{-s})^{-1}\), of the same form as the factor at a prime ideal in a number field.

## Proof

To see rationality by counting divisors, use the facts that the curve has a degree-one divisor class and that its group of rational degree-zero divisor classes is finite, of order \(h\), say. For the first fact, the degree-one Picard variety is a torsor under the Jacobian and has a point over the finite field. The vanishing of the finite field's Brauer group makes that point a divisor class over the field. If the curve already has a rational point one can use its class directly. The second fact follows from finiteness of the rational points of the Jacobian. Adding integer multiples of a degree-one class shows that there are \(h\) classes in each degree.

Effective divisors in the class of \(D\) are in bijection with nonzero functions in \(L(D)\) modulo nonzero constants, by \(f\mapsto D+\operatorname{div}(f)\). If \(n=\deg D>2g-2\), [[riemann-roch-curves|Riemann–Roch]] gives dimension \(n+1-g\), independent of the class. Thus the number of effective divisors of degree \(n\) is
\[
\frac{h}{q-1}(q^{n+1-g}-1).
\]
Summing above any sufficiently large fixed cutoff gives two geometric series with ratios \(qT\) and \(T\). Below it there is just a polynomial. This gives \(Z(C,T)=P_C(T)/((1-T)(1-qT))\), with \(P_C(0)=1\). Comparing \(D\) with \(K_C-D\) by the same dimension formula also yields the numerator degree \(2g\) and the functional equation
\[
P_C(T)=q^gT^{2g}P_C(1/(qT)).
\]

In detail, let \(a_n\) count the effective divisors of degree \(n\), setting \(a_n=0\) in negative degrees. Write the dimension formula as \(q^{\ell(D)}=q^{n+1-g}q^{\ell(K_C-D)}\) and sum over the classes in degree \(n\). This gives
\[
a_n=q^{n+1-g}a_{2g-2-n}
+\frac{h}{q-1}(q^{n+1-g}-1).
\]
The numerator coefficients are \(p_n=a_n-(q+1)a_{n-1}+qa_{n-2}\). Substitution cancels both the constant and the terms proportional to \(q^n\), leaving \(p_n=q^{n-g}p_{2g-n}\). This gives the required symmetry and the leading coefficient \(p_{2g}=q^g\).

## Examples

Over each extension, \(\mathbb P^1\) has \(q^r\) affine points and one point at infinity. Substituting \(N_r=q^r+1\) gives \(P_C(T)=1\). At \(q=5\) the expansion is
\[
Z(\mathbb P^1,T)=1+6T+31T^2+156T^3+\cdots.
\]
The coefficient \(31\) can be checked directly. There are \(6\) points of degree \(1\), which can be taken two at a time with repetition in \(21\) ways. There are \((26-6)/2=10\) closed points of degree \(2\), giving \(21+10=31\) effective divisors of degree \(2\).

Take the cubic \(E/\mathbb F_5\) from this chapter. Since \(g=1\), each class of degree one has a unique effective representative, so \(N_1=4\) gives \(h=4\). The function space of a degree-two class has dimension two, giving \((25-1)/(5-1)=6\) nonzero functions up to constants. Thus \(a_2=24\). Such a divisor is either a sum of two rational points or a closed point of degree two. Multiplying by the denominator gives coefficients \(4-6=-2\) in degree one and \(24-6\cdot4+5=5\) in degree two. Thus \(P_E(T)=1-2T+5T^2\), by combining the dimension formula and the point count.

Compared with the projective line, the denominator has the same form, while the numerator records how the curve's counts deviate from those of the line.

## Role in this problem

Factoring \(P_C(T)=\prod_j(1-\alpha_jT)\) and comparing logarithms gives \(N_r=q^r+1-\sum_j\alpha_j^r\). The next section bounds these power sums. In the [part on the sources of the argument](#/book/part-origins) in the proof route, the [[function-field-analogy|finite-field analogy]] illustrates how a counting error translates into a claim about zeros. The explicit formula makes the corresponding connection over the integers.

## Sources

Weil 1948 (*Sur les courbes algébriques et les variétés qui s’en déduisent*). Stichtenoth 2009. See also Hartshorne 1977 for the algebraic-geometric proof.
