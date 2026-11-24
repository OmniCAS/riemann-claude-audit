## Content

The **import closure** of a module is the set of all modules reachable from it, transitively, along the `import` lines at the top of the files ([[olean-environment-imports]]). It is a notion at the level of files: that a file is in the closure says only that it was read into the environment, not that any of its declarations is used by a proof.

For the archive, the book computed statically the import closure of `Main`, the module that states the five final theorems: a breadth-first search from `Main`, reading only the import lines at the top of each file, with modules not found in the archive (Mathlib and the libraries shipped with Lean) recorded as external roots and not expanded; nothing in the archive was executed. The result: all 175,187 modules of the archive are in the closure {{status:code-review}}. An issue of the community repository reached the same conclusion independently {{status:third-party}}.

`Main` imports only the file stating the four propositions and one collecting module. The collecting module imports several parts that the final theorems do not use, for instance a few files on small class numbers; the community's trimmed version replaced it by a module that imports only what the final theorems need, and deleted those files ([the original code and the community version](#/community-version)).

### The directory-level import graph

Aggregating the imports between files by directory gives a graph one can drill into level by level: an edge from directory \(A\) to directory \(B\) means that some file under \(A\) imports some file under \(B\). The graph serves only to browse the structure of the code; how to read it is explained in the [directory-level import graph](#/code-graph). It is not the dependency graph between the concepts of this book, which records which mathematics uses which.

## Evidence and scope

Since the closure covers every module, "its module is in the import closure of the final theorems" holds for every declaration of this archive, so it gives no evidence at all. Conclusions at the level of declarations are something else, and need reading the proof terms, tracing callers by name, or computing the dependency cone from the compiled environment ([[dependency-cone]], [[dependency-cone-data]]). For example, the only evidence that the seesaw identities along the chain enter the final theorems is a writer's trace by name through the proof terms ([[accounts-discrepancies]], item 5a.3).

## Role in this problem

The import closure answers "what was read in during the build", the dependency cone "what the proof uses". The gap between them is dead code: all 175,187 files are read in, while according to third-party dependency data about twenty-nine thousand files contain no used declaration. A review that wants to narrow its scope must start from the dependency cone, not from the import closure ([[build-configuration]]).

## Sources

- The book's static computation (2026-11-22, a script of the review project that reads only import lines, unpublished; result 175,187 modules); the book's review report (unpublished), §2.
- repo-community-issue2 (all modules are in the import cone of `Main`).
- The collecting module and the change in the community version: repo-community-pr66; `src/Main.lean` of the community repository.
- Number of files without a used declaration: data-shore-dependencies (28,897 files).
- Data of the directory-level import graph: this repository's `public/graph/`.
