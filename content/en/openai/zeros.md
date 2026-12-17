## Why an inert prime first appears at its square

Start with a coefficient in the [Euler product](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L88-L102) of a number field \(K\). Its negative logarithmic derivative in \(\Re w>1\) is

\[
-\frac{\zeta'_K}{\zeta_K}(w)
=\sum_{\mathfrak p}\sum_{j\ge1}
 \frac{\log N\mathfrak p}{(N\mathfrak p)^{jw}}.
\]

Differentiation cancels the \(1/j\) from the logarithm, so every power receives weight \(\log N\mathfrak p\). In \(\mathbb Q(i)\), for example, 5 splits into two primes of norm 5. The coefficient of \(5^{-w}\) is \(2\log 5\). The prime 3 is inert. Its coefficient at \(3^{-w}\) vanishes, but that at \(9^{-w}\) is \(2\log 3\). **A square in the expansion over rational prime powers can be the very first term of a prime ideal.**

Over \(\mathbb Q\), the partial sum of coefficients is \(\psi(x)=\sum_{p^j\le x}\log p\). Where does \(-x^\rho/\rho\) in the [classical explicit formula](https://math.mit.edu/~drew/RHextended.pdf#page=4) come from? The Perron integral multiplies the negative logarithmic derivative by \(x^w/w\). Moving the contour to the left picks up \(x\) at \(w=1\) and \(-r x^\rho/\rho\) at a strip zero of multiplicity \(r\). These are two types of residues. The full formula also includes the origin and the trivial zeros, takes the midpoint at a jump and truncates the sum over zeros symmetrically in height.

## Does a counterexample survive passage to the normal closure?

Suppose that for some number field \(k\), \(\zeta_k\) has an off-line zero \(\rho\) in the open strip. The [functional equation](https://math.mit.edu/classes/18.785/2015fa/LectureNotes18.pdf#page=11) relates the completed function at \(w\) and \(1-w\). The added factors are holomorphic and nonzero in the strip. Together with conjugation symmetry this lets us take \(\Re\rho>1/2\).

To distinguish primes by a Galois group, take the normal closure \(K\) of \(k\) over \(\mathbb Q\). Writing \(\zeta_k\) as a factor of \(\zeta_K\) raises a question. Could poles of the other meromorphic factors cancel its zero?

[Proposition 3.4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1728-L1770) first considers \(K/k\) with group \(G_0\). For each irreducible character \(\psi\), let \(n_\psi\) be the order of its Artin \(L\)-function at \(\rho\), counting poles negatively. Write \(m_K(\rho)=\operatorname{ord}_\rho\zeta_K\) and form the virtual character \(\Theta=\sum_\psi n_\psi\psi\).

1. For any \(g\in G_0\), restrict \(\Theta\) to the cyclic group \(\langle g\rangle\). Frobenius reciprocity and Artin induction identify its coefficients with orders of finite-order Hecke \(L\)-functions at the same point. Holomorphy in the strip makes these coefficients nonnegative.
2. Factorization for the cyclic extension gives their sum as \(m_K(\rho)\). Each irreducible character of the cyclic group has modulus one, so \(|\Theta(g)|\le m_K(\rho)\).
3. Average the square of the modulus over the full group. Orthogonality gives

\[
\sum_\psi n_\psi^2
=\frac{1}{|G_0|}\sum_{g\in G_0}|\Theta(g)|^2
\le m_K(\rho)^2.
\]

The trivial character has \(L\)-function \(\zeta_k\), so the left side is at least one. It follows that \(\zeta_K(\rho)=0\). The argument allows negative \(n_\psi\) and does not assume Artin holomorphy.

## A conjugacy class versus one specified element

Now switch to \(G=\operatorname{Gal}(K/\mathbb Q)\) and \(d=|G|\). An unramified \(p\) determines a Frobenius conjugacy class. Choosing a place \(v\) above it specifies an element. The later congruence \(h(z)^p\equiv z\pmod v\) calls for arithmetic Frobenius \(h^{-1}\). Let \(C\) be the class of this inverse. [Counting by local degrees](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1651-L1684) gives

\[
\sum_{\substack{v\mid p\\ \mathrm{Frob}_v=h^{-1}}}
\frac{[K_v:\mathbb Q_p]}{d}
=F_C(\mathrm{Frob}_p),\qquad
F_C=\frac{\mathbf 1_C}{|C|}.
\]

Try \(S_3\). The three transpositions form one class. For \(\sigma=(12)\), precisely two of the six elements \(g\) satisfy \(g^{-1}\sigma g=(12)\), since only the identity and \((12)\) commute with \((12)\). The weight is \(2/6=1/3\). Multiplying by the [Chebotarev density](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1556-L1582) of \(3/6\) gives \(1/6\). In general every class has mean weight \(1/d\).

Check the direction of the inverse. Arithmetic Frobenius satisfies \(\mathrm{Frob}_v(y)\equiv y^p\pmod v\). Substituting \(y=h(z)\) shows that taking \(\mathrm{Frob}_v\circ h\) to be the identity recovers the original value for all \(z\). A transposition is its own inverse, so our example conceals this detail. In a cyclic group of order three the two nonidentity elements are inverse but not conjugate. Reversing the convention changes the entire class of primes being counted.

## Which zeros remain visible in one class?

Fix \(g\in C\) and put \(U=\langle g\rangle\). First locate \(g\) within \(U\). Finite Fourier inversion says that \(\sum_{\chi\in\widehat U}\overline{\chi(g)}\chi(u)\) equals \(|U|\) at \(u=g\) and zero elsewhere. Induce this function from \(U\) to \(G\) and divide by \(d\) to obtain

\[
F_C=\frac1d\sum_{\chi\in\widehat U}
\overline{\chi(g)}\operatorname{Ind}_U^G\chi .
\]

Check the constant. The induction formula counts all \(x\) with \(x^{-1}\sigma x=g\). The factor \(1/|U|\) in front cancels the value \(|U|\). For \(\sigma\in C\) there are \(d/|C|\) terms, so division by \(d\) gives the desired weight. We can therefore observe any class in the larger group using just one-dimensional characters of a cyclic extension.

A [character expansion on the cyclic subgroup](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1780-L1814) leads to

\[
D_C(w)=-\frac{1}{d}\sum_{\chi\in\widehat U}
\overline{\chi(g)}\frac{L'_\chi}{L_\chi}(w)
=\sum_{p,\nu\ge1}\lambda_C(p^\nu)(\log p)p^{-\nu w},
\]

where \(p\) runs over primes, the series holds in \(\Re w>1\), and \(L_\chi\) is attached to \(K/K^U\). At unramified primes, \(\lambda_C(p^\nu)=F_C(\mathrm{Frob}_p^\nu)\). At ramified primes keep the coefficients from inertia invariants to retain primitive functions during the contour shift.

The residue of \(D_C\) at 1 is \(1/d\). At a strip zero \(\rho\) of \(\zeta_K\), write \(r_C(\rho)\) for the residue, taking it to be zero when there is no pole. The identity class gives \(r_{\{1\}}=-m_K(\rho)/d\). For a real zero this matters. Counting only completely split primes gives the wrong sign for a positive excess.

Why can we find a positive sign? [Sum over the classes with weights equal to their sizes](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1815-L1829). This recovers \(-\zeta'_{\mathbb Q}/\zeta_{\mathbb Q}\) up to ramified corrections holomorphic in the right half-plane. For real \(0<w<1\), the alternating series \((1-2^{1-w})\zeta(w)\) is positive, so \(\zeta(w)\ne0\). At such a real zero of \(\zeta_K\), the real residues satisfy \(\sum_C |C|r_C(\rho)=0\). Some class must give a positive residue.

Here is another check by hand. In a quadratic extension write \(\tau\) for the nontrivial automorphism. An unramified inert prime has \(\mathrm{Frob}_p=\tau\) but \(\mathrm{Frob}_p^2=1\), so its first and second powers contribute to different classes. At a hypothetical real strip zero of multiplicity \(r\) of \(\zeta_K\), the two residues are exactly \(-r/2\) and \(r/2\). Combining them loses the very contribution we want to see.

## From a cumulative count to a moving window

Let \(t=\log(X/s)\), where \(s>0\) is a dilation. Observe the log coordinate with a smooth compactly supported weight \(W\) and put \(\widehat W(z)=\int_{\mathbb R}W(v)e^{zv}\,dv\). The [explicit formula of Section 3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1832-L1872) reads

\[
\begin{aligned}
&\sum_{p,\nu\ge1}\lambda_C(p^\nu)
 \frac{\log p}{p^\nu}W(\nu\log p-t)\\
&\quad=\frac{\widehat W(0)}{d}
+\sum_\rho r_C(\rho)\widehat W(\rho-1)e^{(\rho-1)t}
+\mathcal R_W(t).
\end{aligned}
\]

The integrand is \(D_C(1+z)\widehat W(z)e^{zt}\). The shift by one explains both \(p^{-\nu}\) on the left and \(\rho-1\) on the right. Moving from \(\Re z=1\) to \(-3/2\) gives a possible residue at \(z=-1\) and an integral on the new line. They are \(O_{K,W}(e^{-t})\) and \(O_{K,W}(e^{-3t/2})\) respectively for fixed \(W\) as \(t\to\infty\). The zero sum converges absolutely. Each distinct zero appears once because the residue accounts for multiplicity.

Translate this back into prime counts. For first powers, a weight concentrated near \([0,b]\) samples primes near the interval from \(X/s\) to \(e^b X/s\). Doubling \(s\) halves the sampling scale. If \(\widehat W(0)=b\), the main term stays at \(b/d\), but the phase of a pair of zeros changes. That is how the next argument uses dilation to control the sign.

For \(K=\mathbb Q\) there is just one class, \(D_C=-\zeta'/\zeta\), and [Theorem 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L103-L111) specializes to classical RH. In general the choice of class settles the sign for a real zero. Nonreal zeros can still oscillate, and a window varying with \(X\) needs fresh error estimates. The [next chapter](#/openai/bands) explains how to get a positive excess throughout a set of dilations.
