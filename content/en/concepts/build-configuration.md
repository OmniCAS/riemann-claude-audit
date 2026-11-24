## Content

The build of the archive is determined by three files: the toolchain file pins the compiler to Lean v4.33.1; the manifest pins each of nine dependency packages to one commit; the configuration file describes the structure of the package and the compilation options ([[lake-build-system]]). The configuration file is declarative TOML. Its top level and its options read:

```toml
name = "tree"
srcDir = "src"
defaultTargets = ["BuildAid", "CompanionTheory", "Development", "Formalism", "GroundTheory",
  "GroundTheoryFields", "Lemmata", "PositivityTheory", "ReciprocityTheory", "Supplements", "Main"]
moreLeanArgs = ["--tstack=400000"]

[leanOptions]
autoImplicit = false
relaxedAutoImplicit = false
maxSynthPendingDepth = 3
pp.unicode.fun = true
maxHeartbeats = 4000000
```

They are followed by one dependency table and eleven library tables (TOML arrays of tables):

| Table | Content |
|---|---|
| dependency | `name = "mathlib"`, `git` the official Mathlib repository, `rev` the commit of tag v4.33.1 (see Sources) |
| libraries `BuildAid`, `CompanionTheory`, `Development`, `Formalism`, `Lemmata`, `PositivityTheory`, `ReciprocityTheory`, `Supplements` | each has as members the wildcard `<directory>.+` of the directory of the same name |
| library `GroundTheory` | the ten subdirectories of `GroundTheory` other than local and global fields |
| library `GroundTheoryFields` | `GroundTheory.LocalFields` and `GroundTheory.GlobalFields`; also sets `synthInstance.maxHeartbeats = 400000` |
| library `Main` | with the two files `Statements` and `Main` as roots |

Item by item: `moreLeanArgs` only enlarges the compiler's thread stack; `leanOptions` turns off automatic implicit arguments and raises the resource limits of the elaborator, all of which affect only elaboration ([[elaboration-options]]); the only dependency is Mathlib, pinned to one commit of the official repository, with its transitive dependencies pinned by the manifest. The eleven libraries are delimited by directory wildcards; `GroundTheory` is split into two libraries, and the one on local and global fields raises the limit of instance search to 400,000; the last library has as its roots the file stating four propositions and the file stating the five theorems.

This configuration executes no code. If a package wrote its configuration as a Lean file, loading the configuration would itself run the Lean program in it; the archive has no such file and no scripts, and apart from these three files the archive contains no file other than `.lean` files {{status:code-review}}. The only code executed is the metaprograms in the source, which run at build time and are reviewed separately ([[metaprogramming-lean]]).

## Example

The exact sizes of the libraries are as follows (counted by source directory; the overview of build configuration and metaprogramming is in the [build configuration](#/build-config)):

| Library | Files | Lines |
|---|---|---|
| Development | 141,928 | 12,232,663 |
| Formalism | 18,254 | 3,200,748 |
| GroundTheory | 8,507 | 1,119,138 |
| ReciprocityTheory | 3,845 | 563,016 |
| CompanionTheory | 2,027 | 194,218 |
| PositivityTheory | 449 | 55,130 |
| Lemmata | 167 | 9,232 |
| Supplements, BuildAid and the two top-level files | 10 | 70 |
| total | 175,187 | 17,374,215 |

The source has 1,030,531,854 bytes and 15,531,759 non-blank lines, not one line of comment and no docstrings. Counted by keyword, there are 818,755 theorem or lemma declarations and 242,067 declarations of definitions, abbreviations, structures, classes, instances or inductive types. Eight tenths of the files and seven tenths of the lines are in one library; the smallest libraries together have only 70 lines, and the file stating the five theorems has only a few lines {{status:code-review}}.

## Role in this problem

The build configuration is the first step of the review: it determines which compiler, which version of Mathlib and which files take part in the build, and whether the build runs any code outside the configuration. The pinned versions make third-party builds reproducible ([[toolchain-mathlib-pin]], [[third-party-build]]); the declarative configuration means that an isolated build has to guard only against the metaprograms of the source. The size shows why nobody can read it line by line: by file imports, every file is in the import closure of the final theorems ([[import-closure]]), and the part actually used has to be measured by the dependency cone ([[dependency-cone-data]]).

## Sources

- Archive (alpoge-lean-archive): `lakefile.toml`, `lean-toolchain`, `lake-manifest.json`; read by the book on 2026-11-22. The dependency in the configuration is commit `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1) of <https://github.com/leanprover-community/mathlib4>.
- Size and counts of declarations: repo-community-notes, section "Size" (files and lines by library, bytes, non-blank lines, no comments, declarations by keyword), in agreement with the book's count by directory.
- The difference between Lake's declarative configuration and a configuration in Lean: *The Lean Language Reference*, the part on Lake.
