## Content

Two builds of the same source need not give byte-identical compiled files. For this archive the differences have two sources.

The first is the build directory. In Lean v4.33.1 every linter message is recorded, together with the name of the source file, in an extension of the environment, so that it can be read back from the compiled file later; and Lake passes the compiler the absolute path of the source file. So every module that emitted a linter message has the absolute path of the build directory in its compiled file, and modules that emitted none do not. This is how Lean and Lake behave and has nothing to do with the content of the archive. A manifest of hashes of compiled files can therefore be reproduced in full only by a build at the same path.

The second is the non-determinism of parallel elaboration. When MIT rebuilt in a sandbox, 175,186 of the 175,187 compiled files agreed with the manifest; the one that did not differs by 38 bytes, in the name of a constraint variable; this is a known issue of Lean, fixed in v4.36.0. According to the record, the export is unaffected.

Because of both points, two builds should be compared through their exports, not their compiled files. The export contains only the declarations the kernel sees: names, types and values; two byte-identical exports show that the two builds handed the checkers the same object ([[lean4export]], [[olean-environment-imports]]).

## Example

Two builds at other paths were compared with MIT's manifest:

| Build | Files compared | Identical | Different |
|---|---|---|---|
| a build in progress | 40,281 | 20,994 | 19,287 |
| a complete build | 175,187 | 76,968 | 98,219 |

In the first, no module without a warning differs. In the second, each of the 98,219 differing files contains that build's path, and none of the 76,968 identical files does; the compiled file of the final module is identical. Recompiled with the source at MIT's path, the one module tried in the first case and a random sample of 300 differing modules of the second all give the hashes of the manifest. The export of the second build is byte-identical to MIT's.

## Role in this problem

This page answers a question about reproducibility: does a mismatch of hashes of compiled files mean that something was altered? The causes of the mismatch have been found, and none of them enters the export; the export the checkers judge has been reproduced independently ([[third-party-build]], [[verification-timeline]]). It also shows why "the compiled files agree byte for byte" and "it has been checked" are different things: agreement says only that the products are the same, and the check must be done separately.

## Sources

- The MIT verification record (verify-mit-sutherland), status at 2026-11-22 04:35 UTC: comparison of the sandbox's compiled files with the manifest, the one non-deterministic module, the export unaffected; Lean issue #15498 (fixed in v4.36.0).
- repo-community-issue6 (hashes of compiled files depend on the build directory); repo-community-notes, section "Comparing builds" (the cause, the numbers of the two comparisons, the check by recompiling at the original path).
- The comparison of the complete build: verify-dixit-reproduction.
