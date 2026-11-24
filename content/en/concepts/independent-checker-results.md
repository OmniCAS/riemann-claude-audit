## Content

The table collects the results of the checkers reported by third parties. "Object" distinguishes two kinds of input: compiled products (per-module replay, which re-checks the declarations of each module given its imports) and the complete export (which starts from one text file and checks all declarations from scratch). The implementations of the checkers and what they trust are on [[independent-checkers]].

| Checker | Implementation | Object | Result |
|---|---|---|---|
| leanchecker (official kernel) | C++, shipped with Lean | compiled products | \(175{,}187/175{,}187\) modules accepted |
| lean4lean | a kernel written in Lean | compiled products | \(175{,}187\) modules accepted, 5 of them after raising the fuel limit |
| nanoda | Rust | complete export | accepted, 27 min 42 s on 80 threads |
| con-leche (main branch) | Lean, with a consistency proof relative to set theory | complete export | 1,468,418 declarations accepted |
| `--compare` of con-leche and con-ron | two implementations | exports of challenge and solution | all five theorems established by the solution |
| con-ron | Rust, translated from con-leche | complete export | accepted (an overnight run with a raised stack size) |
| con-agua | with a correctness proof at the level of machine code | a reduced export | accepted; its 30-bit limit on identifiers allows only the reduced export |
| Pestka, nanoclo, tenet and others | community implementations | complete export | accepted; an early version stalled for performance reasons and one parser could not read the export, neither of which is a rejection |
| nanoda (another build from scratch) | Rust | the export of that build | 1,484,729 declarations, 0 errors |
| official default and paranoid kernels | C++ | complete export | running ([[official-kernel-pending]]) |

A further check that bypassed the export tool and read the declarations directly from the compiled products also reported acceptance; it rules out an error in the export tool itself.

### Reflexive mutual inductive types

The archive contains a block of mutual inductive types in which one type has a constructor argument that is a function into the type being defined:

```lean
hcert : ∀ z hz, PrincipalizationCertificate …
```

Such an inductive type is called **reflexive**. It satisfies strict positivity and is a standard construction; the simplest example is the infinitely branching tree `inductive Tree | node : (ℕ → Tree) → Tree`, whose constructor takes a function from \(\mathbb N\) to `Tree`. The con-leche and con-ron bundled with Lean v4.36.0 do not support a reflexive member of a mutual block and refuse to process it with exit code 2, in both verified and trusted modes; `lake comparator` counts any non-zero exit of a checker as a rejection, so the community's configuration names only the official paranoid kernel and nanoda. The main branches of both had long since removed the restriction, and accepted the complete export.

"Refusing to process" and "rejecting a proof" are different: the first means that the checker does not support some kind of declaration, the second that the checker found a proof term not of the type it claims. The community reproduced the phenomenon on a small project: for the same reflexive mutual pair, the official kernel, the paranoid kernel and nanoda accept, and the old versions of the two checkers exit with the same message.

## Evidence and scope

All results in the table are reported by third parties; the book has not reproduced them {{status:third-party}}. One by one: nanoda (Rust) and con-leche (Lean, with a consistency proof relative to set theory) are two designs independent of the official kernel and of each other, and both accepted the complete export; con-ron is translated from con-leche and is the same design; con-agua has a correctness proof down to machine code but checked only the reduced export; lean4lean is a third design, which replayed the compiled files module by module and did not check the export. This reduces the risk that a bug in one kernel implementation was exploited: for a false proof to pass all the checks, all these implementations would have to fail at the same place. It does not touch whether the statements are faithful, nor the choice of axioms; the kernels share one set of typing rules, and are not independent at the level of whether those rules are consistent ([[independent-checkers]]).

## Role in this problem

These results are the main machine evidence for the judgment that the final theorems hold in the sense of the kernel, and they are why the deep statements carry the label of third-party checking on the axis of machine checking ([[claimed-theorem]]). The order and cost of the checks are on [[verification-timeline]]; the full record and how its wording differs from the joint statement are in [third-party checks](#/third-party).

## Sources

- The MIT verification record (verify-mit-sutherland), status at 2026-11-22 04:35 and 16:20 UTC: leanchecker, lean4lean, nanoda, con-leche, the two `--compare` runs, exit code 2 of the con-leche and con-ron bundled with v4.36.0.
- Community checkers: verify-tezewski-checkers (con-leche, `--compare`, con-agua, Pestka, nanoclo, tenet); verify-sbp-con-ron (con-ron compiled from source; con-agua on the reduced export); zulip-main (2026-11-22 08:59 UTC, the check bypassing the export tool); verify-arledge-receipts.
- Design and guarantees of the checkers: repo-con-leche; blog-demoura-verified-kernels.
- The reflexive mutual inductive type: repo-community-notes, section "Checkers" (the declarations `FunctorialResolution.EmbeddedResolution.PrincipalizationCertificate` and `OrderCertificate`, the reproduction on a small project, the configuration naming two kernels); zulip-main (two messages, 2026-11-20 19:57 and 20:56 UTC).
