## Two primes on the way from the old book to the new proof

The old book asks how many primes lie in a residue class. OpenAI’s family 384 moves the question to number fields. To see what extra information becomes available, try factoring \(T^3-2\) modulo \(7\) and modulo \(31\).

Both primes are congruent to \(1\) modulo \(3\). But the only nonzero cubes modulo \(7\) are \(1\) and \(-1\), so the cubic has no root and is irreducible. Modulo \(31\) it has three roots. Multiply to check that

\[
T^3-2\equiv(T-4)(T-7)(T-20)\pmod{31}.
\]

Take its splitting field \(K\) over the rationals. Eisenstein’s criterion at \(2\) gives irreducibility, and the discriminant \(-108\) is nonsquare. Hence the Galois group is \(S_3\). At an unramified prime the cycle lengths of Frobenius on the three roots are precisely the degrees of the irreducible factors modulo that prime. Thus \(7\) corresponds to a three-cycle and \(31\) to the identity. See the review of [Frobenius orbits over finite fields](https://kconrad.math.uconn.edu/blurbs/galoistheory/finitefields.pdf#page=9).

Why does the earlier question leave this distinction open? The only one-dimensional characters of \(S_3\) are the trivial and sign characters. Each takes the same value on these two even permutations. The standard two-dimensional representation distinguishes them. Its trace counts fixed points minus one, giving \(-1\) and \(2\) respectively. This illustrates how passing from one-dimensional characters to general number fields changes the classification of primes. Of course another modulus could separate these two individual primes. The point is to capture a single splitting law for all unramified primes.

## Where the conclusions really coincide

Return to the quadratic field \(\mathbb Q(i)\). Let \(\chi_{-4}\) be the nonprincipal character modulo \(4\). Check the Euler factors one at a time, writing \(u=p^{-s}\). If \(p\equiv1\pmod4\), there are two prime ideals of norm \(p\), giving \((1-u)^{-2}\). If \(p\equiv3\pmod4\), there is a single prime ideal of norm \(p^2\), giving \((1-u^2)^{-1}\). The ramified prime \(2\) contributes \((1-u)^{-1}\). Multiplying gives the [quadratic factorization formula](https://math.mit.edu/juvitop/old/notes/2015_Fall/NotesF6.pdf#page=3)

\[
\zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4}).
\]

The identity holds first in the region of absolute convergence and then in the critical strip by analytic continuation. Both factors are holomorphic inside the strip. Any zero of either factor survives in the product. Thus ERH for this field is equivalent to classical RH together with the zero statement for this one Dirichlet function. For general fields one must check again whether the factors can have poles. OpenAI’s [main theorem and corollary](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L103-L122) locate zeros and poles of Artin functions in the open strip, still allowing poles on the critical line.

## How the two arguments produce high multiplicity

The common starting point is [Stepanov’s method](#/c/stepanov-method). If a nonzero function vanishes to order at least \(r\) at each of \(N\) points and its poles have total degree at most \(D\), then \(rN\le D\). For integers there is a simple analogue. If a nonzero integer \(n\) is divisible by \(p^r\) at every selected prime \(p\), then \(r\sum_p\log p\le\log|n|\). The difficulty is to increase multiplicity while keeping the right side small enough.

**The November argument.** The [original development and its shortened version](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) target RH and Dirichlet GRH. Iterated theta lifts accumulate local divisibility conditions. At inert primes of an imaginary quadratic field, supersingular reduction of elliptic curves with complex multiplication gives extra divisibility of theta derivatives. Bounds on the size of lattices constrain how much divisibility can occur simultaneously, yielding a one-sided bound for a prime sum. When reading the [earlier proof outline](#/book/g-idea), look for the source of multiplicity. The [25 November rewrite](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207) keeps this idea. The precise estimates need checking in each version.

**OpenAI’s December argument.** Assume a zero off the critical line. This forces a persistent excess in a weighted prime count for some Frobenius conjugacy class. At many varying primes, congruences constrain the tensor contribution. At a single fixed, completely split prime, a choice of digits forces a substantial contribution. These bounds conflict. Recall the opening example. Pooling all primes could let a deficit in one class cancel an excess in another. The paper’s [discussion of counting by class](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1529-L1579) explains why this information matters.

### Comparing scales without confusing the parameters

Check the orders of magnitude. If the main term is \(X\), an error bounded by half the main term still allows anomalies of order \(X^{3/4}\). To locate zeros on the critical line one needs to approach the square-root scale. Schematically, suppressing other parameters and logarithms, the old argument balances \(X/m\) and \(m\) at \(m\approx\sqrt X\). The new [prime excess lemma](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1686-L1703) takes \(m\asymp X^{1/2-\delta}\), where \(m\) is a power of the fixed prime \(q\). Here the prime sum is normalized on a logarithmic scale. The required excess over the main term is at least \(m^{-1+\xi}\) with \(\xi=\delta/1000\). Multiplying by \(m\) gives an excess of at least \(m^\xi\), which tends to infinity. This explains how a seemingly vanishing gap can still drive a contradiction. The two occurrences of \(m\) measure the number of lifts and the multiplicity in a tensor construction respectively. The estimates cannot be transferred by substitution.

## Keep three verification records separate

[OpenAI’s introduction](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L124-L141) reports that the work proceeded without knowledge of the proofs in the later announcement and makes no priority claim. There is now a further record concerning that announcement. On 13 December the [verification report for project-zeros](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html) listed ERH, Artin holomorphy and two Dedekind statements from Alpöge, an anonymous collaborator and Claude. That report, the [November shortened proof check](https://math.mit.edu/~drew/shortgrh/) and the [OpenAI family 384 check](https://math.mit.edu/~drew/erh/) concern three distinct developments.

For a first reading, review the [explicit formula](#/c/explicit-formula), [Dirichlet GRH](#/c/grh-dirichlet) and the [finite-field analogue](#/book/p-function-field), then turn to the [arithmetic tensor geometry guide to family 384](https://atg.lookeng.cn/?lang=en#/papers/384-1). To compare the earlier argument, revisit [how Dirichlet nonvanishing gives its final statements](#/book/s-endgame).
