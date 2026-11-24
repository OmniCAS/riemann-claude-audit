## Content

In the latest third-party record cited by this book (2026-11-22 16:20 UTC), two checks had not finished {{status:unverified}}:

1. Lean's official default kernel and the paranoid kernel checking the complete export. The paranoid kernel is another build of the same kernel, with big-integer arithmetic done by a different implementation instead of GMP. Both run single-threaded, and had been running since 11-20 18:41, for about 45 hours 40 minutes.
2. The full run of `lake comparator` (v4.36.0). Its statement comparison and axiom check passed in this run; the kernel stage that follows has been running since 11-20 19:03.

Most of what these two checks examine has already been checked by others. The official kernel has replayed all 175,187 compiled modules one by one and accepted them all; nanoda, con-leche and con-ron have accepted the complete export; statement comparisons by two independent implementations confirm that the five theorems are established by the solution ([[independent-checker-results]]). What is missing is therefore two things: the same official kernel run on the export file rather than on the compiled modules, and one run that bundles statement comparison, axiom check and several kernels into one command.

On the value of the second, the discussion has two views. One holds that, since the methodological article published before the announcement made `lake comparator --paranoid` the standard, it should finish before conclusions are drawn. The other holds that the steps have all been done separately, and more: statement comparison in two ways, one of them by verified code; proof checking by several checkers, two of them with correctness proofs; and the only thing a complete paranoid run adds is the official kernel without GMP, while some checkers already run use independent big-integer implementations. The author of the record later said that the reasons to finish it are mostly cultural.

## Evidence and scope

Why it is slow: the export file has 61,570,595,788 bytes and about 1.47 million declarations, and this pass of the official kernel is single-threaded, not parallel by module like the build. The community repository, extrapolating from a small trial run, estimates about 4 hours and about 150 GB of memory each for the official kernel and the hardened build, and says the estimate may be off by a factor of 2 to 3; the run in the record has already taken far longer, and the record does not say why.

Until both finish, this book writes: the complete export of the five final theorems has been accepted by several independently implemented checkers, and the official kernel has replayed all compiled modules one by one; the official kernel's check of the complete export and the full `lake comparator` run have no verdict yet. The joint statement on the community blog lists "Lean's official kernel" among the checkers that have checked the complete export, which does not match the record; the book follows the record ([third-party checks](#/third-party)). The community repository's version after the upgrade to v4.36 has no comparator run on record yet ([[lean-module-system]]).

## Role in this problem

These two checks concern the axis of machine checking, not whether the mathematics has been understood. Whatever their outcome, how far the deep statements have written proofs does not change, and neither do the statuses of the route pages ([the conventions for statuses](#/book/g-reading)). Only the endgame, which this book certified itself with the comparator, does not depend on them ([[endgame-reduction]]). The order and cost of the checks are on [[verification-timeline]], and paranoid mode on [[independent-checkers]].

## Sources

- The MIT verification record (verify-mit-sutherland), status at 2026-11-22 16:20 UTC: start times of the two runs, single-threaded, statement comparison and axiom check passed.
- The two views on paranoid mode: zm-brasca-gold-standard; zm-breitner-best-abilities (2026-11-21 10:09 UTC) and a message in zulip-main at 2026-11-21 09:12 UTC (paranoid adds only the official kernel without GMP); zm-sutherland-cultural (2026-11-22 16:50 UTC). The methodological article: blog-xena-checked-in-lean.
- Size of the export and number of declarations: verify-mit-sutherland (export of 61,570,595,788 bytes; con-leche accepted 1,468,418 declarations). Estimates of running time: repo-community-notes, sections "Building" and "Checkers".
- Joint statement: blog-lean-joint-statement. The v4.36 version of the community repository: repo-community-pr66 and the repository's README.
