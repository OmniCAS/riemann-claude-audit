#!/usr/bin/env python3
"""Check the concept ids of the book against the website's registry and chapter list.

Reads main.tex, follows its \\input lines in order, and for every chapter file collects
  - \\SiteChapter{id}: the website chapter that this chapter corresponds to (content/book.yaml);
  - the concept ids of \\Concepts{...} and of the first argument of \\Expansion{...}{...};
  - the ids of \\cid{...} anywhere in the file (concepts or website chapters).
Each id is resolved against content/registry.yaml (concepts and aliases) and content/book.yaml
(chapter ids and aliases).

Errors (exit status 1):
  - an id that is neither current nor an alias;
  - a \\SiteChapter id that is not a website chapter, or that two files claim;
  - with --strict also: an alias (old) id, a chapter without \\SiteChapter, and a chapter whose
    concept list differs from the sections of its website chapter.
Without --strict the last three are reported as counts only.

Run from paper/:  python3 tools/check_concepts.py [--strict] [--verbose]
"""
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT.parent / 'content'
SKIP = ('chapter-table', 'A-results')


def site():
    book = yaml.safe_load((CONTENT / 'book.yaml').read_text(encoding='utf-8'))
    reg = yaml.safe_load((CONTENT / 'registry.yaml').read_text(encoding='utf-8'))
    concepts = {c['id'] for c in reg['concepts']}
    calias = reg.get('aliases') or {}
    chapters, order = {}, []
    for p in book['parts']:
        for ch in p.get('chapters', []):
            chapters[ch['id']] = list(ch.get('sections') or [])
            order.append(ch['id'])
    chalias = book.get('aliases') or {}
    return concepts, calias, chapters, order, chalias


def chapter_files():
    out = []
    for line in (ROOT / 'main.tex').read_text(encoding='utf-8').splitlines():
        m = re.match(r'\s*\\input\{(parts/[^}]*)\}', line)
        if m and not m.group(1).endswith(SKIP):
            out.append(ROOT / (m.group(1) + '.tex'))
    return out


def ids_of(arg):
    return [x.strip() for x in arg.split(',') if x.strip()]


def main():
    strict = '--strict' in sys.argv
    verbose = '--verbose' in sys.argv
    concepts, calias, chapters, order, chalias = site()

    def resolve(i):
        """Return (kind, current id) with kind in current/alias/unknown."""
        if i in concepts or i in chapters:
            return 'current', i
        for table in (calias, chalias):
            if i in table:
                t = table[i]
                return 'alias', t
        return 'unknown', None

    errors, aliases, unmapped, mismatched = [], 0, [], 0
    claimed = {}
    seen_lists = {}
    for path in chapter_files():
        text = path.read_text(encoding='utf-8')
        mt = re.search(r'\\chapter\*?\{.*?\}\\label\{([^}]*)\}', text)
        if not mt:
            continue
        label = mt.group(1)
        name = path.relative_to(ROOT).as_posix()
        sc = re.findall(r'\\SiteChapter\{([^}]*)\}', text)
        listed = []
        for m in re.finditer(r'\\(?:Concepts|Expansion)\{([^}]*)\}', text):
            listed += ids_of(m.group(1))
        cited = re.findall(r'\\cid\{([^}]*)\}', text)
        resolved = []
        for i in listed + cited:
            kind, cur = resolve(i)
            if kind == 'unknown':
                errors.append('%s: unknown id %s' % (name, i))
            elif kind == 'alias':
                aliases += 1
                if strict:
                    errors.append('%s: old id %s (now %s)' % (name, i, cur))
                elif verbose:
                    print('%s: old id %s -> %s' % (name, i, cur))
        for i in listed:
            kind, cur = resolve(i)
            if kind != 'unknown':
                resolved.append(cur)
        for i in set(resolved):
            seen_lists.setdefault(i, []).append(label)
        if len(sc) > 1:
            errors.append('%s: more than one \\SiteChapter' % name)
        if not sc:
            unmapped.append(name)
            if strict:
                errors.append('%s: no \\SiteChapter' % name)
            continue
        sid = sc[0].strip()
        if sid not in chapters:
            errors.append('%s: \\SiteChapter{%s} is not a website chapter' % (name, sid))
            continue
        if sid in claimed:
            errors.append('%s: \\SiteChapter{%s} already claimed by %s' % (name, sid, claimed[sid]))
        claimed[sid] = name
        want = [s for s in chapters[sid] if not str(s).startswith('#')]
        have = set(resolved)
        missing = [s for s in want if s not in have]
        extra = sorted(have - set(want))
        if missing or extra:
            mismatched += 1
            if strict:
                errors.append('%s (%s): %d missing, %d from other chapters' % (name, sid, len(missing), len(extra)))
            if verbose:
                print('%s (%s): missing %s; from other chapters %s' % (name, sid, missing, extra))

    dups = {i: ls for i, ls in seen_lists.items() if len(ls) > 1}
    unclaimed = [c for c in order if c not in claimed]
    for e in errors:
        print('ERROR', e)
    print('chapters mapped %d of %d website chapters; files without \\SiteChapter %d; '
          'old ids %d; lists differing from the website %d; ids listed in two chapters %d; errors %d'
          % (len(claimed), len(order), len(unmapped), aliases, mismatched, len(dups), len(errors)))
    if verbose:
        print('website chapters without a book chapter:', unclaimed)
        for i, ls in sorted(dups.items()):
            print('listed twice:', i, ls)
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
