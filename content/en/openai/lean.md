## Finding the classical Riemann hypothesis among five Lean statements

Suppose a theorem puts all zeros of a function in the open critical strip on the critical line. Two steps remain before it answers Riemann's question. Does the function agree with the familiar \(\zeta\) inside the strip? Do all the zeros of interest lie in that strip? In OpenAI's family 384, both steps have names you can look up.

Start with the [first challenge file](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L58-L111) and identify its three targets. `riemannHypothesis` uses Mathlib's `RiemannHypothesis` directly, excluding the negative even integers and the value convention at the pole \(s=1\). `generalized_riemann_hypothesis` covers primitive Dirichlet characters of every positive modulus, removing the trivial zeros according to parity and whether the character is trivial. `extended_riemann_hypothesis` quantifies over every number field and every qualifying continuation of its Dedekind zeta function.

The [second challenge](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean#L66-L108) takes us to other \(L\)-functions. For finite-order Hecke characters, `exists_heckeLFunction` constructs a meromorphic continuation holomorphic throughout the open strip, with all strip zeros on the critical line. `exists_artinLFunction` concerns finite-dimensional complex representations of the Galois group of a finite Galois extension. The zeros and poles in the strip must lie on the critical line. **Poles on that line remain possible**, so this does not settle Artin's holomorphy conjecture. Both theorems allow any finite set of Euler factors to be omitted in advance.

## Does a continuation exist? What if we choose another?

Substituting \(K=\mathbb Q\) into Mathlib's Dedekind series and then evaluating at \(s=1/2\) would misuse the definition. The series diverges there, and the library's default value for a failed sum has no analytic meaning. The [main theorem](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Main.lean#L14-L25) `dedekindZeta_criticalLine` first provides an entire function \(g\) satisfying

\[
g(1)\ne0,\qquad g(s)=(s-1)\zeta_K(s)\quad(\operatorname{Re}s>1).
\]

It also locates the strip zeros of \(g\) on the critical line. Thus \(g(s)/(s-1)\) supplies the required continuation with the same zeros as \(g\) in the strip. In the [statement for arbitrary continuations](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/FormalConjectures.lean#L221-L262), `IsDedekindZeta` only requires \(Z\) to be holomorphic on \(\mathbb C\setminus\{1\}\) and to agree with the series in the right half-plane of convergence. The construction supplies such a \(Z\), ruling out vacuous truth. The punctured plane is connected, so the identity theorem gives the same answer for any such \(Z\).

## Specializing to the rationals still leaves the boundary

In \(\mathbb Z\), the only nonzero ideal of norm \(6\) is \((6)\), since its quotient ring has six elements. The argument works for every positive integer \(n\). Hence [the series agree term by term on the right](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Rational.lean#L23-L60). Together with uniqueness of continuation, `dedekindZeta_rat` allows us to switch to Mathlib's `riemannZeta` at every \(s\ne1\).

Read [`nontrivial_zero_in_strip` and `CriticalLine.riemannHypothesis`](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ExtendedRiemannHypothesis/Rational.lean#L62-L91) next. On the right the proof uses nonvanishing for \(\operatorname{Re}s\ge1\), crucially including equality. On the left it handles \(\zeta(0)=-1/2\) separately, removes the negative even integers, then applies the functional equation of the completed zeta function to carry a hypothetical zero to \(1-s\) on the excluded right side. All zeros of interest now lie in the open strip, so the main theorem applies. The classical RH statement can thus be checked without having to establish holomorphy in the Artin case.

## What did the two independent checks count?

[Andrew Sutherland's verification](https://math.mit.edu/~drew/erh/) pins commit `0a7d702ba75d`, Lean 4.34.1 and Mathlib `d13f23b7`. The solutions and their dependencies within the repository cover 1,081 modules. The 2,008 modules replayed also include 927 from the concurrent abc check. [Michael Rubinstein's audit](https://mrubinst.github.io/openai-erh-lean-check/) counts the two challenge files as well, giving 1,083. A `sorry` in a challenge reserves a place for a solution. The comparator checks that the solutions meet those targets. The [axiom log for all five theorems](https://math.mit.edu/~drew/erh/logs/axioms.log) lists only `propext`, `Classical.choice` and `Quot.sound`. Sutherland also reports a compatibility issue when a newer lean4lean read older exports. Per-module replay with a matching version passed.

On 16 December 2026 we compared that commit with [the later revision](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean) using [Rubinstein's file list](https://github.com/mrubinst/openai-erh-lean-check/blob/d6688059aef3c856f3b6b372d318e895600049f2/erh.modules). Git objects matched for all 1,083 source paths on the list and for `docs/384.md`, `lean-toolchain`, `lakefile.lean` and `lake-manifest.json` under `lean/`. This comparison covers the listed files only. Kernel replay results come from the two external audits. We have not rerun those replays. Matching each step of the paper with the code still calls for a close reading.

### Inspecting the target and its axioms locally

In the `lean/` directory of the pinned checkout, save the Lean snippet below as `Check384.lean`. The two commands then build the solution module and show the target type and axiom dependencies. For challenge comparison and independent replay, see [Rubinstein's scripts](https://github.com/mrubinst/openai-erh-lean-check/tree/d6688059aef3c856f3b6b372d318e895600049f2/scripts).

```lean
import OAI.NumberTheory.ExtendedRiemannHypothesis.FormalConjectures
open OAI.NumberTheory.ExtendedRiemannHypothesis
#check dedekindZeta_criticalLine
#print axioms riemannHypothesis
#print axioms OAI.NumberTheory.ERH.extended_riemann_hypothesis
#print axioms OAI.NumberTheory.GRH.generalized_riemann_hypothesis
#print axioms exists_heckeLFunction
#print axioms exists_artinLFunction
```

```sh
lake build OAI.NumberTheory.ExtendedRiemannHypothesis.FormalConjectures
lake env lean Check384.lean
```
