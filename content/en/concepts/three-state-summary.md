## Statement

**The three states.** Every claim this site makes about the development is labelled from exactly one of three separate kinds of evidence, which are never mixed:

1. **Certified by us** {{status:certified}}: we ran the comparator ourselves, Lean's kernel accepted the proof, the statements agree with a challenge file that imports only Mathlib, and the only axioms are `propext`, `Classical.choice`, `Quot.sound`.
2. **Third-party machine checks** {{status:third-party}}: builds, axiom checks, kernel replays, independent checkers and statement comparisons reported by others and not reproduced by us.
3. **Mathematics not yet verified**: whether an argument has been understood by someone and written as a checkable proof. This has two levels: where a natural-language reconstruction gives the argument in its text, the label is “text reconstruction” {{status:paper}}, naming the reconstruction; where no reconstruction has traced the step to the code, or the accounts disagree and the code has not decided, the label is “not traced” {{status:unverified}}.

Separately, our static reading of the source is labelled “code review” {{status:code-review}}: it confirms definitions, names and the structure of the code, without compiling or running anything and without checking proofs.

**The table (as of 2026-11-22).**

| Layer | Content | Status |
|---|---|---|
| Endgame | (S1)–(S4) derived from half-plane non-vanishing \((\mathrm{ZF}\ast)\); the comparator accepts with exit code 0, the four theorems use only the three standard axioms | {{status:certified}} |
| Faithfulness of the statements | the five final theorems use only Mathlib's definitions; no name is redefined or shadowed | {{status:code-review}} |
| Machine comparison of the statements | the `--compare` runs of con-leche and con-ron both confirm that the five theorems are justified by the solution | {{status:third-party}} |
| Build configuration and risky constructs | no `sorry`, `axiom`, `native_decide`, `unsafe` anywhere; the metaprogramming does not bypass the kernel | {{status:code-review}} |
| The whole development holds in the kernel | full build, `#print axioms`, module-by-module `leanchecker` replay \(175,187 / 175,187\), nanoda, con-leche, lean4lean and others | {{status:third-party}} |
| The last two machine checks | the official kernel on the full export, the full `lake comparator` run: still running at 16:20 UTC | {{status:unverified}} |
| Analytic frame | windowed Landau criterion, accounting of the chain, inert-prime identity, from the excess to a bound at a point, auxiliary primes: proved in the text of the main-line paper | {{status:paper}} |
| Geometric core | gain at inert primes, loss, heights and the CM period, covolumes, frame theorem, \(\text{Ш}\) window bound, seesaw and records: reconstructed by the main-line paper from the Lean text | {{status:unverified}} |
| Internal packages and the literature boundary | the seven internal packages PC-1 to PC-7 not fully read; the literature statements of the development not compared with their sources | {{status:unverified}} |
| Some ideas of the announcement | Stepanov determinant, \(W(1_S)\ge0\), the identity \(q^N=M^k+R\), the sixfold cover, the \(\tfrac23\) accounting: no counterpart found in the code read so far | {{status:unverified}} |
| Out of scope | GRH for Dedekind zeta functions, Hecke L-functions, general automorphic L-functions: not among the statements | {{status:code-review}} |

**Two rules.**

- *Take the weakest step.* On each axis a conclusion carries the weakest label among the steps it depends on: certified > third-party on the machine-checking axis, text reconstruction > code review > not traced on the written-proof axis ([statuses](#/statuses)). The endgame is certified, but on the machine-checking axis the five final theorems as a whole are only third-party checked, because the endgame takes the deep statement as hypothesis.
- *Machine checking and mathematical tracing are reported separately.* The third-party build and kernel replay cover every declaration of the development, so every intermediate statement of the deep part has a third-party check in the sense of Lean's kernel {{status:third-party}}; but as long as its mathematics has not been traced to the code by some reconstruction, we label it “not traced” on the mathematical side.

## Intuition

The three states answer three different questions. “Is this deduction correct, and can we check it ourselves?” is answered by certification: narrow in scope, but reproducible. “Does a machine accept the whole development?” is answered by the third-party checks: they cover all 17 million lines, but rest on other people's runs and reports. “Has anyone understood the mathematics of this step?” is answered by the text-reconstruction and not-traced labels: a question about understanding the proof, independent of any machine.

Even a complete kernel check, if it all passes, only says that, provided Lean's kernel is sound, the five written statements have proofs. It does not answer the third question. Conversely, a fluent natural-language reconstruction does not answer the second: a reconstruction is an account read off the Lean text and has itself been checked neither by a machine nor by a referee. The reconstructions were all written with heavy AI involvement and none has been externally reviewed, so “text reconstruction” only means “there is an argument one can go and check”, not “it has been checked”.

Code review is listed separately because what it checks is special: the kernel guarantees that “the written statement is proved”, but that “the written statement is the mathematical proposition we want” can only be established by a person reading the definitions, hypotheses and conventional values. This is a small but essential human check, and we have done it ourselves.

**What each state trusts.** The order of the labels comes from what each has to trust:

- *Certified*: Lean's kernel, the comparator and lean4export (tag v4.33.0, built with Lean v4.33.1), and the pinned Mathlib commit; the challenge file imports only Mathlib and its statements are written by us and readable by anyone. On macOS we used a pass-through stand-in for the sandbox, which is acceptable only because the solution is our own code.
- *Third-party*: in addition, the reporters' runs and the reports themselves; the more independently implemented checkers, the less trust any single implementation needs, but the kernels share the same type-checking algorithm, so the independence is not complete.
- *Code review*: our reading; the scan for risky constructs is a regular-expression match over all files (comments included), and the metaprogramming files were read one by one.
- *Paper reconstruction*: a natural-language argument, drafted by AI and unreviewed, but one that a reader can check step by step.
- *Untraced*: no checkable argument, only the existence of a Lean proof (covered by the third-party checks) and an account read off the Lean text.

**How labels change.** Statuses are upgraded as work proceeds. A step not yet traced becomes a text reconstruction when a reconstruction proves it in its text; the third-party checked development would become certified if we ran the comparator's full configuration ourselves with enough memory (`lean/comparator/full-development.json`, about 100 GB of memory, written but not run); the official kernel check still running moves from not traced to third-party once it has a result. Conversely, if a reconstruction is found to disagree with the code, the step concerned is downgraded to untraced.

## Examples

**One sentence, two dimensions.** Consider “for every Dirichlet character \(\chi\) modulo 7, \(L(s,\chi)\neq0\) on \(\operatorname{Re}s>\tfrac12\)”. As a Lean theorem it is the case \(N=7\) of (S2), labelled {{status:third-party}}. As mathematics it depends on the load-bearing points (B), (C), (D), labelled {{status:unverified}}. Both labels are right; they answer different questions.

**Taking the weakest step.** The critical-line statement (S4) for the primitive character \(\chi_{-4}\) passes through three steps: the deep statement \((\mathrm{ZF}\ast)\) (third-party) \(\to\) the endgame proposition “critical line for primitive characters” (certified) \(\to\) (S4). So the status of (S4) for \(\chi_{-4}\) is third-party. On its own, the endgame lemma “for \(\operatorname{Re}s>0\) the Euler factor \(1-\chi(p)p^{-s}\neq0\)” is certified: for example at \(p=3\), \(s=0.6\) we have \(|3^{-0.6}|\approx0.517<1\), and in general \(|\chi(p)p^{-s}|\le p^{-\operatorname{Re}s}<1\).

**Three labels on one page.** The page on the [[windowed-landau-criterion|windowed Landau criterion]] carries all three kinds of label: the development's statement `UpperTheory.Comparison₂.formB` is our reading (code review); its Lean proof is covered by the third-party replay of all modules (third-party); its mathematical proof is given in the text of the main-line paper (text reconstruction). Each claim has its own basis, and they cannot be merged into “the criterion is verified”.

**The label in the header.** Every concept page has a further label in its header, the status of the page's main content. For example, the header of [[claimed-theorem|the claimed theorem]] says third-party: the main content is the five final theorems, which as a whole are only third-party checked, even though the page also contains the certified endgame and the code-reviewed faithfulness; the header of the [[windowed-landau-criterion|windowed Landau criterion]] says text reconstruction, because its main content is a mathematical theorem with a proof in the text; the idea pages of Part 0 mostly say not traced, because no reconstruction has traced the announcement's statements fully to the code, while the parts of those pages that explain classical mathematics say in the text that it is classical and carry no further label. Read the header first, then the badges at the ends of sentences: the header is the overall judgement of the page, the badges are the basis of each sentence.

**Timing.** In both of its updates on 2026-11-22, at 04:35 UTC and at 16:20 UTC, the MIT verification record lists the official kernel's check of the full export and the full `lake comparator` run as still running. The row “the last two machine checks” is therefore labelled not traced; once the record shows them passed, that row becomes third-party and the other rows are unchanged.

## Role in this problem

This is the master key of all status labels on the site. The badges at the ends of sentences, the labels in page headers, the colours of the contents and of the dependency graph are all read against this table; their definitions and use are in [Status labels and how to read them](#/statuses), the parties' wordings and disputes in [The state of the checks](#/verification-status). By part: in Part I the endgame is certified and the criterion is a text reconstruction; the classical models and the accounting of Parts II and III are text reconstructions; the geometric core of Parts IV to VII is not traced; the auxiliary primes, hosts and assembly of Parts VIII and IX are mainly text reconstructions but depend on inputs quoted from the archive; the literature statements of Part X are not traced. The details by part, compared with the boundary table of the main-line paper, are in [[status-by-step]], and what a build can and cannot show is in [[what-a-build-establishes]].

## Common pitfalls

- **Taking third-party checks for certification.** Checks reported by others, even the official kernel's module-by-module replay or a checker with a correctness proof, are labelled third-party here; “certified” is used only for our own runs.
- **Reading “not traced” as “not machine-checked” or “wrong”.** The whole development has third-party machine checks; “not traced” says that the mathematics of the step has not yet been understood by anyone. Nor does it mean that the step is wrong.
- **Reading “text reconstruction” as “verified”.** A reconstruction gives an argument that can be checked, but it has not itself been reviewed.
- **Reading code review as compilation.** Code review is static reading; we have not compiled the whole development.
- **Forgetting the date.** The rows of the table are a snapshot of 2026-11-22; checks still running and packages still being read will change some of them.

## Sources

- Our audit report (2026-11-22, unpublished): §0 conclusions, §3 the statements, §4 scan for risky constructs, §8 our comparator check, §9 summary of the three states; this repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt`.
- MIT verification record (verify-mit-sutherland): states of 2026-11-22 04:35 UTC and 16:20 UTC; verification notes of the community repository (repo-community-notes).
- Main-line paper (paper-adriazola-route) §1.1 (Results 1–5), §1.3 (the seven internal packages), §10 (status of the results), §11 Table 1 (reconstruction boundary).
- Zeta-case guide (paper-rubinstein-zeta) Part II §1 (proof of the window criterion), §III.1–III.2 (estimates for the auxiliary primes).
- Code-map guide (paper-jaswal-zenodo) §7 Table 3 (the twenty steps of the announcement against the code).
- This site's guides: status labels and how to read them; the state of the checks: wording, disputes and the three states; timeline and the state of the checks.
