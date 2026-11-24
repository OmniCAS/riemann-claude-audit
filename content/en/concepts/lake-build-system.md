## Content

Lake is Lean's build system and package manager. A Lake project is pinned by three files:

1. the toolchain file `lean-toolchain`, which names the compiler version; the toolchain manager selects the corresponding Lean from it;
2. the configuration file, which gives the package name, the source directory, the libraries and the modules they contain, the dependencies and the compilation options. It can be the declarative `lakefile.toml` or the Lean program `lakefile.lean`; the latter is executed when the configuration is loaded, the former is only data;
3. the manifest `lake-manifest.json`, which resolves each dependency to a specific git commit, together with the repository address and the branch or tag it follows.

`lake build` compiles the modules in parallel in the order of their imports, writing for each module its compiled file `.olean`, an index and a trace file; the trace records hashes of the inputs, and a module is not recompiled if its inputs are unchanged. `moreLeanArgs` in the configuration are command-line arguments passed to every invocation of the compiler, and `leanOptions` are options in force in every file, as if `set_option` were written at its top ([[elaboration-options]]). Mathlib provides precompiled products, downloaded with `lake exe cache get`.

Toolchain and manifest together pin a build: the same source, the same compiler and the same dependencies, built at the same path, give byte-identical products apart from one non-determinism of parallel elaboration; at another path every product that records the build path differs, and in another complete build 98,219 of the 175,187 products differ for this reason. So two builds are compared through their exports ([[nondeterministic-olean]]).

From the point of view of trust, Lake itself is not part of the trusted base of a proof; the proof is checked by the kernel ([[lean-kernel]]). But the build needs care in two places: a configuration file written in Lean and the metaprograms of the source are executed at build time ([[metaprogramming-lean]]); and the compiled files read in at import are not re-checked by the kernel, so a downloaded cache shows only that the files are those of some build, not that they have been checked ([[olean-environment-imports]]). To confirm the whole chain of dependencies one needs per-module replay or an export checked independently ([[independent-checkers]]).

## Example

A minimal project depending on Mathlib needs only four things in its TOML configuration: the package name `name`; the default targets `defaultTargets`; one dependency table giving `name = "mathlib"`, its scope or repository, and the version to use, `rev`, for instance the tag `"v4.33.1"`; and one library table giving the name of the library. Dependency tables and library tables are TOML arrays of tables and may occur several times.

After `lake update`, the manifest records the specific commits of Mathlib and all its transitive dependencies. The archive is pinned in exactly this way: the toolchain is Lean v4.33.1; the manifest records nine packages, Mathlib and its eight transitive dependencies (plausible, LeanSearchClient, import-graph, ProofWidgets, aesop, Qq, batteries and the command-line library), all pointing to the official repositories, with Mathlib at the commit of tag v4.33.1 {{status:code-review}}. The archive's configuration, read item by item, is on [[build-configuration]].

A detail of scale: Lake writes for each module a setup file listing its whole import closure. In this archive they average about 6 MB, about a terabyte over 175,187 modules; the community's notes suggest deleting these files for modules already compiled while the build runs.

## Role in this problem

The pinned toolchain and manifest make third-party builds reproducible, and give a definite answer to "which version of Mathlib was checked" ([[toolchain-mathlib-pin]]). The declarative configuration means that the only untrusted code executed during the build is the metaprograms of the source, which decides what an isolated build has to guard against ([[third-party-build]]).

## Sources

- *The Lean Language Reference*, the part on Lake: the two forms of configuration file, the manifest, `lake build`, `moreLeanArgs` and `leanOptions`; Mathlib's cache tool.
- Archive (alpoge-lean-archive): `lean-toolchain`, `lake-manifest.json`, `lakefile.toml`; the commits of the dependencies are in [sources, versions and hashes](#/provenance).
- The size of the setup files: repo-community-notes, section "Building".
