## Content

### The builds

The most systematic build is the one in the MIT verification record: all 175,187 modules compiled with Lean v4.33.1 on 8 machines of 192 cores, in about an hour, with 0 errors. This build ran on cloud machines, without a sandbox, calling the compiler on each module directly rather than through Lake. The record states this weakness itself and added a sandboxed `lake build Main` on another machine, with no network and the source read-only. The export obtained from the sandboxed build has 61,570,595,788 bytes and is byte-identical to the export published earlier; of the 175,187 compiled modules of the sandbox, 175,186 agree with the manifest, the only exception being a non-deterministic compilation that does not affect the export ([[nondeterministic-olean]]). The \(8{,}322+378\) compiled files of Mathlib and its dependencies agree byte for byte with the official cache.

Several other parties built independently. A `lake build` on a 94-core virtual machine took 401 minutes, and its export is byte-identical to MIT's; of its compiled files 76,968 agree, and the rest differ only in the build path they contain. A build from scratch on one machine of 192 cores checked the 1,484,729 declarations of a streamed export with nanoda, with 0 errors; its export hash differs from MIT's, for reasons not verified, and the build was not sandboxed. Another party completed compilation, axiom check, per-module replay and nanoda, all passing. The continuous integration and build cache of the community repository also contain compiled products, but the cache includes outputs of untrusted pull requests and volunteer machines, and the repository says explicitly that the integrity of a download is not a check of the proof.

### Why a build must be isolated

A build runs the metaprograms of the source ([[metaprogramming-lean]]). An untrusted development could in principle read and write files at build time, use the network, or even alter the compiled Mathlib or the export tool in the same directory, so that later checks read something altered. When checking someone else's development, the build must therefore be kept apart from the check, and isolated:

1. the build runs in a container with no network, a read-only root file system and all capabilities dropped, with the toolchain mounted read-only;
2. the export of the challenge is made after the build container has exited, from a new clean copy and a fresh download of Mathlib's cache, so the build cannot change what the challenge means;
3. the export tool and the other tools are rebuilt after the build, and the compiled dependencies in the build directory are compared one by one with clean official copies;
4. the solution is also exported inside a sandbox, with the build directory read-only; only the export file leaves the sandbox, and the checking side still treats it as untrusted input;
5. the checkers run in their own sandbox, with no network, and build nothing; the sandbox of `lake comparator` in v4.36.0 is bubblewrap.

The standalone Comparator (v4.33.0) uses landrun as its sandbox. The community's verification notes report two gaps of landrun on Linux 6.12: UDP cannot be restricted before Linux 7.2, and the build can read the whole home directory; systemd's isolation options close both. When the book certified the endgame on macOS there was no landrun, and the run script fell back to a pass-through layer that isolates nothing; that is acceptable only because the solution is the book's own code ([our comparator check](#/our-check)).

For this archive, the static scan found no code that reads or writes files, starts processes or reads environment variables {{status:code-review}}; but isolation does not rely on the result of a scan.

## Evidence and scope

All the builds above are reported by third parties; the book has not reproduced them {{status:third-party}}. Byte-identical exports occurred at least twice (MIT's sandboxed rebuild and the build on the 94-core virtual machine), which shows that the checkers of the export checked the same object; the joint statement says that dozens of people reproduced the same export, but only these two or three are on record.

## Role in this problem

The build answers the second of the four methodological questions: does the code compile. What it establishes is limited: provided Lean's kernel is sound, the five statements have proofs from the three standard axioms ([[what-a-build-establishes]]). The build itself is only the kernel's check at compilation time; stronger evidence comes from the export and the independent checkers ([[independent-checker-results]], [[verification-timeline]]).

## Sources

- The MIT verification record (verify-mit-sutherland), status at 2026-11-22 04:35 UTC: machines and time of the build, the weaknesses of the original build, the sandboxed rebuild, the size and comparison of the export, the comparison of compiled files with the manifest and the official cache.
- Other builds: verify-dixit-reproduction; verify-arledge-receipts; verify-rubinstein. The warning about the cache: the README of repo-community.
- The isolation protocol and the gaps of landrun: repo-community-notes, section "Sandbox". Static scan: repo-community-notes, section "Static scan", in agreement with the book's scan of 2026-11-22.
- The book's endgame check: this repository's `lean/README.md` (the pass-through layer).
- The joint statement's claim: blog-lean-joint-statement; the number of reproduced exports: repo-community-notes (version of the morning of 11-22).
