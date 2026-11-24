## Definition

Let \(E\) be a number field, \(\ell\) a prime and \(i\ge1\). \(\text{Ш}^1(E,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) is the Tate–Shafarevich group of the Tate twist \(\mathbb Q_\ell/\mathbb Z_\ell(-i)\) ([[sha-of-tate-twist]]; the Galois group acts through \(\chi_{\mathrm{cyc}}^{-i}\)); when it is finite, \(\operatorname{len}\) denotes its length as a \(\mathbb Z_\ell\)-module, that is, the \(\ell\)-adic valuation of its order.

Definition (\(\text{Ш}\) budget). Let \(t\ge1\) and \(B>0\). \(E\) satisfies the **\(\text{Ш}\) budget** with parameters \((t,B)\) if \(\text{Ш}^1(E,\mathbb Q_\ell/\mathbb Z_\ell(-i))\) is finite for every prime \(\ell\) and \(0<i<t\), and
\[
\sum_\ell\log\ell\sum_{1\le i<t}\operatorname{len}\text{Ш}^1\bigl(E,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\le B ,
\]
the sum running over all primes \(\ell\) (equivalently, the sum over every finite set of primes is at most \(B\)).

At a scale \(x\), the host requirement \(R_\psi\) ([[supply-theorem]]) asks this of the host field \(E\) with \(t\) the rank parameter and \(B=\sqrt b=\exp(x^\varepsilon/2)\); the relation between ranks and scale gives \(t\le x^{400}\), and \(E\) has degree \(4n\le8x^{2+8\varepsilon}\).

## Statement

Proposition (how the budget is absorbed). Suppose the host field satisfies the \(\text{Ш}\) budget with parameters \((t,\sqrt b)\), and put \(B_0=2nmb\,x^{\varepsilon}\). For every lift \(j\) (\(1\le j\le m\)) the loss condition (LN) bounds the loss of integrality \(\eta_j\) at the twisted places by
\[
\eta_j\le D_0\Bigl(C\bigl(x^{\varepsilon}B_0+\log^2x\cdot N_c\bigr)+\sum_\ell\log\ell\sum_{1\le i<t}\operatorname{len}\text{Ш}^1\bigl(E,\mathbb Q_\ell/\mathbb Z_\ell(-i)\bigr)\Bigr),
\]
where \(D_0\) is a positive integer of the data and \(C\) a constant: the \(\text{Ш}\) term occurs once per lift, multiplied by the same \(D_0\) as the other terms. When \(\log^2x\le x^\varepsilon\), the budget gives the defect bound (DB): \(\eta_j\le D_0(|C|+1)\,x^{\varepsilon}(B_0+N_c)\). In each lift the \(\text{Ш}\) term is at most \(D_0\sqrt b\), while the allowance is at least \(D_0x^{\varepsilon}B_0=D_0\cdot2nmb\,x^{2\varepsilon}\), a margin of a factor \(2nm\,x^{2\varepsilon}\sqrt b\).

Corollary (the proportion inside the error bracket). \(B_0/a=2nm\,x^{\varepsilon-1}\), about \(x^{3/2+9\varepsilon}\); but in the error bracket \(mB_0\) is compared with the total weight \(N_Tmb\) of the samples:
\[
\frac{mB_0}{N_Tmb}=\frac{2nm\,x^{\varepsilon}}{N_T}\le4m\,x^{9\varepsilon/8}\le4x^{1/2+13\varepsilon/8},
\]
which is [[three-error-shapes|the third error shape]] and is compatible with the exponent \(\tfrac12\).

## Proof

Proposition. By the budget, the \(\text{Ш}\) term is at most \(\sqrt b\). \(b=e^{x^\varepsilon}\ge1\) gives \(\sqrt b\le b\), and \(n,m\ge1\) give \(b\le B_0\le x^\varepsilon(B_0+N_c)\); \(\log^2x\le x^\varepsilon\) gives \(C(x^\varepsilon B_0+\log^2x\,N_c)\le|C|\,x^\varepsilon(B_0+N_c)\). Adding gives (DB); the full proof is on [[loss-at-twisted-places]]. Summed over the \(m\) lifts, the \(\text{Ш}\) terms total at most \(mD_0\sqrt b\); the bound (DB) has the shape of the term \(c_Dm(B_0+N_c)x^{e_D\varepsilon}\) of the error of (A4), and how \(D_0\) is absorbed into the constant and the exponent \(e_D\) is not traced here.

Corollary. By the choice of the scale, \(N_T\ge\tfrac12\delta_1n=\tfrac12x^{-\varepsilon/8}n\), so \(2nm\,x^\varepsilon/N_T\le4m\,x^{9\varepsilon/8}\); then use \(m\le2\sqrt{x\delta_1}\le x^{1/2+\varepsilon/2}\) for large \(x\). The size of \(B_0/a\) follows from \(a=xb\), \(n\approx x^{2+8\varepsilon}\) and \(m\approx x^{1/2}\).

## Examples

Take \(\varepsilon=\tfrac1{100}\) and \(x=10^{24}\). Then \(x^\varepsilon=10^{0.24}=1.738\), \(b=e^{1.738}=5.69\) and the budget is \(\sqrt b=2.38\), while \(t\le x^{400}=10^{9600}\) and \(E\) has degree about \(4x^{2.08}\approx10^{50.5}\). At this scale the budget is in fact tight: a total length \(3\) at \(\ell=3\) already gives \(3\log3=3.30>2.38\). The budget becomes generous only for very large \(x\): at \(x=10^{1000}\), \(x^\varepsilon=10^{10}\) and \(\sqrt b=\exp(5\times10^9)\), far larger than any fixed power of \(x\). So what (V) asks is that the sum of lengths grow more slowly than \(\exp(x^\varepsilon/2)\); for a family whose degrees and numbers of twists are powers of \(x\), any bound polynomial in \(x\) satisfies it.

On the other side, in the example of [[three-error-shapes]] with \(\varepsilon=\tfrac1{100}\): the third shape is \(m\,x^{9\varepsilon/8}\le2x^{0.51063}\), while \(B_0/a\) is of order \(x^{1.59}\); this proportion does not appear in the final exponent, because \(B_0\) enters the bracket only after division by \(N_Tmb\).

## Role in this problem

In the accounting, the \(\text{Ш}\) budget is the quantitative information that (V) delivers: it bounds the loss of integrality at the twisted places and enters the error of (A4) ([[seven-inequalities]], [[bookkeeping-lemma]]). It is supplied by (V) and brought to every scale by the supply of hosts ([[sha-window-bound-v]], [[supply-theorem]]); (V) is a claim of the route and a hypothesis in this part.

The budget is generous on both sides. On one side, the allowance \(x^{\varepsilon}(B_0+N_c)\) in the error \(e_4\) is much larger than \(\sqrt b\), so the exponent would not change even if the \(\text{Ш}\) terms were as large as \(b\). On the other side, \(\exp(x^\varepsilon/2)\) is larger than every power of \(x\), so (V) asks only for a subexponential bound on the sum of lengths. Its relation to Vandiver's conjecture (\(p\) does not divide the class number of \(\mathbb Q(\zeta_p)^+\)) cuts both ways: the bound asked for is far weaker than Vandiver's conjecture, but the uniformity asked for is far stronger, since the bound must hold at once for a family of fields of degree about \(4x^{2+8\varepsilon}\), for all Tate twists \(1\le i<x^{401}\) and for all primes \(\ell\) ([[vandiver-weakening-idea]]). The cost of this generosity is paid entirely by the factor \(b\) in \(B_0\), and this factor cancels against the weight of the samples in the error bracket (corollary). Whether the slope inequalities themselves hold for actual lattices with such a \(B_0\) is a question for the geometric core, not for this page {{status:unverified}}.

## Sources

- paper-adriazola-route §6 (R4: the bound \(\sqrt b\) for the lengths of \(\text{Ш}\)), §9.3 item 8.
- paper-jaswal-zenodo §3.8 (the weighted lengths of \(\text{Ш}\) over \(1\le e<t\) bounded by \(\sqrt b\), \(t\le x^{400}\)), §5.1.
- paper-rubinstein-zeta §III.9.
- alpoge-lean-archive: `Development/AutomorphicArithmetic/CharacterBoxes/ExistsPageN.lean` (`VVle`, `VAt`); `Development/AutomorphicArithmetic/CharacterBoxes/Supply.lean` (`VVle H.E t (Real.sqrt s.b)` in `GChi`); `Formalism/GaloisCohomology/Statement.lean` (`shaLen`, `LData`); `Development/AutomorphicArithmetic/ShortNorms/supplyOfAdmOf.lean` (the use of \(t\le x^{400}\)); `Formalism/SharpRestriction/GlobalTheoremInputs.lean` (`LinkN_at`, that is (LN); `vvTerm`; `DIVinN_at`, that is (DB)); `Development/AutomorphicArithmetic/CharacterBoxes/DivinNOfHypV.lean` (`HypV`, `divinN_at`, `divinN_of_hypV`).
