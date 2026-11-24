## Content

The Lean that people write is surface syntax: omitted arguments, overloaded notation, numerals, coercions, tactic scripts. The kernel accepts only fully explicit terms ([[lean-kernel]]). The translation between the two is done by the **elaborator**: it resolves names; creates metavariables for implicit arguments and solves them by unification; searches for instances of type classes; inserts coercions; and writes numerals as applications of `OfNat.ofNat`. The product of elaboration is a term without metavariables, which is handed to the kernel together with its declared type.

**Tactics** are part of the elaborator: they are programs that build a term step by step. A goal is a metavariable of a given type, and a tactic either splits it into smaller goals or fills it with a term. For instance, `exact e` first elaborates `e` against the type of the goal, confirms that the two are definitionally equal, and then assigns `e` to the goal; `simp` and `rw` produce proof terms made of rewriting by equations. When the script has run, the result is still a term.

Neither the elaborator nor the tactics are trusted. When they go wrong, only two things can happen: an error is reported and the declaration is not added to the environment, or a term is produced and the kernel checks it. The kernel checks the term itself, regardless of who produced it and how, so an error of the elaborator cannot let a false proof through. What the elaborator can affect is something else: what the statement elaborates to. The same text can become different propositions depending on the choice of instances or coercions; this is confirmed by reading the fully elaborated statement ([[statement-resolution-check]]).

Some tactics do not compare types before assigning. Then the elaborator no longer catches mistakes, and a term of the wrong type is only discovered by the kernel. This is sound, because the kernel checks every declaration; the error is just found later, with a harder message.

## Example

Take the theorem "if \(a=b\) then \(b=a\)". The ordinary proof is `by exact h.symm`: the elaborator elaborates `h.symm` to `Eq.symm h`, whose type \(b=a\) matches the goal, and the assignment succeeds; the value of the declaration is `fun a b h => Eq.symm h`, and the kernel checks that its type is indeed \(\forall a\,b,\ a=b\to b=a\), and accepts it.

If a tactic that does not compare types assigns `h` itself to the goal, the elaborator reports nothing; but `h` has type \(a=b\), which is not definitionally equal to the goal \(b=a\), so the kernel reports a type mismatch when the declaration is added, and the declaration is rejected. This is what "skipping the elaborator's type comparison, with the kernel as the backstop" means.

The archive has such tactics: one that assigns the elaborated term to the goal directly, used through a few small macros in 67 files; one that rebuilds a term field by field; and 32 occurrences of `run_tac`: 30 move all hypotheses back into the goal before an `exact`, and the other 2 are short program blocks, one of which assigns a hypothesis to the goal directly {{status:code-review}}. For these proofs the kernel is the only check; per-module replay of all modules and independent checks of the complete export have been reported to pass ([[independent-checker-results]]).

## Role in this problem

This division of labour sets the focus of the review. Generated code can be messy, can use shortcuts that skip the comparison of types, can contain tens of thousands of lines of unfolded terms: as long as the final term passes the kernel, the proof stands. So for an AI-generated development the review need not trust the program that generated it, and must confirm three things: that the kernel is sound, that the axioms are only the three standard ones, and that the statements elaborate to the intended propositions ([[print-axioms]], [[statement-faithfulness]]). The metaprograms of the archive and their effect on the kernel are on [[metaprogramming-lean]].

## Sources

- *The Lean Language Reference*: elaboration, metavariables and unification, type classes, the tactic framework.
- de Moura–Ullrich 2021 (The Lean 4 Theorem Prover and Programming Language).
- The tactics of the archive: repo-community-notes, section "Static scan" (67 files, one direct assignment); the number of `run_tac` occurrences by the book's count in the archive (32); repo-community-issue2 (assignments without unification); the book's review report (2026-11-22, unpublished), §2.
- Discussion: zm-mellit-trust-chain (trusting the elaborator).
