## Content

Lean 4 is an open-source theorem prover and a functional programming language. On its way from source to accepted theorem, a `.lean` file passes through the following components.

1. **The parser.** It reads text into syntax trees; the syntax is extensible, and `notation`, macros and custom commands live at this level.
2. **The elaborator.** It turns what the user writes into fully explicit terms: it fills in implicit arguments, resolves type-class instances (where addition on `ℂ` comes from, say), inserts casts (`(n : ℂ)`) and performs unification.
3. **The tactic framework.** The tactics after `by` are programs written in Lean, run during elaboration, that produce proof terms; users can write their own tactics and commands.
4. **The kernel.** A small checker that verifies, one by one, that the declarations produced by elaboration are well typed; only declarations it accepts enter the environment ([[lean-kernel]]).
5. **The compiler and interpreter.** They run programs, including the tactics themselves. Proofs do not depend on them, unless a tactic such as `native_decide` evaluates by compiled code; such a proof carries an extra axiom ([[standard-axioms]]).
6. **Lake and `.olean`.** The build tool Lake fetches dependencies at fixed versions as the build file says and compiles module by module; each module is compiled to an `.olean` file, which later modules read through `import`.

The file `lean-toolchain` at the root of a project names the compiler version, and the tool elan installs the matching toolchain. `.olean` files do not carry over between versions, and each commit of Mathlib matches one toolchain only.

The trusted part is only the kernel and the axioms. The parser, the elaborator, the tactics and the automation only "produce a term"; if they err, the term is rejected by the kernel, not a wrong proof accepted. So a formalisation largely produced by programs and hard for people to read can still be checked: what must be trusted is the kernel and three axioms, and what must be read by a person is the statements ([[statement-faithfulness]]). No error in the editor means only that elaboration succeeded; the strict statement is that the kernel accepted the declaration and the list of axioms contains only the standard ones.

## Example

The path of a one-line theorem: `theorem two_add_two : (2 : ℕ) + 2 = 4 := rfl`. The parser reads the numerals and `+`; the elaborator resolves the numerals as `OfNat` instances and `+` as `HAdd.hAdd`; `rfl` is the proof of reflexivity `a = a` and requires the two sides to be definitionally equal; the kernel computes that \(2+2\) and \(4\) are definitionally equal (numeric literals are accelerated by big-integer arithmetic) and accepts. This theorem depends on no axiom.

If the same proposition is proved `by native_decide`, the documentation of Lean 4.35.0 says that the decidability instance is evaluated by the compiler and the result admitted as an axiom, which shows up in the output of `#print axioms`; the trusted base then includes the whole compiler ([[print-axioms]]).

The build file of `grh/` defines four libraries: `Lib` (the background library), `New` (the argument), `Main` (root modules `Statements` and `Main`) and `Challenge` (the challenge file one directory up, not built by default).

## Role in this problem

The code explained here is pinned to the toolchain `leanprover/lean4:v4.35.0`, and Mathlib to one commit ([[toolchain-mathlib-pin]]). This version already ships the statement-comparison tool and the checks with several kernels, so build, export and comparison can use a single version ([[what-a-build-establishes]]). The options that `grh/lakefile.toml` sets for all files affect only elaboration and do not change the rules of the kernel ([[global-settings]]).

## Sources

- de Moura–Ullrich 2021 (L. de Moura, S. Ullrich, The Lean 4 Theorem Prover and Programming Language, CADE-28): the architecture of Lean 4.
- Avigad–de Moura–Kong–Ullrich (*Theorem Proving in Lean 4*); *The Lean Language Reference*.
- The core library of Lean 4.35.0: `Init/Tactics.lean` (the option `native` of `decide` and the doc comment of `native_decide`).
- Lean, at commit `72fead10`: `grh/lean-toolchain`, `grh/lakefile.toml`.
- Checks with several kernels: blog-demoura-verified-kernels; kernel bugs: blog-demoura-postmortem.
