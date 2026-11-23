## Content

**lean4export** is a small program maintained by the official Lean organisation. It reads a compiled Lean environment (a module and the `.olean` files of its transitive imports, see [[olean-environment-imports]]) and writes its declarations into a text file that other programs can check independently. It is invoked as

```text
lake env lean4export <module> -- <declaration names…>
```

Without declaration names it exports the whole environment; with names it exports these declarations and every declaration they depend on, transitively, through their types and proof terms.

**Format.** The output is NDJSON: one JSON object per line. The first line is metadata (version of the exporter, version and commit of Lean, version of the format; the format description at tag v4.33.0, the one this site uses, is version 3.1.0). Then come three kinds of “primitives” and the declarations:

- **names** (key `in`): hierarchical names such as `Nat`, `Nat.succ`, each made of the number of its prefix and one string;
- **universe levels** (key `il`): zero, successor, `max`, `imax`, parameters;
- **expressions** (key `ie`): variables (de Bruijn indices), `Sort`, constants, applications, \(\lambda\), \(\forall\), `let`, projections, literals;
- **declarations**: axioms, definitions (with value and unfolding hint), theorems (with type and proof term), opaque constants, quotients, inductive types with their constructors and recursors.

Every primitive has an integer number, and later objects refer to earlier ones only by number, so a shared subterm is written once. The export contains only what the kernel needs: no source, no comments, no notation, no tactics; metadata nodes (`mdata`) are dropped by default and `unsafe` declarations are not exported.

**Use.** The export file does not depend on Lean's implementation: anyone can write a type checker for this format that replays every declaration from scratch, checking that definitions are well formed and that proof terms have their claimed types. nanoda, con-leche, con-ron and the other [[independent-checkers|independent checkers]] read such files; [[comparator-tool|the comparator]] also exports the challenge and the solution with lean4export and then compares the exported statements.

## Intuition

The elaborator turns source into kernel terms; this step is complex and can be influenced by metaprogramming. Once the kernel terms are written into an export file, they are a **certificate** independent of the implementation. Whoever checks the certificate need not trust the build that produced it, only their own checker. The exporter itself need not be trusted for the correctness of the proof: if it omits a dependency, the checker rejects the file for an unknown constant; if it writes something else, then that something else is what gets checked, and the statement comparison is done on the exported terms. What must be trusted is that the statement being checked is the statement we have read, and this is ensured by exporting the challenge file in a trusted environment.

## Examples

**A small export.** The example shipped with the lean4export repository exports the theorem `Nat.add_succ` with its dependencies, 572 lines. The first lines are:

```text
{"in":1,"str":{"pre":0,"str":"Nat"}}
{"il":1,"succ":0}
{"ie":0,"sort":1}
{"in":2,"str":{"pre":1,"str":"zero"}}
{"in":3,"str":{"pre":1,"str":"succ"}}
{"const":{"name":1,"us":[]},"ie":1}
{"in":4,"str":{"pre":0,"str":"n"}}
{"forallE":{"binderInfo":"default","body":1,"name":4,"type":1},"ie":2}
```

Read line by line: name 1 is `Nat` (prefix 0 is the empty name); level 1 is the successor of level 0, that is 1; expression 0 is `Sort 1`, that is `Type`; names 2 and 3 are `Nat.zero` and `Nat.succ`; expression 1 is the constant `Nat`; name 4 is the bound variable name `n`; expression 2 is the \(\forall\)-type `(n : Nat) → Nat`, the type of `Nat.succ`. The last line is the theorem record `{"thm":[…]}`, whose type and proof term are references to expression numbers above.

**The scale of this development.** The full export of the whole development has 61,570,595,788 bytes (about \(6.2\times10^{10}\)); the export of a sandboxed rebuild is byte-for-byte identical to the published export, and so is the export of another independent build {{status:third-party}}. Someone also bypassed lean4export, read the `.olean` files of another build directly and checked again, with the same acceptance {{status:third-party}}.

## Role in this problem

- **This site's check.** Our comparator run uses lean4export tag v4.33.0 (built with Lean v4.33.1) to export the four endgame theorems of `Challenge.Endgame` and `Solution.Endgame` with their dependencies, then compares and replays; the result is acceptance {{status:certified}} ([[our-comparator-endgame]]).
- **Third-party checks.** Among the independent checkers' results on the whole development ([[independent-checker-results]]), those that use the full export check that export; the agreement of the exports shows that these checkers checked the same object {{status:third-party}}. The check that reads the `.olean` files directly does not go through lean4export, so this does not apply to it.
- **What it does not check.** Byte-identical exports show that the build is reproducible, not that the proof is correct; correctness comes from the checkers that read the export, and the faithfulness of the statements from a human reading ([[statement-faithfulness]]).

## Common pitfalls

- **Taking the export for the source.** The export has no source and no notation, only fully elaborated terms; the same source statement elaborated differently gives a different export.
- **Thinking that a larger export makes the proof more suspicious.** The size reflects the number of declarations and the size of the unfolded terms; many terms of this development are written out fully unfolded, so the export is large, which has nothing to do with correctness.
- **Thinking that the exporter must be trusted.** Not for the correctness of the proof; what is needed is that the statement comparison is done on exported terms and that the challenge side is exported in a trusted environment.

## Sources

- lean4export: <https://github.com/leanprover/lean4export>, tag v4.33.0, commit `15f6055e`; `README.md` (usage, `--export-unsafe`, `--export-mdata`), `format_ndjson.md` (format 3.1.0), `examples/Nat.add_succ.ndjson` (the example of this page).
- The MIT verification record (verify-mit-sutherland): full export of 61,570,595,788 bytes; sandboxed and published exports byte-for-byte identical.
- Lean Zulip main thread (zulip-main): an independent build's export identical to MIT's; the discussion that the exporter need not be trusted for the proof; zm-tezewski-no-exporter: a check that bypasses lean4export and reads the `.olean` files directly.
- This repository: `lean/comparator/endgame.json`, `lean/scripts/comparator/setup.sh`, `lean/README.md`.
