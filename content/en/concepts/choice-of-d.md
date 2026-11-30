## Statement

For a prime \(d\) write \(\chi_d=(\cdot/d)\), and for a character \(\xi\) modulo \(N\) let \(\xi\chi_d\) be the product character modulo \(Nd\).

**Theorem 1 (choice of \(d\)).** Let \(N\ge1\), \(\beta>\tfrac12\) and \(H\ge0\), and let \(a\) be an invertible residue class modulo \(N\) all of whose primes are \(\equiv7\pmod8\) and do not divide \(N\). Then there is a prime \(d\equiv a\pmod N\) such that
\[
L(s,\xi\chi_d)\ne0\qquad\text{for every character }\xi\text{ modulo }N\text{ and every }s\text{ with }\operatorname{Re}s\ge\beta,\ |\operatorname{Im}s|\le H .
\]

This is the input of the [[one-sided-criterion]] that removes the zeros of the twisted L-functions from the residues. It follows from a count of the exceptional primes.

**Theorem 2 (zero density for quadratic twists).** With \(N\), \(a\), \(H\) as above and \(\beta=\tfrac12+9\delta\), \(\delta>0\), call a prime \(d\equiv a\pmod N\) *bad* if some \(L(s,\xi\chi_d)\), \(\xi\) modulo \(N\), has a zero with \(\operatorname{Re}s\ge\beta\), \(|\operatorname{Im}s|\le H\). Then the number of bad primes \(d\le X\) is \(O(X^{1-\delta/2})\), the constant depending on \(N\), \(\delta\), \(H\).

*Proof of Theorem 1 from Theorem 2.* If every prime of the class were bad, partial summation and Theorem 2 would give \(\sum_{d\equiv a\,(N)}\log d/d<\infty\). By Dirichlet's theorem in its quantitative form this sum diverges ([[dirichlet-theorem-primes-ap]]). \(\blacksquare\)

## The count of bad primes

The proof of Theorem 2 uses only the Pólya–Vinogradov inequality, where a large sieve for real characters would be the usual tool; theta series keep every sum short. It has four steps.

**Step 1: an integral that detects size.** Let \(w_j(z)=z^je^{-\pi z^2}\) for the parity \(j\in\{0,1\}\), and for a sequence \(c\) let \(\theta_c(u)=u^{1/2}\sum_{n\ge1}c(n)w_j(nu)\). For a primitive character \(\chi\ne1\) of conductor \(q\) and parity \(j\), the Mellin transform of \(\theta_\chi\) at \(s-\tfrac12\) is \(\Gamma_j(s)L(s,\chi)\), where \(\Gamma_j\) is the Mellin transform of \(w_j\); the functional equation makes the integral of \(|\theta_\chi(u)|\,du/u\) over \(u<q^{-1/2}\) equal to the integral over \(u>q^{-1/2}\). For \(q\le T^2\) put
\[
J(\chi,T)=\int_{1/T}^\infty\bigl(|\theta_\chi(u)|+|\theta_{\mu\chi}(u)|\bigr)\frac{du}{u},
\]
where \(\mu\) is the Möbius function. The truncated transform \(\mathcal M\) of \(\theta_{\mu\chi}\) approximates \(\Gamma_j/L\) on the line \(\operatorname{Re}s=2\).

**Step 2: a zero forces \(J\) to be large.** For large \(T\), if \(L(s,\chi)\) has a zero in the box, then \(J(\chi,T)>T^{2\delta}\). Otherwise \(\Gamma_jL\mathcal M-\Gamma_j^2\) would be \(\ll T^{4\delta}\) on \(\operatorname{Re}s=\tfrac12\) and \(\ll1/T\) on \(\operatorname{Re}s=2\), hence small at the zero by the three-lines theorem; but at a zero of \(L\) it equals \(-\Gamma_j^2\), which is not small.

**Step 3: \(J\) is small on average.** For coefficients \(\alpha_n\) and the odd part \(n^\circ\) of \(n\), the theta series with coefficients \(\alpha_n(-v/n^\circ)\) are small in mean square over \(v\le T^2\): expanding the square, the pairs \((n,n')\) with \((nn')^\circ\) a square are bounded trivially, and the others by the [[polya-vinogradov]] inequality for the non-principal character \(v\mapsto(-v/(nn')^\circ)\). The sum of the \(J\) over the family is therefore \(\ll T^{2+\delta}\).

**Step 4: reciprocity.** For a prime \(d\equiv7\pmod8\) and \(n\) prime to \(d\), quadratic reciprocity gives \((n/d)=(-d/n^\circ)\) ([[quadratic-reciprocity]]). So the twists \(\xi\chi_d\) are of the form treated in Step 3 with \(v=d\); taking \(T^2=NX\) and passing from \(\xi\) to the primitive character that induces it, Steps 2 and 3 bound the number of bad \(d\le X\) by \(T^{2+\delta}/T^{2\delta}\ll X^{1-\delta/2}\).

Steps 2 and 3 are stated here without proof.

## Role in this problem

The prime \(d\) fixes the imaginary quadratic field \(K=\mathbb Q(\sqrt{-d})\) of the whole construction. Theorem 1 is used once: in the proof of the one-sided criterion, with \(N=q_0\) and \(H=|\operatorname{Im}\rho|\) for the point \(\rho\) at which non-vanishing is to be shown. The condition \(d\equiv7\pmod8\) is what the reciprocity of Step 4 needs, and it also makes \(2\) split in \(K\).

Estimates of this kind are known in stronger forms, from mean values of real character sums; the form here is a weak density bound for the twists of the characters of one fixed modulus.

## Sources

- Lean: `New.zero_density_quadTwist` (Theorem 2), `New.exists_entireL_quadTwist_ne_zero` (Theorem 1), with `thetaTailIntegral`, `mollifier`, `eventually_rpow_lt_thetaTailIntegral`, `sum_sq_thetaSeries_jacobiSym_le` for Steps 1–3. The four steps follow the head of the file that proves them; Steps 2 and 3 were read as statements only.
- Liu, *The Rhythm of Primes*, Theorem 5.6 and Appendix B.
- Jutila 1975; Heath-Brown 1995 (mean values of real character sums and the resulting zero-density estimates).
