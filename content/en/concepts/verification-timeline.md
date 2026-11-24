## Content

The events in order of time are in the [timeline](#/timeline). This page looks at the same checks from another angle: what each one checks, which step it presupposes, and how much time and resources it took. The machine checks come in three layers, each taking the products of the previous one as input.

The first layer is the build: compiling every module of the source into its `.olean`. The build runs the metaprograms in the source, so it is itself a step to guard against ([[third-party-build]]). The second layer has two branches. One reads the compiled products directly and replays their declarations module by module; the other first exports the whole environment into one text file and hands it to independently implemented checkers that check it from scratch. The export file is the certificate: the program that checks it need not trust the build that produced it ([[lean4export]]). The third layer is statement comparison: the five statements are written in a challenge environment that imports only Mathlib and is generated from a clean copy, and the theorems of the solution are confirmed to agree with them ([[formal-conjectures-statements]]).

| Check | Object | Presupposes | Size and time | Result |
|---|---|---|---|---|
| full build | source | the pinned toolchain and Mathlib | 8 machines of 192 cores, about 1 hour; another on a 94-core virtual machine, 401 minutes; the community estimates 7 to 10 hours on 48 cores | 0 errors |
| per-module replay (official kernel) | compiled products | build | 175,187 modules | all accepted |
| per-module replay (lean4lean) | compiled products | build | 175,187 modules, 5 with a raised fuel limit | all accepted |
| export | compiled products | build | about 1 hour 20 minutes on one thread, peak memory 163 GB; 61,570,595,788 bytes | the exports of two independent builds are byte-identical |
| nanoda | export | export | 27 min 42 s on 80 threads, about 9.2 CPU-hours, peak memory 89 GB | accepted |
| con-leche | export | export | 1,468,418 declarations | accepted |
| build from scratch plus nanoda (another party) | source and export | its own build | one machine of 192 cores; 1,484,729 declarations | 0 errors |
| statement comparison (two implementations) | exports of challenge and solution | both exports | five theorems | all established by the solution |
| official and paranoid kernels | export | export | single-threaded, about 46 hours by the time of the record | running |
| full `lake comparator` run | exports of challenge and solution | both exports | statement comparison and axiom check passed, kernel stage single-threaded | running |

The results and who ran each check are on [[independent-checker-results]]; the two checks still running are on [[official-kernel-pending]].

## Evidence and scope

All figures in the table come from third-party records and reports; the book has not reproduced them {{status:third-party}}. The counts differ in scope: 1,468,418 is the number of declarations con-leche checked from the export, 1,484,729 the number nanoda checked after another build from scratch; the reports do not say why they differ, and the export of that build also has a hash different from the published export, for reasons not verified; a separate count of the dependency closure of the final theorem `riemannHypothesis` itself is on [[dependency-cone-data]]. The build times differ widely, depending on the machines and on whether Lake was used; the earliest build ran on cloud machines, without a sandbox, calling the compiler directly, and the sandboxed rebuild done afterwards reproduced the same export.

## Role in this problem

The table shows why the checks come in layers, and how strong the evidence of each layer is. Build and per-module replay both rely on the compiled products, which come from a build that ran untrusted code; export and independent checkers move the trust to the checkers themselves; two independent builds giving byte-identical exports show that the checkers checked the same object. Only the third layer connects the machine checks with the meaning of the statements, and the challenge file still has to be read by a person ([[statement-faithfulness]]). The book itself certified the endgame, and only in the last layer ([[endgame-reduction]]).

## Sources

- The MIT verification record (verify-mit-sutherland), status at 2026-11-22 04:35 and 16:20 UTC: machines and time of the build, per-module replay, lean4lean, size of the export, nanoda, con-leche, the two `--compare` runs, the two checks still running; the original build was not sandboxed and called the compiler directly.
- Time and memory of the export, the community's estimate of the build: repo-community-notes, section "Building" (reporting MIT's run). CPU-hours and peak memory of nanoda: zm-sutherland-nanoda.
- Other builds: verify-dixit-reproduction (94-core virtual machine, 401 minutes, byte-identical export); verify-arledge-receipts (192-core build from scratch and nanoda, 1,484,729 declarations).
- Statement comparison: repo-con-leche (`--compare`); verify-sbp-con-ron.
