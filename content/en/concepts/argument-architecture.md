## Statement

Read downwards from the final statements, the argument is a reduction in five layers. Each layer reduces what the layer above needs to a more specific statement, ending in arithmetic inputs. The division below is this site's, based on the outline in §1.2 of the main-line paper and on the other reconstructions; for each layer we give its input, its output, the part of the book and the status.

```text
(S1)–(S4)  RH and Dirichlet GRH
   ↑ layer 1  endgame: functional equations and Euler factors
(ZF∗)  every Dirichlet L-function is non-zero on Re s > 1/2
   ↑ layer 2  windowed Landau criterion
window inequality  G_Λ(x) ≤ x^{1/2+Cε} for x in windows [Y, Y^{3/2}] arbitrarily far out
   ↑ layer 3  arithmetic engine: host field, balance identity, character averaging, slope inequality
family of lattice data  for each word u, lattices N_u, R and a period pairing B_u satisfying seven inequalities
   ↑ layer 4  existence of the data families: a chain of about √x theta lifts
arithmetic inputs  Ш window bound (V), Galois representations (LG), partial local Langlands (LLC⁻), literature theorems
   layer 5
```

**Layer 1: the endgame.** Input: the [[deep-statement-every-character|deep statement]] \((\mathrm{ZF}\ast)\); output: the five final theorems. It uses only the functional equations of \(\zeta\) and of Dirichlet L-functions, the non-vanishing of Euler factors on \(\operatorname{Re}s>0\), and properties of the gamma factors. Part I, [[endgame-reduction|endgame]] {{status:certified}}.

**Layer 2: the windowed Landau criterion.** Input: the [[window-inequality|window inequality]]: for the [[cyclotomic-level|cyclotomic level]] of a primitive character \(\psi\), the weighted function \(G_\Lambda=G+\sum w(\xi)\operatorname{Re}G_\xi\) is at most \(x^{1/2+C\varepsilon}\) on a sequence of windows \([Y,Y^{3/2}]\) arbitrarily far out. Output: the powers of \(\psi\) have no zeros on \(\operatorname{Re}s>\tfrac12+C\varepsilon\); letting \(\varepsilon\to0\) gives (ZF), and the Euler factors then give \((\mathrm{ZF}\ast)\). This is the only place where zeros enter the argument. Part I, [[windowed-landau-criterion]] {{status:paper}}.

**Layer 3: the arithmetic engine.** Input: two things — a family of lattice data (for each “word” \(u\) a hermitian lattice \(N_u\), a common lattice \(R\) and a period pairing \(B_u\colon N_u\to R^\vee\), whose slopes, heights and local terms satisfy seven inequalities (A1)–(A7)), and square-root bounds for the characters twisted at the auxiliary primes \((q,d)\). Output: the window inequality. There are four mechanisms:

- *Host field*: an abelian CM field ramified only at 2, at the conductor of \(\psi\) and at the two auxiliary primes; its Galois group turns conditions on inert primes into sums of Dirichlet characters ([[host]]);
- *Balance identity*: orthogonality of characters on a finite abelian group writes the “excess” counted by the lattice data as a main term plus a combination of the \(G_\psi\) ([[balance-identity]], [[inert-prime-identity]]);
- *Character averaging*: averaging over the translates by a subgroup turns the excess into a bound for \(G_\Lambda\) at a point, and this is where the weights \(1/(3o+1)\) come from (Result 4 of the main-line paper);
- *Slope inequality*: [[bost-slope-inequality|Bost's slope inequality]] and the [[frame-theorem|frame theorem]] put “divisibility” and “size” into one inequality ([[seven-inequalities]]).

Parts II, III, VIII and IX. The accounting, the inert-prime identity, the passage from the excess to a bound at a point, and the auxiliary primes are all proved in the main-line paper {{status:paper}}.

**Layer 4: existence of the data families.** Input: the arithmetic statements of layer 5; output: lattice data satisfying the seven inequalities, at every scale of a window. The construction uses a chain of about \(\sqrt x\) theta lifts: successive lifts between definite unitary groups, each bringing divisibility at the inert primes and costing a controlled size at the archimedean places ([[iterated-lifts-multiplicity-idea]]). This layer contains the gain and loss at inert primes (Part IV), the height of the period maps, the CM period and the covolumes of lattices of cusp forms (Part V), the seesaw identities and integral structures along the chain (Part VII), and the existence R5 of the host field and auxiliary data (Part VIII). The main-line paper reconstructs these mechanisms from the Lean text, and seven internal packages have not been read completely {{status:unverified}}.

**Layer 5: arithmetic inputs.** A uniform bound on windows for the Tate–Shafarevich groups of Tate twists, (V) (“a weakening of Vandiver”); Galois representations attached to regular algebraic polarised cuspidal representations over CM fields, with local–global compatibility required only in two restricted cases, (LG); a partial local Langlands statement, \((\mathrm{LLC}^{-})\); and a large number of statements named after literature theorems, which the development proves for itself. Parts VI and X {{status:unverified}}.

**The four load-bearing points.** The main-line paper and the other reconstructions agree that the following four points carry the weight of the argument:

| Point | Content | Layer | Part |
|---|---|---|---|
| (A) [[load-bearing-a-twisted-bounds]] | square-root bounds for the characters twisted by the auxiliary pair of primes | input of layer 3 | VIII |
| (B) [[load-bearing-b-divisibility]] | the divisibility inequality (DIV) along the chain and the loss bound | layer 4 | IV |
| (C) [[load-bearing-c-identification]] | the identification hypothesis (Id): the quantity counted by the lattice data equals the arithmetic quantity over inert primes | between layers 3 and 4 | IX |
| (D) [[load-bearing-d-sha-plus]] | the plus part of the \(\text{Ш}\) window bound (of Vandiver type) | layer 5 | VI |

The derivation of (A) is proved in the main-line paper {{status:paper}}; (B), (C), (D) are only reconstructed from the Lean text {{status:unverified}}.

**Interfaces between the layers.** The main-line paper writes the places where the geometric core enters the analytic frame as interface statements transcribed from the archive, and they fall exactly between the layers:

| Interface | Content | Connects |
|---|---|---|
| R6 | the one-sided inequality on windows | output of layer \(3 \to\) input of layer 2 |
| R1, R2 | slopes and gains of the lattices of the chain; integrality and height bound of the period pairing | output of layer \(4 \to\) the seven inequalities of layer 3 |
| R3 | the sizes of the quantities, among them \(x^{1/2-\varepsilon}\le m\le x^{1/2+\varepsilon/2}\) | parameters of layer \(4 \to\) the balance of errors in layer 3 |
| R4 | the \(\text{Ш}\) window bound and the local terms at the twisted places | layer \(5 \to\) layer 4 |
| R5 | existence of the host field and auxiliary data at every scale of a window | layer 5 and classical analytic inputs \(\to\) layers 3 and 4 |
| R7 | the further input needed to pass from the sum over inert primes to a bound for \(G\) itself | inside layer 3 |

R1–R7 are theorems of the archive; the main-line paper only writes out their statements, and their proofs are reconstructed from the Lean text {{status:unverified}}.

**The classical mathematics of each layer.** Layer 1: functional equations and the gamma function. Layer 2: Mellin transforms, Landau's theorem on Dirichlet integrals of one sign, Cauchy's estimates. Layer 3: orthogonality of characters on finite abelian groups, slopes of lattices and Harder–Narasimhan theory, Bost's slope inequality, primes in arithmetic progressions, zero-free regions and zero-density estimates. Layer 4: the Weil representation and the theta correspondence, automorphic forms on definite unitary groups and the Siegel mass formula, complex multiplication and formal groups, the Chowla–Selberg formula, the arithmetic Hilbert–Samuel theorem. Layer 5: Galois cohomology and Poitou–Tate duality, Iwasawa theory and Euler systems, automorphy lifting, \(p\)-adic Hodge theory. The “Background” chapters at the start of each part supply these prerequisites.

## Intuition

The whole argument is one comparison: **divisibility at most size** ([[divisibility-versus-size]]). If a non-zero algebraic object is highly divisible at many primes, its archimedean size cannot be small; adding up the “amount of divisibility” over the primes gives an upper bound for a sum over primes. Layer 2 says that if this upper bound reaches square-root precision on sparse windows, it already excludes zeros. Layer 3 writes the comparison as a slope inequality between lattices and matches \(\Lambda(n)\) in the sum over primes exactly with the kernel \((x/n-1)_+\) of \(G\). Layer 4 has to build objects that really have such divisibility and size: there is no differentiation over the integers, no way to make a number vanish to high order at a prime, so multiplicity is imitated by composing \(m\) theta lifts; the longer the chain, the larger the gain, but the cost grows with the length too, and the two balance at \(m\approx\sqrt x\), which is where the exponent \(\tfrac12\) comes from. Layer 5 supplies the control of integrality and denominators that layer 4 needs.

The analogy over finite fields is [[stepanov-method|Stepanov's method]]: an auxiliary function vanishes to order \(M\) at all rational points, zeros are at most poles, and the two errors balance at \(M=\sqrt q\). In the five layers, layer 2 corresponds to “an upper bound for the number of points implies the Riemann hypothesis”, layer 3 to “zeros at most poles”, and layer 4 to the auxiliary function and its multiplicity.

**The order in the code is different.** In the archive the proof term of the deep statement `everyCharacter` combines the three arithmetic inputs (LG), \((\mathrm{LLC}^{-})\), (V) right at the top level, and then passes through a long series of intermediate statements to the window criterion ([[deep-statement-route]], [[top-level-chain]]) {{status:code-review}}. The five layers are a mathematical reading, ordered by “who supplies what to whom”, not by the order of calls in the code.

## Examples

**A hypothetical zero passing through the five layers.** Suppose that \(\zeta\) had a zero at \(\rho=0.6+10i\) (an assumption, to see what each layer does). By the explicit formula, \(\rho\) and \(\bar\rho\) contribute to \(G(x)\)
\[
2\operatorname{Re}\frac{x^\rho}{\rho(1-\rho)}=\frac{2x^{0.6}}{|\rho(1-\rho)|}\cos\bigl(10\log x-\alpha\bigr),\qquad |\rho(1-\rho)|=|0.6+10i|\,|0.4-10i|\approx100.26 .
\]
The amplitude is about \(0.01995\,x^{0.6}\). With \(\varepsilon=0.01\) and \(C=1\) the window inequality asks for \(G(x)\le x^{0.51}\); the amplitude exceeds \(x^{0.51}\) exactly when \(x^{0.09}>50.1\), i.e. for \(x>10^{18.9}\). The cosine has period \(2\pi/10\approx0.63\) in \(\log x\), while a window \([Y,Y^{3/2}]\) has length \(\tfrac12\log Y\) on the logarithmic scale, more than one period as soon as \(Y>4\). So in every window beyond \(10^{19}\) this term pushes \(G\) above \(x^{0.51}\) somewhere. The criterion of layer 2 turns this sketch into a rigorous argument (the contributions of the other zeros are controlled by estimates of Taylor coefficients); layers 3 to 5 have to prove exactly the opposite inequality.

**The function handed from layer 3 to layer 2.** Take a character \(\psi\) of order 4 modulo 5 (\(\psi(2)=i\)). Its cyclotomic level consists of the primitive characters inducing the members of \(\langle\psi\rangle=\{1,\psi,\psi^2,\psi^3\}\), with no distinguished character, and all weights are \(w=(3o+1)^{-1}=\tfrac1{13}\) (\(o=4\)). So the function layer 2 needs is
\[
G_\Lambda=G+\tfrac1{13}\bigl(\operatorname{Re}G_\psi+G_{\psi^2}+\operatorname{Re}G_{\psi^3}\bigr),
\]
where \(\psi^2\) is the quadratic character modulo 5 and \(\psi^3=\bar\psi\). Its Dirichlet coefficients are \(\Lambda(n)\bigl(1+\tfrac1{13}\sum_{\xi\neq1}\operatorname{Re}\xi(n)\bigr)\ge\Lambda(n)\bigl(1-\tfrac3{13}\bigr)>0\). The criterion says: if \(G_\Lambda\) is at most \(x^{1/2+C\varepsilon}\) on windows, then \(\zeta\) and these three L-functions have no zeros on \(\operatorname{Re}s>\tfrac12+C\varepsilon\). The engine of layer 3 has to prove the upper bound on windows for this particular \(G_\Lambda\); its weight \(\tfrac1{13}\) comes from the character averaging over the host field (main-line paper §7.4) {{status:paper}}.

**How large the objects of the engine are there.** At \(x=10^{19}\) the chain length \(m\) is about \(\sqrt x\approx3\times10^9\), and the host field has degree \(4n\) with \(n\) about \(x^{2+8\varepsilon}\approx10^{39.5}\). These quantities exist only in the proof and are never computed; they show that the “construction” here is a pure existence argument {{status:paper}}.

## Role in this problem

This is the map of the whole book. The order of the parts reads the five layers from the top down: Part I treats layers 1 and 2; Part II the classical models of layers 3 and 4 (Stepanov, Chebyshev, Bost); Part III the accounting of the chain, the interface between layers 3 and 4; Parts IV to VII the mechanisms of layers 4 and 5; Part VIII hosts and auxiliary primes; Part IX assembles the layers back into the criterion; Part X the literature statements of layer 5. The check status by part is in [[status-by-step]], and the chapter [The idea of the proof](#/book/g-idea) tells the whole route in a few pages.

## Common pitfalls

- **Thinking zeros appear in every layer.** Zeros appear only in layer 2; everything after it is inequalities about sums over primes, lattices and automorphic forms.
- **Thinking the load-bearing points are equally uncertain.** The derivation of (A) is proved in the text and depends only on classical inputs and one statement quoted from the archive; (B), (C), (D) have only reconstructions read off the Lean.
- **Taking the five layers for the module structure of the code.** The directories and the order of calls in the code do not follow these five layers; the layers are a mathematical reading. The reconstructions do not all cut the argument the same way either: the outline of the main-line paper, for example, proceeds in seven paragraphs (“criterion, Stepanov over the integers, gain at inert primes, archimedean side, Galois cohomology, records and host, assembly”), which this site merges into five layers.
- **Thinking all five layers are new mathematics.** Layers 1 and 2 and most of layer 3 combine classical mathematics (functional equations, theorems of Landau type, orthogonality of characters, slope theory, classical estimates of analytic number theory), even though the derivation as a whole has no precedent in the literature; the reconstructions agree that the new ideas are concentrated in layers 4 and 5: a chain of lifts as a substitute for multiplicity, the choice of its length, and a weakened form of Vandiver's conjecture.
- **Thinking the engine of layer 3 contains the difficulty of RH.** The engine only turns a family of lattice data into the window inequality; the difficulty lies in proving, in layers 4 and 5, that such lattice data exist.

## Sources

- Main-line paper (paper-adriazola-route) §1.2 (outline of the argument), §1.1 (Results 1–5), §2.3 Theorem 2.4 and §2.4 Corollary 2.5 (the criterion), §4.1 Proposition 4.1 (seven inequalities and error shapes), §5.1 Proposition 5.1, §6 (R1–R6), §7 Theorem 7.2, §8, §9, §11.
- Zeta-case guide (paper-rubinstein-zeta) Part I (the whole idea in the case of \(\zeta\): divisibility and size, chain length and the exponent \(\tfrac12\)).
- Code-map guide (paper-jaswal-zenodo) §3–§5 (files and declaration names, step by step).
- Archive: `src/Main.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (top-level dependency chain, read by us).
- This site's guides: the single deep statement; the endgame.
- The explicit formula and the shape of the contribution of a zero: Davenport 2000.
