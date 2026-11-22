## Content

Lean 4 is an open-source theorem prover and also a functional programming language. On its way from source to accepted theorem, a `.lean` file passes through the following components:

1. **Parser.** Reads the text into syntax trees; the syntax is extensible, and `notation`, macros and custom commands live at this level.
2. **Elaborator.** Turns the user's shorthand into fully explicit terms: fills in implicit arguments, resolves type-class instances (for example, where addition on `ℂ` comes from), inserts coercions (`(n : ℂ)`), performs unification ([[elaborator-and-tactics]]).
3. **Tactic framework.** The tactics after `by` are programs written in Lean that run during elaboration and produce proof terms; users can write their own tactics and commands ([[metaprogramming-lean]]).
4. **Kernel.** A small checker that checks, one by one, that the declarations produced by elaboration are well typed; only declarations it accepts enter the environment ([[lean-kernel]]).
5. **Compiler and interpreter.** Used to run programs, including the tactics themselves. Proofs do not depend on them, unless a tactic such as `native_decide` evaluates with compiled code; such a proof carries extra axioms ([[standard-axioms]]).
6. **Lake and `.olean`.** The build tool Lake fetches pinned versions of the dependencies according to the `lakefile` and compiles module by module ([[lake-build-system]]); each module is compiled to an `.olean` file, which later modules read with `import` ([[olean-environment-imports]]).

**Versions.** The file `lean-toolchain` at the root of a project names the compiler version, and the tool elan installs the corresponding toolchain. `.olean` files do not carry over between versions, and each version of Mathlib belongs to exactly one toolchain.

## Intuition

The only trusted parts are the kernel and the axioms. Parser, elaborator, tactics, automation, and even programs that generate proof scripts only “produce a term”; if they go wrong, the term is rejected by the kernel, not a wrong proof accepted. This is why a development generated largely by programs, and hard for people to read, can still be checked: what must be trusted is the kernel plus three axioms, and what must be read by people is the statements ([[statement-faithfulness]]). The price is that a bug in the kernel itself is a hole in the trusted base ([[kernel-soundness-bugs]]).

## Examples

**The path of a one-line theorem.** `theorem two_add_two : (2 : ℕ) + 2 = 4 := rfl`: the parser reads the numerals and `+`; the elaborator resolves the numerals as `OfNat` instances and `+` as `HAdd.hAdd`; `rfl` is the proof of reflexivity `a = a` and requires the two sides to be definitionally equal; the kernel computes that \(2+2\) and \(4\) are definitionally equal (natural-number literals are accelerated with big-integer arithmetic) and accepts. Running `#print axioms two_add_two` on v4.33.1, this site gets `'two_add_two' does not depend on any axioms`.

**What the compiler looks like inside a proof.** Proving the same proposition with `by native_decide` (`theorem t1 : 2 + 2 = 4 := by native_decide`), this site gets on v4.33.1 `'t1' depends on axioms: [t1._native.native_decide.ax_1_1]`: the result of the compiled computation is recorded as a new axiom, visible at once in the list of axioms.

**This site's version files.** The file `lean/lean-toolchain` of this repository reads `leanprover/lean4:v4.33.1`; the `require` section of `lean/lakefile.toml` gives `name = "mathlib"`, the address of the official repository and a `rev`, the commit of tag v4.33.1, and `lean/lake-manifest.json` records the resolved commit and all transitive dependencies ([[mathlib]]).

## Role in this problem

- **The toolchain of the development.** The archive pins `leanprover/lean4:v4.33.1` and the Mathlib of the same version; this version contains the fixes for the kernel bugs found in summer 2026 ([[toolchain-mathlib-pin]], [[build-configuration]]) {{status:code-review}}.
- **The toolchain of this site's check.** This site's `lean/` uses the same toolchain and the same Mathlib commit; comparator and lean4export are taken at tag v4.33.0 (neither tool repository has a v4.33.1 tag) and built with v4.33.1 {{status:code-review}}. In this environment comparator accepted the four endgame theorems ([[our-comparator-endgame]], [our check](#/our-check)) {{status:certified}}.
- **The community port.** The community ported the development to Lean and Mathlib v4.36 and to the module system; the port is different code and needs its own verification ([[lean-module-system]]) {{status:third-party}}.
- **Other kernels.** Besides Lean's own kernel, third parties replayed the development with independently implemented checkers ([[independent-checkers]], [[independent-checker-results]]) {{status:third-party}}.

## Common pitfalls

- **“Lean checked it” versus “the kernel checked it”.** No red underline in the editor only means that elaboration succeeded; the precise statement is that the kernel accepted the declaration and that the list of axioms contains only the standard ones.
- **Lean 3 and Lean 4.** They are incompatible; Mathlib has been ported to Lean 4 as a whole, and everything in this book is Lean 4.
- **Versions do not matter.** Kernel fixes, tactic behaviour and Mathlib names differ between versions; a verification must say which version it used.

## Sources

- de Moura–Ullrich 2021 (L. de Moura, S. Ullrich, The Lean 4 Theorem Prover and Programming Language, CADE-28): the architecture of Lean 4.
- Avigad–de Moura–Kong–Ullrich (*Theorem Proving in Lean 4*); *The Lean Language Reference*.
- This repository: `lean/lean-toolchain`, `lean/lakefile.toml`, `lean/README.md` (versions of comparator and lean4export); this site's check files `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean`, `Core.lean` (2026-11-22; `lean --version` reports 4.33.1, commit `819816b2e0a3bf405af45ae5c7af2491d8f5bee6`).
- Archive: `lean-toolchain`, `lakefile.toml`, `lake-manifest.json`.
- Community repository: repo-community-pr66 (the v4.36 port).
- Kernel bugs: blog-demoura-postmortem; checks with several kernels: blog-demoura-verified-kernels.
