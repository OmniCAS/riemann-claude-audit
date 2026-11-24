## Content

The correspondence between the statements of this book and the Lean declarations of the development is recorded in the repository's data file `content/lean-links.jsonl`, to be read and checked by programs. This page explains what the file records, what its four relations mean, which pages it covers, and how it was checked; the individual correspondences are in the file only and are not repeated here.

### The format of the file

The file is in JSONL form, one annotation per line, in the literature-links format of the Mathlib Initiative (version 1.0.2). An annotation has three parts.

- **Subject**: a statement on a page of this book. Its address is `#/c/<page id>`; the `fragment` of its location is the label of the statement on the Chinese page, or the heading of the section that holds it, with white space removed, for example `(ZF*)`, `(S1)`, `陈述`; its `title` is its name on the page.
- **Object**: one or more Lean declarations. The address is the community repository, and the version is the full hash of its first commit, which agrees verbatim with the published archive, so the object refers to the original code; the location gives the full name of the declaration (with its namespace) and its module, the module name being the source path without `src/` and the extension, joined by dots.
- **Relation** and **note**: see below.
- **Extensions**: the annotations of the part on classical theorems formalised also carry an extension field `riemann-claude-audit.verdict`, which records this book's verdict on the literature statement (faithful, special case, weaker, bespoke, trivial slot, undetermined; [[bespoke-notions-caveat]]). The format puts application data in extension fields and recommends namespaced keys.

For the final statements, the objects also list `junk`: the conventional values Mathlib assigns where the classical statement is undefined ([[statement-conventions]]).

### The four relations

- `exactMatch`: the declaration states the statement of the page, up to notation and Mathlib's conventional values.
- `closeMatch`: nearly the same, with a difference the reader should know, for example a weaker declaration, a special case, a statement bundled into a larger condition, an extra hypothesis or another normalisation. The `note` then states the difference in one sentence.
- `relatedMatch`: related, but this book has not determined how the two compare; the `note` says “undetermined” and why.
- `misnamed`: **in name only**. The name of the declaration suggests a classical statement that the declaration does not state; the `note` says what it does state. It is not one of the relation values the format recommends: the format recommends seven values and lets any field with recommended values also take any other non-empty string, whose meaning the applications that use it agree on among themselves. `misnamed` is such a value, agreed on by this book.

Being misnamed does not affect the correctness of the final theorems in the kernel's sense: the kernel does not look at names when it checks a proof term ([[statement-faithfulness]]). It affects understanding: reading an intermediate step by its name misreads the structure of the argument, which is why such names are marked ([[weakened-elements]], [[bespoke-notions-caveat]]).

### Coverage

The file covers the pages that state a statement of the code: the endgame and the five final statements, and the main statements of the proof route, such as (ZF) and \((\mathrm{ZF}\ast)\), the window inequality, (V), the weak local–global statement (LG), \((\mathrm{LLC}^{-})\), (BC), Theorem S, the frame theorem, the covolume bound, the link conditions, the seesaw identity along the chain, the existence of hosts and the assembly theorem; and all 185 literature statements of the part on classical theorems formalised, one annotation each, whose subject is the item number L1–L185 on its bundle page and whose object is the proposition it states (not the theorem that proves it). The relations are taken from what the pages themselves say (“agrees with the code”, “weaker”, “bespoke” and so on), not from a separate judgement. For the literature statements the relation follows the verdict: faithful gives `exactMatch`; special case and weaker give `closeMatch`, with a note saying which; bespoke and trivial slot give `misnamed`; undetermined gives `relatedMatch`.

As of 2026-11-24 the file has 356 annotations on 120 pages, pointing to 348 distinct declarations:

| Relation | Annotations |
|---|---|
| `exactMatch` | 218 |
| `closeMatch` | 129 |
| `misnamed` | 9 |
| `relatedMatch` | 0 |
| Total | 356 |

By part, the part on classical theorems formalised has the most (29 pages, 185 annotations), followed by the part on Galois representations (25 pages, 58) and the assembly (20 pages, 36). Of the nine misnamed ones, four are in the part on classical theorems formalised: the three bespoke literature statements L19, L135, L141 and the trivial slot L132 (the verdict statistics on [[literature-module]]); there is no `relatedMatch`, since L36, formerly undetermined, is now judged faithful. The other five are on four pages: [[weak-local-global-lg]] (two components of the open literature statements, named after two theorems of the literature, which both state the route's own weak form), [[unitary-group-hypotheses]], [[bessel-identity]] and [[fourier-dictionary]].

Two kinds of statement are not covered. Pages that give only definitions or background and state no statement of the code. And one statement, (Init): the name of its Lean declaration contains a word this book does not use, so it is not written into the file.

## Evidence and scope

The file is produced by a script and checked in three ways. First, the full name and module of every declaration were found in the source of the archive: the script reconstructs namespaces from `namespace` and `end`, and counts the fields of a structure as declarations under the structure's name; all 372 objects were found, and each of the 184 distinct declarations of the literature statements is declared in one file only. Second, every `fragment` occurs on the corresponding Chinese page (compared with white space removed). Third, the format was checked rule by rule against the format's JSON Schema: required fields present, no extra fields, `fragment` without white space and not beginning with `#`, the version a 40-digit hexadecimal hash, and a note on every `closeMatch`, `misnamed` and `relatedMatch`; the place and keys of the extension fields also follow the format's field tables.

The file uses the JSONL form, one annotation per line, which is one of the forms the format's own checking program reads; we have not run that program. The relations come from what the pages say, and some rest only on a citation in a page's sources rather than on a discussion in its text; these correspondences are the result of code review, with no semantic check by machine.

## Role in this problem

The table answers the question “which declaration of the code is this statement of the book, and are they the same”. It lets the reader go from the text to the code, and lets others check the book's correspondences by program. The misnamed and weaker entries show in one place the gap between intermediate definitions and classical names, which is where this development is most easily misread; the annotations of the literature statements give this book's item-by-item verdicts in a form programs can read. The correspondence of the final statements is in [the five final statements](#/book/s-statements), and the chain of dependencies above the final theorems in [[endgame-reduction]].

## Sources

- literature-links: <https://github.com/mathlib-initiative/literature-links>, version 1.0.2: `docs/spec.md` (annotations, ends, relation values, conventional values), `schema/companion.schema.json`, `docs/tools.md` (the input forms of the checking program).
- This repository: `content/lean-links.jsonl`.
- The scripts that produce and check it: `projects/11-22-riemann-claude-audit/playground/writing/event-calc/` (`assemble_links.py`, `verify_decls.py`, `decisions.py`); for the annotations of the literature statements, `projects/11-22-riemann-claude-audit/playground/writing/lit-calc/b6-final/` (`links.py`, `verify.py`, `dup.py`).
- literature-links `docs/spec.md` on relation values: besides the seven recommended values any non-empty string is valid, its meaning agreed among applications; extension fields (on the annotation and on each end, with namespaced keys recommended).
- The archive: the first commit `40e56bab026552e089d7afcfeff08d2defb9c005` of the community repository (repo-community), which agrees verbatim with `lean.tar.gz` (see [sources, versions and hashes](#/provenance)).
