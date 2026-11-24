## Statement

Read backwards from the final statements, the route's argument is a reduction in five layers. Each layer replaces the statement needed by the layer above with a more specific one, and the last layer ends in a few arithmetic inputs.

The first layer is the endgame. Write (ZF) for the statement: for every primitive Dirichlet character \(\psi\) and every \(s\) with \(\operatorname{Re}s>\tfrac12\), \(L(s,\psi)\neq0\), with \(s=1\) excluded when \(\psi\) is the trivial character modulo \(1\), that is, when \(L(s,\psi)=\zeta(s)\); (ZF*) is the same statement for all Dirichlet characters. By the Euler factors, (ZF) and (ZF*) are equivalent; by the functional equations, (ZF*) implies the Riemann Hypothesis and the critical-line statements for Dirichlet L-functions, that is, all the final statements (S1)–(S4). This layer is classical mathematics with complete short proofs; the Lean version of the deduction from (ZF*) to (S1), (S3), (S4) passed a comparator check {{status:certified}}, while the step from (ZF) to (ZF*) is not part of that check.

The second layer is the windowed Landau criterion. Let \(\psi\) be a primitive character of order \(o\), let \(K_\psi\) be the set of primitive characters inducing the powers \(\psi^j\) (\(0\le j<o\)), and put
\[
G_{\mathrm{cyc}\,\psi}(x)=G(x)+\frac1{3o+1}\sum_{1\neq\xi\in K_\psi}G_\xi(x),
\]
where \(G\) and \(G_\xi\) are the smoothed Chebyshev functions. The criterion asserts: if for every sufficiently small \(\varepsilon>0\) there are arbitrarily large \(Y\) with \(G_{\mathrm{cyc}\,\psi}(x)\le x^{1/2+9\varepsilon}\) for all \(x\in[Y,Y^{3/2}]\), then the L-function of every character in \(K_\psi\) has no zeros on \(\operatorname{Re}s>\tfrac12\), and in particular \(L(s,\psi)\) has none. The zeros of the L-functions to be proved zero-free enter at this layer only. The rest of the argument consists of inequalities about sums over primes, lattices and automorphic forms; the choice of the auxiliary primes also uses zero-density estimates and known zero-free regions, but for the L-functions of auxiliary characters.

The third layer is the accounting and the character averaging. At each scale \(x\) of a window the route takes a CM host field, a family of lattices \(N_u\) of automorphic forms (\(u\) running over a large set of "words") and their period pairings into a common lattice. If the slopes, heights and local terms of these lattices satisfy seven inequalities (A1)–(A7) between real numbers, then a weighted sum over inert primes is at most its main term, with an error of \(x^{1/2+O(\varepsilon)}\) per unit of weight. Averaging over the characters of the Galois group of the host field turns this sum into \(G_{\mathrm{cyc}\,\psi}(x)\) plus twists by a few auxiliary characters; two well-chosen auxiliary primes make these twists of size about \(\sqrt x\) only. The proofs in this layer are inequalities between real numbers and classical estimates of analytic number theory.

The fourth layer is the geometric core: to show that data satisfying (A1)–(A7) exist at every scale of a window. The data are built from a chain of about \(\sqrt x\) theta lifts. What has to be proved is the divisibility at inert primes, the archimedean size of the lifts with an averaged slope inequality, and the seesaw identities that connect the two ends of the chain.

The fifth layer consists of the arithmetic inputs: a uniform bound on windows for the Tate–Shafarevich groups of Tate twists (V), Galois representations attached to automorphic representations over CM fields with their local–global compatibility (LG), a partial local Langlands statement, and a set of statements named after theorems of the literature. For the fourth and fifth layers there are only reconstructions read from the Lean code {{status:unverified}}.

## Intuition

The whole argument is one comparison: divisibility does not exceed size ([[divisibility-versus-size]]). A non-zero algebraic object that is highly divisible at many primes cannot be small archimedeanly; adding up the divisibility over the primes gives an upper bound for a sum over primes. The second layer says that such an upper bound, with square-root precision on sparse windows only, already excludes zeros. The third layer writes the comparison as a slope inequality between lattices, arranged so that the primes are weighted by exactly the kernel \((x/n-1)_+\) of \(G\). The fourth layer builds objects that really have this divisibility and this size.

The model over finite fields is [[stepanov-method]]. An auxiliary function vanishes to order \(M\) at every rational point, the number of zeros is at most the number of poles, and the two errors balance at \(M\approx\sqrt q\). The second layer corresponds to "a one-sided bound for the number of points already gives the Riemann hypothesis", the third to "zeros do not outnumber poles", the fourth to the auxiliary function and its multiplicity, with the chain length \(m\approx\sqrt x\) in the role of \(M\approx\sqrt q\).

## Examples

Take the character \(\psi\) of order four modulo \(5\) with \(\psi(2)=i\), so that \(o=4\) and the weight is \(\tfrac1{13}\). Its square \(\psi^2\) is the quadratic character modulo \(5\) and \(\psi^3=\bar\psi\); all are primitive, so \(K_\psi=\{1,\psi,\psi^2,\bar\psi\}\). \(G_\xi\) depends only on \(\operatorname{Re}\xi(n)\), so \(G_{\bar\psi}=G_\psi\), and the function needed by the second layer is
\[
G_{\mathrm{cyc}\,\psi}=G+\tfrac1{13}\bigl(2G_\psi+G_{\psi^2}\bigr).
\]
Its coefficient at a prime power is \(\Lambda(n)\bigl(1+\tfrac1{13}(2\operatorname{Re}\psi(n)+\psi^2(n))\bigr)\): \(\tfrac{16}{13}\Lambda(n)\) for \(n\equiv1\pmod5\) and \(\tfrac{12}{13}\Lambda(n)\) for \(n\equiv2,3,4\pmod5\); when \(n\) is a power of \(5\) the non-trivial characters vanish and the coefficient is just \(\Lambda(n)\). What the criterion uses is only that the weights are positive: the residue at a zero \(\rho\) is a positive combination of the multiplicities of \(\rho\) as a zero of the various L-functions, so no zero of one of them can be cancelled by another. If \(G_{\mathrm{cyc}\,\psi}\) is at most \(x^{1/2+9\varepsilon}\) on windows, the conclusion covers \(\zeta\), \(L(s,\psi)\), \(L(s,\psi^2)\) and \(L(s,\bar\psi)\) at once.

The objects that the third and fourth layers use at such scales are large. For \(\varepsilon=0.01\) and \(x=10^{19}\), the chain length \(m\) lies in \([x^{1/2-\varepsilon/16},2x^{1/2-\varepsilon/16}]\), about \(3\times10^9\); the host field has degree \(4n\) with \(n\ge x^{2+8\varepsilon}\approx3\times10^{39}\). These objects occur only in an existence proof and are never computed.

## Role in this problem

The first layer is the chapter [the endgame](#/book/s-endgame). The second layer is the chapters [smoothed Chebyshev functions](#/book/s-chebyshev), [the windowed Landau criterion](#/book/s-landau) and [the cyclotomic level and the window inequality](#/book/s-reduction); the last of these states what has to be proved as the [[window-inequality]]. The third layer is [the accounting of the chain](#/book/part-chain), [auxiliary primes and host fields](#/book/part-host) and [the assembly](#/book/part-assembly). The classical models of the fourth layer are in [origins of the idea](#/book/part-origins), and the layer itself is [divisibility at the finite places](#/book/part-inert), [the archimedean side](#/book/part-archimedean) and [seesaw identities and integral structures](#/book/part-seesaw). The fifth layer is [Tate–Shafarevich groups and Galois representations](#/book/part-galois) and [the formalised classical theorems](#/book/part-literature).

The following sections of this chapter take one idea each, in the order of the argument: one-sided bounds on windows ([[lambda-smoothing-idea]]), divisibility against size and its limits ([[stepanov-determinant-idea]]), smooth exponents from complex multiplication and the passage from one quadratic field to all characters ([[invariant-derivation-cm-idea]]), from numbers to lattices ([[bost-slope-idea]]), a chain of lifts in place of multiplicity ([[iterated-lifts-multiplicity-idea]]), the link between the two ends of the chain ([[seesaw-bessel-idea]]), and the control of denominators ([[vandiver-weakening-idea]]).

As to what is new: the new ingredients are concentrated in three places, a chain of theta lifts as a substitute for multiplicity, the choice of its length, and the weak form of Vandiver's conjecture; none of the three has a known precedent in the literature. Ten further statements of the chain have no known reference ([[ten-no-reference-statements]]). Everything else is classical, or a special case of a classical theorem: the functional equations, Landau's theorem, zero-free regions and zero-density estimates, class field theory and complex multiplication, Harder–Narasimhan theory and Bost's slope inequality, the theta correspondence and the Siegel–Weil formula, Galois representations of automorphic representations, Iwasawa theory and Euler systems.

## Common pitfalls

The five layers are a mathematical reading, ordered by "who supplies what to whom"; they are not the calling order of the code. In the code, the proof of the deep statement combines the three arithmetic inputs at the very top and then descends through a long chain of intermediate statements to the windowed criterion ([[deep-statement-route]]).

The third layer does not contain the difficulty of the Riemann Hypothesis. It only converts a family of lattice data satisfying seven inequalities into an inequality on windows; the difficulty lies in the fourth and fifth layers, which have to show that such data exist.

## Sources

- paper-adriazola-route §1.1 (Results 1–5), §1.2 (outline of the argument), §2.3 Theorem 2.4, §2.4 Corollary 2.5, §4.1 Proposition 4.1, §7, §8, §9.
- paper-rubinstein-zeta Part I, §I.0–§I.8 (the whole argument in the case of \(\zeta\)).
- paper-jaswal-zenodo §2.1–§2.3 (the final theorems and the three inputs), §3, Table 1 (statements without a reference).
- alpoge-lean-archive: `src/Main.lean`; `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`UpperTheory.Top.plugAll`); `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`Level.wt`, `Level.Gm`, the weight \((3o+1)^{-1}\)); `src/Development/AbelianVarietyTheory/Definitions/GlobalTwisting/PairRowIffQdRows.lean` (`RankVal`, the range of the chain length).
- Stepanov 1969; Bombieri 1974 (the model over finite fields).
