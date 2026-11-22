# Dependency graph

**This is an import graph aggregated by directory, not the graph of dependencies between declarations.** The data comes from a static reading of the `import` lines of each file of the original code; nothing from the archive is executed {{code-review}}. An edge A → B means that files under A import files under B, with width growing with the number of import lines. That a file imports another does not mean the proof uses its definitions; a declaration-level graph needs the compiled environment, which is not available here {{code-review}}.

The full graph (about 175,000 files and 750,000 imports between files) cannot be drawn, so one directory is shown at a time: its subdirectories (the largest ~40 by lines, the rest merged into "others") and one node "·" standing for the directory's own files. Node size grows with the lines of the subtree; subtrees containing a main-chain file (the chain from `Main` to the three deep inputs) have a copper outline. Click a subdirectory to go down and use the breadcrumb to go up; the side panel gives the size of the current directory, the share of its files deleted in the community version and whether it is on the main chain; leaf directories list their files, with search and pagination, each file linking to the original code {{code-review}}.

{{graph}}

## When reading the graph

- The static import closure covers every module, so "being in the import graph" says almost nothing; the "main chain" mark only means that the subtree contains a file of the main chain {{code-review}}.
- Files deleted in the community version are files the proof does not use; a directory with a high deleted share is mostly dead code ([VIII.5](#ch:VIII.5)) {{code-review}}.
