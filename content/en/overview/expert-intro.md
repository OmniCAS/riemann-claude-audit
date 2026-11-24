These ten pages are for readers who already know the background. They explain the design of the route taken by a Lean 4 development released in November 2026: the shape of the inequality to be proved, which construction supplies the multiplicity, where the exponent \(\tfrac12\) comes from, which inputs only control losses, and what the mechanism might give elsewhere. This page says what the route claims, how far it is checked, how to read the status marks, and how the pages are arranged.

## The claim and how far it is checked

The code states two theorems in Lean: \(\zeta(s)\neq0\) for \(\operatorname{Re}s>\tfrac12\), \(s\neq1\); and, for every Dirichlet character \(\chi\), \(L(s,\chi)\neq0\) for \(\operatorname{Re}s>\tfrac12\) whenever \(\chi\) is non-principal or \(s\neq1\). Third parties report that the archive compiles with only the three standard axioms and that independently implemented kernels accept its proofs.

This book has certified with a comparator only the endgame: the derivation of the five final theorems from the half-plane statement (ZF*) for all Dirichlet characters, using ten standard facts from Mathlib {{status:certified}}. The equivalence of (ZF*) with the statement (ZF) for primitive characters rests on the non-vanishing of the extra Euler factors of imprimitive characters; it is classical and lies outside that comparator check ([[zf-statement]], [[endgame-reduction]]).

The rest of the argument exists in two forms: about 175,000 Lean files, and several written reconstructions, namely the main-line paper, the zeta-case guide, the code-map guide, the long exposition, the attribution note and the architecture guide. Each reads part of the code and none reads all of it; all were written with AI assistance, and none has been reviewed. No human-reviewed proof exists ([[no-human-proof]]). Nothing on these pages says that the Riemann Hypothesis or the generalised Riemann Hypothesis has a proof: the route claims them, and the claim rests on Lean proofs accepted by machines whose mathematics has not yet been written out and checked in full by people.

## Who these pages are for

The reader is assumed to know the explicit formula, Landau's theorem, Stepanov's method, Arakelov degrees of Hermitian lattices, the theta correspondence and Galois cohomology. None of this is explained here. What is explained is the design: why each part of the argument has the shape it has, which part of a classical prototype it replaces, and where the weight of the proof lies.

[The text](#/book) gives the full account at a level graduate students can follow. These pages use its notation, and each ends with pointers to the chapters and concept pages that treat the same material in full. The nine short essays earlier under “Key ideas” introduce the same subject for a general reader.

## The status marks

A status mark on these pages is always the status of the page of the text that treats the same statement, so the reader sees the same label in both places. In detail:

- A classical result is marked {{status:classical}}.
- A statement proved in full in the book carries the status of its page in the text, usually {{status:classical}} or {{status:paper}}.
- A statement that is stated and used in the code, with an incomplete written reconstruction, also carries the status of its page in the text. For example, [[sha-window-bound-v]] is marked {{status:unverified}}; the integrality of the corrected kernels at inert primes, the seesaw identities along the chain, the covolume bound and the near-orthogonality are marked {{status:paper}}; [[window-inequality]] and [[zf-statement]] are marked {{status:unverified}}: their Lean proofs have been checked by others with independent kernels, but their written proofs are incomplete. A statement with no page in the text yet is marked {{status:unverified}}; a definition of the code, such as the lift formula of the chain, is marked {{status:definition}}.
- Explanations and heuristics carry no mark, and the text says so in words. Reports of what the various texts say carry no mark. Statements outside the dependency closure of the final theorems carry no mark either, for example the \(K\)-theory bound in [what the mechanism gives](#/expert-gives): no check of the final theorems covers them.

Each label means what it means on the rest of the site. {{status:third-party}} refers to machine checks reported by others, such as the build, kernel replay and independent checkers, which we have not reproduced; it says that the Lean kernel accepts the proof, not that anyone has understood its mathematics. {{status:paper}} means that a written reconstruction gives the argument for the step; these reconstructions, including the proofs written out in this book, have not been reviewed by a person. {{status:certified}} appears only on the endgame and refers to our own comparator run. In order of strength of evidence the site's statuses are certified, third-party machine check, code review, text reconstruction, not traced ([status labels](#/statuses)). A mark qualifies its own statement only; a conclusion is no more reliable than the weakest step it uses.

## Plan

1. [The inequality to prove](#/expert-criterion): the analytic target, and why a one-sided bound on sparse windows suffices.
2. [The template: Stepanov's method](#/expert-stepanov): the prototype over a finite field, with its parts named.
3. [Zeros against poles over a number field](#/expert-bost): Bost's slope inequality and divisibility against size, and why the comparison must be exact to the linear term.
4. [The new integer](#/expert-integer): Taylor coefficients of theta functions at CM points, whose divisibility at inert primes minus their size is exactly \(G-G_\chi\).
5. [Multiplicity from a chain of lifts](#/expert-chain): how a chain of theta lifts supplies the multiplicity that the integers lack.
6. [The accounting and the exponent one half](#/expert-accounting): seven lattice inequalities, and the balance of the errors at chain length \(\sqrt x\).
7. [The inputs that control the losses](#/expert-inputs): host fields, auxiliary primes, the window bound for Tate–Shafarevich groups and the archimedean inputs.
8. [What the mechanism gives](#/expert-gives): over finite fields, for other \(L\)-functions, a by-product in \(K\)-theory, a general principle and open questions.

Appendix A: [a check of the Hexagon preprint](#/expert-hexagon), a short proof of Deligne's bound in the finite-field form of the idea, checked step by step.

## Where this is in the book

- The whole argument in one chapter: [the idea of the proof](#/book/g-idea), starting from [[argument-architecture]].
- What is claimed, and the final statements: [the claim and the checks](#/book/g-claim), [the five final statements](#/book/s-statements).
- The endgame and its certification: [the endgame](#/book/s-endgame), [[zf-statement]], [[endgame-reduction]].
- How far the checks by others have got: [the state of verification](#/book/ap-status), and the guides [third-party checks](#/third-party), [the state of verification](#/verification-status) and [our comparator check](#/our-check).
- The reconstructions compared: [the texts compared](#/book/ap-comparison).

## Sources

- Announcement (alpoge-remark): the statements of the final theorems, and the description of the argument as a descendant of Stepanov's method.
- Archive (alpoge-lean-archive): the five final theorems; the number of files is on [the directory-level import graph](#/code-graph).
- Written reconstructions: main-line paper (paper-adriazola-route), zeta-case guide (paper-rubinstein-zeta), code-map guide (paper-jaswal-zenodo), long exposition (paper-kramer-unpacking), attribution note (paper-zhang-ihes), architecture guide (paper-naskrecki-guide); their scope is described in the [papers](#/papers).
- Scope and dates of the machine checks: [third-party checks](#/third-party), [the state of verification](#/verification-status); the certification of the endgame: [our comparator check](#/our-check).
- Status marks: each is taken from the status of the concept page of the text that treats the same statement; the definitions and the order of strength of the statuses are on [status labels](#/statuses).
