## Content

The command `#print axioms c` starts from the constant \(c\), descends recursively through the constants occurring in its type and value, and lists every axiom it passes. If a proof uses only Lean's three standard axioms `propext`, `Classical.choice`, `Quot.sound` ([[standard-axioms]]), the output contains only these three or some of them; if it uses anything else, that appears in the output. This is the standard check of whether a proof is complete and carries no extra assumptions.

What it can see: `sorry` and `admit`, which elaborate to the axiom `sorryAx`; axioms declared by the user with `axiom`; `native_decide`, which through the axiom `Lean.ofReduceBool` takes the result of a compiled evaluation as a proof. What it cannot see must also be clear:

1. The meaning of the statement: A wrong statement can still depend only on the three standard axioms; the output does not show that the statement is the intended mathematics ([[statement-faithfulness]]).
2. Declarations that did not pass the kernel: `#print axioms` reads the environment as built. If a declaration was added with the kernel's check turned off (for instance with the option `debug.skipKernelTC`, or through a metaprogram that writes into the environment directly), the environment still records its type and value, and the output gives no hint. Such constructs are found by a static scan, or ruled out by independent checkers checking the export from scratch ([[metaprogramming-lean]], [[independent-checkers]]).
3. Attributes that only replace compiled code: `@[implemented_by]`, `@[extern]` and `@[csimp]` change the code that runs after compilation; the kernel still sees the original definition. They matter only for proofs by compiled evaluation, and that route goes through `Lean.ofReduceBool`, which appears in the output.
4. Opaque and unsafe declarations: declarations marked `unsafe` cannot be referred to by safe definitions and theorems, so they do not enter proofs. `partial def` and `opaque` give constants the kernel cannot unfold; they may occur in the statements and proofs of theorems, but they are not axioms, so they do not appear in the output. Since the kernel cannot unfold them, a proof cannot use their recursive equations or their compiled implementation to derive anything.

The review therefore has three steps: run `#print axioms` on the final theorems to see the axioms; scan the whole source statically to rule out the constructs of item 2; and replay with independent checkers to rule out whatever the scan misses. The results of the scan for this archive are in the [risky-construct scan](#/risk-scan): `sorry`, `axiom`, `native_decide`, `debug.` options and the rest occur \(0\) times.

## Example

In a file that imports only Mathlib:

```lean
theorem t₁ : 2 + 2 = 4 := rfl
theorem t₂ (p : Prop) : p ∨ ¬p := Classical.em p
theorem t₃ : False := sorry
#print axioms t₁   -- depends on no axioms
#print axioms t₂   -- propext, Classical.choice, Quot.sound
#print axioms t₃   -- sorryAx
```

The law of the excluded middle follows from the axiom of choice (Diaconescu's argument), using propositional extensionality and function extensionality, which comes from quotient types; so all three appear.

For this archive, third parties report that the output for each of the five final theorems is `[propext, Classical.choice, Quot.sound]`, and that the 15 axioms of the whole environment all come from Lean's core library {{status:third-party}}; that an axiom is in the environment does not mean that some theorem uses it; for instance `sorryAx`, defined in the core library, is present in every environment. For the four endgame theorems that the book checked with the comparator, the axioms are likewise only these three {{status:certified}}.

## Role in this problem

The third of the four methodological questions is whether the code proves the stated theorem, and its part "was anything extra assumed" is answered by this command: the final theorems have no hypotheses, and the axioms used are only the three standard ones. Together with statement comparison and the kernel checks, it makes up the machine-level verification of the final theorems ([[independent-checker-results]], [[endgame-reduction]]). It does not answer whether the mathematics of the deep statements has been understood; that is the business of the route pages.

## Sources

- *The Lean Language Reference*: axioms, `#print axioms`, `sorry`, `native_decide` and `Lean.ofReduceBool`, `implemented_by`, `unsafe` and `partial`, `opaque`.
- The third-party output: verify-mit-sutherland (`#print axioms` for the five theorems; the 15 axioms of the environment, all in the core library), status at 2026-11-22 04:35 UTC.
- The book's endgame check: this repository's `lean/comparator/endgame-axioms.txt`.
- The scan for risky constructs: the book's regular-expression scan of 2026-11-22; repo-community-notes, section "Static scan"; repo-community-issue2.
- The derivation of the excluded middle: Diaconescu 1975.
