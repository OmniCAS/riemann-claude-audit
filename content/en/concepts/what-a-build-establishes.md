## Content

Four kinds of machine check can be run on a Lean formalisation. Below, each is described with what it establishes and what it does not, assuming the Lean kernel is sound; then come the questions that no machine check answers.

### Build and axioms

A successful build (`lake build`) shows that every declaration was accepted by the kernel when it was added to the environment ([[lean-kernel]]). If `#print axioms` for the final theorems then lists only `propext`, `Classical.choice`, `Quot.sound`, the proofs use no `sorry`, no axiom declared by the authors and no computation borrowed from compiled code ([[print-axioms]], [[standard-axioms]]). Together: the final theorems have proofs in Lean's type theory with the three standard axioms, and no extra hypothesis.

What it does not establish is that this build itself can be trusted. The build runs all the code of the formalisation, tactics and metaprograms included; an untrusted development could in principle rewrite its own environment during the build, or have the kernel skip a declaration. Nor does the build check that the Mathlib it imports is the officially released one.

### Kernel replay

`leanchecker` hands the built environment to Lean's kernel again and checks it constant by constant, independently of the elaborator and of the build; with `--fresh` it replays the core library and Mathlib as well. This rules out declarations that bypassed the kernel during the build, but the implementation trusted is still the same kernel.

### Export and independent checkers

`lean4export` writes the environment to a text file; independently written checkers (nanoda, lean4lean, con-leche, con-ron and others) start from that file and check every declaration from scratch. What must be trusted then moves from this one build to the export file and the checker itself. The checkers were written by different people in different languages; con-leche has a consistency proof relative to set theory, but its compiler and runtime must still be trusted. The export file is a certificate: anyone can check it again.

### Statement comparison

The first three checks show that some theorems are proved, not which sentences. Statement comparison answers the latter: the statements to be proved are written, with `sorry` as proofs, in a challenge file that imports only Mathlib (and a statement file that imports only Mathlib); the comparison tool builds and exports the solution in a sandbox, confirms that the theorems of the same names in the solution have exactly the types of the challenge, that the axioms are on the permitted list, and replays the proofs through the kernel. The `--paranoid` mode also runs several independent kernels. The challenge file is then the only Lean file a reader has to read.

What it does not establish is that the challenge file says the intended mathematics. Only a person reading the definitions can do that ([[statement-faithfulness]]).

### Beyond all machine checks

1. That intermediate statements deserve their names. An intermediate statement named after a classical result may be a special case, a weakened form, even a trivial proposition; the kernel checks only the final statements, not what intermediate names mean.
2. A proof a person can check. Machine checks produce no readable argument; "accepted by the machine" and "understood by someone" are different things ([[no-human-proof]]).
3. Which parts are needed. The checks treat unused declarations like any others; the declarations the five theorems actually depend on are only a part of all declarations.
4. Which mathematics is new. Whether an intermediate statement is a classical result, a weak form of one or a new result, the checks do not say; that requires a comparison with the literature, statement by statement ([[library-conventions]]).
5. The strength of the axioms needed. Lean's type theory has a hierarchy of universes and is stronger than ZFC; whether a proof really uses that strength, the checks do not answer ([[standard-axioms]]).

The kernel is a type checker: given a type (the statement) and a term (the proof), it answers whether the term has that type. It does not read names, and it does not care how long the term is, whether it repeats itself or whether a person can follow it. So all the machine checks together are a few certificates about a few propositions.

## Example

The following two lines are accepted by Lean, and `hasseWeil` depends on no axiom:

```lean
def HasseWeilBound : Prop := True
theorem hasseWeil : HasseWeilBound := trivial
```

The name suggests the Hasse–Weil bound; the content is a trivial proposition. In a large formalisation such a definition could stand in the place of a "result from the literature", and all four checks would still pass.

The code explained in this book has real cases of the same kind, in the other direction: weaker than the name says, not empty. The reading guide of `grh/` says that the library often proves only a weak form that suffices, with its own definitions; for example, the Galois representations attached to eigenforms match the Hecke polynomials only for most Frobenius elements and up to each \(\epsilon'>0\), local polynomials only annihilate and need not be characteristic, and no Weil–Deligne representation is built. None of this affects the final theorems in the kernel's sense; it only shows that intermediate statements cannot be read as classical theorems by their names.

Next, size. The README of the rewriting says that several hundred of the more than twenty thousand declarations are not used by the five theorems; Appendix E of the main text reports that the dependency cone of the five theorems has 49,822 declarations, 9,621 of them in the folders of the argument. Which declarations lie in the cone is an analysis done after the build; the build itself does not tell.

## Role in this problem

This page fixes how the book uses the results of machine checks: other people's checks are cited in one place, [[community-checks]], and the status of every other page says only how far the book takes the mathematics ([status labels](#/statuses)). Whether an intermediate statement has been checked by a machine and whether it has a written proof are separate questions; the pages of this book answer the second.

## Sources

- The tools of build, replay, export and comparison: comparator; repo-con-leche; blog-demoura-verified-kernels (`lake check` and the several independent kernels of `--paranoid`); blog-hales-lean-reliability (kernel checks and the human review of statements).
- The four questions: blog-xena-checked-in-lean.
- Weak forms in the library: `grh/GUIDE.md` §1, last paragraph (commit `72fead10`; `GaloisRep.Attached`, in `Lib/GaloisRep/Main/AttachedRepresentations.lean`). The guide writes that small parameter as \(\eta\); here it is \(\epsilon'\), so as not to clash with the book's small parameter \(\eta\) of the data.
- Size: repo-grh-lean, `grh/README.md` (last sentence of the section "Checks"); Liu, *The Rhythm of Primes*, Appendix E.5 (page 491).
- Universes and the strength of the axioms: zm-carneiro-universes, zm-chow-zfc.
