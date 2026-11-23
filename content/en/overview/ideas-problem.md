What makes the Riemann Hypothesis hard, how far the earlier methods went, and why the analogue over finite fields could be proved: this page starts from the problem itself and prepares the ideas of the route on the next page.

## Zeros and primes

The distribution of primes is governed by the zeros of \(\zeta\). The [[explicit-formula]] writes \(\psi(x)=\sum_{n\le x}\Lambda(n)\) as the main term \(x\) minus a sum \(\sum_\rho x^\rho/\rho\) over the non-trivial zeros: each zero \(\rho=\beta+i\gamma\) contributes an oscillating term of size \(x^\beta/|\rho|\). How large the error in counting primes can be depends entirely on how large the real parts of the zeros can be; the [[riemann-hypothesis]] says that every \(\beta=\tfrac12\), which is equivalent to an error of \(O(\sqrt x\log^2x)\) ([[rh-and-prime-error]]). Read the other way, an upper bound for primes that holds on enough scales rules out zeros with large real part — the idea behind [[landau-nonnegative-coefficients]] and the [[windowed-landau-criterion]].

## Why it is hard

The unconditional results stay far from \(\tfrac12\). The width of the zero-free region tends to zero with the height ([[zero-free-region-zeta]]), zero-density estimates only say that zeros off the critical line are rare ([[zero-density-estimates]]), and only a positive proportion of the zeros is known to lie on the line ([[critical-line-zeros-proportion]]). These methods estimate the size of \(\zeta\), whereas the hypothesis asks for a statement exact in the exponent: the error exponent is exactly \(\tfrac12\), not \(\tfrac12+\delta\). Every loss in an analytic estimate pushes the exponent up; what is needed is a mechanism that yields exactly \(\tfrac12\).

## Why the finite-field case could be proved

For curves over finite fields the analogue is a theorem ([[hasse-weil-bound]], [[weil-conjectures]]). Its most elementary proof is Stepanov's method ([[stepanov-method]]): build an auxiliary polynomial that vanishes to high order at all rational points, and bound the number of points by its degree. The higher the multiplicity \(M\), the better the bound; but the degree of the auxiliary polynomial grows with \(M\) as well, and the two balance at \(M\approx\sqrt q\), which gives exactly an error \(O(\sqrt q)\). Here “exactly \(\tfrac12\)” comes from a balance, and the balance relies on a structure the integers lack: Frobenius makes \(x^q=x\), so high derivatives of the auxiliary polynomial can be taken without raising its degree. The question for an analogue over the integers is what to use in place of this multiplicity.

## Sources

- The explicit formula, zero-free regions and zero density: Davenport 2000; Titchmarsh 1986; Iwaniec–Kowalski 2004.
- The proof over finite fields: Stepanov 1969; Bombieri 1974 (the streamlined form of Stepanov's method); Weil 1948; Deligne 1974.
