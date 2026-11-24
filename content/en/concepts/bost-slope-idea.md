## Content

The integers \(A_n\) of the previous section have two more defects. The first is rounding: an error of \(1\) in the exponent at each prime costs \(\sum_{p\le n}\log p\approx n\) in the divisibility inequality, again as large as the linear term. The second is size: \(\log|A_n|\) is about \(n\log n\), while the inert primes contribute only about \(\tfrac12n\log n\); the inequality is true but useless, wrong by a factor of two in its main term.

The cure is to replace a number by a map between lattices. Let \(T\colon L\to M\) be an injective map between Euclidean lattices of the same rank \(r\), with slope \(\mu=\widehat\deg/r\), \(\widehat\deg=-\log(\text{covolume})\), and let \(\mu_{\max}(M)\) be the largest slope of a sublattice of \(M\) ([[normalised-slopes]]). If \(T(L)\subset p^eM\), then \(T=p^eT'\) with \(T'\) still injective and \(\|T'\|=p^{-e}\|T\|\). The slope inequality \(\widehat\deg L\le r\bigl(\mu_{\max}(M)+\log\|T'\|\bigr)\) then gives
\[
e\log p\le\log\|T\|+\mu_{\max}(M)-\mu(L) .
\]
In rank \(1\) this says that a non-zero integer divisible by \(p^e\) is at least \(p^e\). Over a number field the divisibility at the finite places enters the height of the map; this is [[bost-slope-inequality]], known in transcendence theory as the slope method {{status:classical}}.

Which lattices? The objects of the route are lifts between totally definite unitary groups. For these groups an automorphic form is a function on finitely many lattice classes, a lift is a matrix, and its entries are derivatives at the origin of the theta functions of pairs of lattices. A theta series is a sum over a lattice, so its coefficients are integers with arithmetic meaning; it is also Gaussian, so its size is computed by Gaussian integrals: for the weight \(\pi^{-1}e^{-|z|^2}\) the monomials are orthogonal and
\[
\|z^a\|^2=\int_{\mathbb C}|z|^{2a}\,\pi^{-1}e^{-|z|^2}\,dz=\int_0^\infty t^ae^{-t}\,dt=a! .
\]
By the Cauchy–Schwarz inequality (see the examples below), the logarithm of the size of an \(a\)-th derivative is at most \(\tfrac12\log a!\) plus the logarithm of a Gaussian norm of a theta function. Its main term \(\tfrac12a\log a\) agrees with the divisibility at inert primes, \(\sum_{p\le a\ \text{inert}}\frac ap\log p\), which by Mertens' theorem in arithmetic progressions is \(\tfrac12a\log a+O(a)\); the factor of two from the previous paragraph disappears, and the comparison moves to the linear term. The constant in the linear term is the class mean of the periods of the CM curve. Let \(h\) be the class number of \(\mathbb Q(\sqrt{-d})\), \(\tau_{\mathfrak a}\) the reduced CM point of the ideal class \([\mathfrak a]\), and \(\eta\) Dedekind's eta function, and put \(\log\Omega=\frac1h\sum_{[\mathfrak a]}\log\bigl(4\pi\operatorname{Im}\tau_{\mathfrak a}\,|\eta(\tau_{\mathfrak a})|^4\bigr)\). By Kronecker's limit formula, the formula of Chowla and Selberg in Kronecker's form ([[chowla-selberg-formula]]),
\[
\log\Omega=\gamma+\log\frac{2\pi}{\sqrt d}-\frac{L'}{L}(1,\chi) .
\]
The identity for the inert primes contains the same \(\frac{L'}{L}(1,\chi)\), and the two cancel in the comparison. That the divisibility side and the size side produce the same linear term is the reason the method can work at all. The actual accounting uses a version normalised by the host field, in which \(\sqrt d\) is replaced by the root discriminant of the host field; the difference is the contribution of a relative different, and it cancels in the conclusion of the accounting.

Then there is the rank. A single map controls only the largest slope of its target, which may be far above the average slope. The route uses one map \(B_u\colon N_u\to R^\vee\) for each word \(u\) of a large set, shows through a Hilbert–Schmidt bound on their Gram operators that the images are spread evenly through the target, and controls the mean slope by an averaged slope inequality, the frame theorem ([[frame-theorem]], [[hilbert-schmidt-frames]]) {{status:unverified}}.

## Examples

The two defects of the lemniscate numbers can be computed directly. For \(n=101\), \(401\), \(1001\):

| \(n\) | \(\log\lvert A_n\rvert\) | inert primes \(p\le n\) | without floors (\(\sum np\log p/(p^2-1)\)) | \(p=2\) |
|---|---|---|---|---|
| \(101\) | \(306.8\) | \(167.7\) | \(180.6\) | \(34.7\) |
| \(401\) | \(1759.7\) | \(920.0\) | \(995.1\) | \(138.6\) |
| \(1001\) | \(5301.8\) | \(2753.8\) | \(2952.3\) | \(346.6\) |

The inert primes explain only about half of the size; the split primes up to \(n\) have exponent \(0\) in all three \(A_n\), and the rest comes from primes larger than \(n\). The difference between the third and the fourth column is the cost of rounding, of the order of \(n\).

Gaussian norms: \(\|z^3\|^2=\int_0^\infty t^3e^{-t}dt=6=3!\). For polynomials \(P=\sum_aP_az^a\) and \(\Theta=\sum_ac_az^a\) one has \(P(\partial)\Theta(0)=\sum_aa!\,P_ac_a\), and the Cauchy–Schwarz inequality gives \(|P(\partial)\Theta(0)|^2\le\|P\|^2\sum_aa!\,|c_a|^2\): the squared size of an entry is at most \(a!\) times a Gaussian norm.

The formula for the CM period can be checked at \(d=7\). Here \(h=1\) and \(\tau=(1+\sqrt{-7})/2\); the left side is \(\log\bigl(4\pi\operatorname{Im}\tau\,|\eta(\tau)|^4\bigr)=1.426502\), and the right side is \(\gamma+\log(2\pi/\sqrt7)-\frac{L'}{L}(1,\chi)=0.577216+0.864922-0.015636=1.426502\), and the two sides agree. For \(d=11,19,43\), all of class number \(1\), the two sides agree to \(10^{-11}\) as well.

## Role in this problem

Slopes and the complete proof of the slope inequality are in the chapter [slopes of lattices and Bost's slope inequality](#/book/o-slopes), and the background on lattices in [lattices, Hermitian bundles and the Arakelov degree](#/book/o-bg-lattices). The seven inequalities (A1)–(A7) of the accounting are this comparison for a family of lattices ([[seven-inequalities]]): (A3) is the frame theorem and (A4) is the archimedean size of the lifts. The precise estimates for the size and the CM period are in [the archimedean side](#/book/part-archimedean).

## Sources

- Bost 1996 (the slope inequality); Stuhler 1976, Grayson 1984 (slopes of lattices and the Harder–Narasimhan filtration); Chowla–Selberg 1967; Kronecker's limit formula as in Siegel 1961.
- paper-adriazola-route §3.2 (the slope inequality over the integers), §4.3, §4.6 (the archimedean side).
- paper-rubinstein-zeta §I.3 (the defects (D1)–(D3), the numbers at \(n=101\)), §I.4, §I.7 (the cancellation of the CM period).
- alpoge-remark, item 13 of the timeline (Bost's slope inequality).
- alpoge-lean-archive: `src/Formalism/HarderNarasimhan/Statement.lean`, `src/Formalism/HarderNarasimhan/StatementPl.lean` (the Bost-type slope inequality).
- Numerics: \(A_n\) computed exactly in rationals in Python; the CM periods and \(\frac{L'}{L}(1,\chi)\) with mpmath, the latter through Hurwitz zeta values.
