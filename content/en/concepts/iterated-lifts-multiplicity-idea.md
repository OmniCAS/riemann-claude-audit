## Content

Over a finite field, Stepanov's proof of the Riemann hypothesis for curves uses an auxiliary function that vanishes to order \(M\) at every rational point ([[stepanov-method]]). Let \(X\) be a curve of genus \(g\) over \(\mathbb F_q\) with \(N\) rational points. Counted with multiplicity, the auxiliary function \(f\) has at least \(M(N-1)\) zeros, while its poles, all at one fixed point, have order at most \(\ell M+nq\); zeros do not outnumber poles, so
\[
N-1\le\ell+\frac{nq}M .
\]
With \(n=M+2g\) the error is \(\ell+2gq/M\), where \(\ell\) is of the order of \(M\): one term grows with the order of vanishing, the other decreases, and the two balance at \(M\approx\sqrt q\), giving an error of the order of \(\sqrt q\). The key is the Frobenius: it makes \(f\) agree at the rational points with a much smaller function, so that high-order vanishing costs only dimension and not degree {{status:classical}}.

Over the integers there is no derivation in the arithmetic direction, and a number cannot be made to "vanish to high order" at a prime \(p\). The naive substitute fails too: raising an auxiliary polynomial to the power \(m\) multiplies the degree and the exponents of divisibility by the same factor, both sides of the inequality of divisibility against size are multiplied by \(m\), and the constant does not move ([[stepanov-determinant-idea]]).

The route's answer is to compose \(m\) theta lifts. Take a CM extension \(E/F\) and a tower of totally definite Hermitian spaces \(X_0\subset X_1\subset\dots\subset X_m\): \(X_0\) has dimension \(k\), and each step raises the dimension by \(t+1\), so that \(\dim X_j=k+j(t+1)\). An automorphic form on the totally definite unitary group \(U(X_j)\) is a function on the finitely many classes of a genus of lattices ([[automorphic-forms-definite-unitary]]), so a lift \(\Theta_j\) is a matrix, whose entries are derivatives at the origin of the theta functions of pairs of lattices ([[iterated-theta-lifts]]). When matrices are multiplied, the exponents of divisibility add: if at an inert prime \(p\) we have \(\Theta_j(\Lambda_{j-1})\subset p^{e_j}\Lambda_j\), the target lattice of each step being the source lattice of the next, then
\[
\Theta_m\circ\dots\circ\Theta_1(\Lambda_0)\subset p^{e_1+\dots+e_m}\Lambda_m .
\]
The route claims that each lift brings the same divisibility at every inert prime and costs the same archimedean size. If so, the composite of \(m\) lifts behaves like a function vanishing to order \(m\); this is what it means to replace multiplicity by the length of a chain.

Gain and cost are both multiplied by \(m\), but the errors come in two different shapes. After division by the total weight of the samples, one is \(x/m\): the sizes of the lattices at the two ends of the chain are paid once, while the gain is collected \(m\) times. The other is \(m\,x^{c\varepsilon}\): the budget of each step accumulates over the \(m\) steps. The two balance at \(m\approx\sqrt x\), where both are about \(\sqrt x\), and this is where the exponent \(\tfrac12\) comes from. In the actual construction the chain length is taken in
\[
x^{1/2-\varepsilon/16}\le m\le2x^{1/2-\varepsilon/16},
\]
and the two other errors come from auxiliary parameters: one is \(xm/k\), which requires the bottom dimension \(k\) to be at least \(xm\), and the construction takes \(k\approx x^{9/2+10\varepsilon}\); the other is controlled by the size of the host field. All four errors are \(O(x^{1/2+O(\varepsilon)})\) ([[three-error-shapes]], [[rank-scale-relation]]) {{status:reconstruction}}.

The exponent is decided by how the cost grows with \(m\). If each lift cost \(x^\delta\) instead of \(x^{c\varepsilon}\), the errors \(x/m+m\,x^\delta\) would balance at \(m=x^{(1-\delta)/2}\) and give only \((1+\delta)/2\); \(\delta=\tfrac13\) gives \(\tfrac23\). If after normalisation the second error were \(m^2\) instead of \(m\), the errors \(x/m+m^2\) would balance at \(m=x^{1/3}\) and again give only \(\tfrac23\). This \(\tfrac23\) appears in the record of the discovery ([[announcement-claim]]); the argument contains no corresponding step, and it is not part of the proof. That the cost grows only linearly in \(m\) is what the archimedean side has to prove.

## Examples

Over a finite field, take an elliptic curve (\(g=1\)) and \(q=7^4=2401\), with \(q_0=49>(g+1)^2\). With \(M=q_0\) and \(\ell=\lfloor M/2\rfloor+2=26\), the error \(\ell+2gq/M=26+98=124\) gives \(N\le q+125=2526\), only a little above the exact Hasse–Weil bound \(q+1+2\sqrt q=2500\). With \(M=1\) the same argument gives \(N-1\le(2g+1)q+g+1=7205\), and the main term is already wrong by a factor of three.

Over the integers, the error model \(x/m+(\text{cost per step})\cdot m\) at \(x=10^{12}\) gives:

| model | optimal \(m\) | least error | compare |
|---|---|---|---|
| \(x/m+m\) | \(10^6\) | \(2\times10^6\) | \(x^{1/2}=10^6\) |
| \(x/m+m\,x^{0.01}\) | \(8.7\times10^5\) | \(2.3\times10^6\) | \(x^{0.505}=1.15\times10^6\) |
| \(x/m+m\,x^{1/3}\) | \(10^4\) | \(2\times10^8\) | \(x^{2/3}=10^8\) |
| \(x/m+m^2\) | \(7.9\times10^3\) | \(1.9\times10^8\) | \(x^{2/3}=10^8\) |

The second row shows that a small cost such as \(x^{c\varepsilon}\) raises the exponent only by \(O(\varepsilon)\), which disappears when \(\varepsilon\to0\) in the criterion; the costs of the last two rows change the exponent itself. Missing the optimal length by one order of magnitude turns \(x/m+m\) from \(2\times10^6\) into \(1.01\times10^7\).

## Role in this problem

This is the route's main new idea. The definition of the chain, the families of Hermitian spaces and the ranks are in the chapter [the chain of theta lifts](#/book/c-chain); the shapes of the errors and the balance at \(m\approx\sqrt x\) in [the seven inequalities and the exponent one half](#/book/c-accounting); the divisibility of a single lift in [the gain at inert primes](#/book/i-gain); the proof that the cost grows only linearly in [the archimedean side](#/book/part-archimedean). The balance over finite fields is in [Stepanov's method over finite fields](#/book/o-stepanov).

## Common pitfalls

A lift of the chain is defined as a matrix of derivatives at the origin of the theta functions of pairs of lattices. It is a finite sum of the same kind as the classical theta lift defined by the Weil representation, but the two have not been proved to agree; reading the chain as classical theta lifts is an interpretation ([[seesaw-bessel-idea]]).

## Sources

- Stepanov 1969; Bombieri 1974 (the proof over finite fields and the balance).
- paper-adriazola-route §3.1 (Theorem 3.1), §4.1 (Proposition 4.1 and the error shapes (4.10)), §4.2 (the test with powers), §9.1 (Propositions 9.1, 9.2).
- paper-rubinstein-zeta §I.7, §I.8 (the errors (I.35), the explanation of \(\tfrac23\)); paper-jaswal-zenodo §3.5, Table 3.
- alpoge-remark, items 8–10 and 14 of the timeline.
- alpoge-lean-archive: `src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean` (`RankVal`, the range of the chain length); `src/Development/AbelianVarietyTheory/Proofs/GlobalInterpolation/LevelChainSharpColumnValuationOfStability.lean` (`chain_into`, divisibility adds along the chain).
