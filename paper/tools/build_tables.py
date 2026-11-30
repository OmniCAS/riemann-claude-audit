#!/usr/bin/env python3
"""Generate the status tables of the book from the chapter files.

Reads main.tex, follows its \\input lines in order, and for every numbered result
(theorem, proposition, lemma, corollary, definition) records
  - its class: \\Core / \\Std (and \\New), from the tags after \\begin{...}[...];
  - the state of its proof: 'proof' (a \\begin{proof} without an optional argument),
    'sketch' (\\begin{proof}[Sketch] or [Outline]), 'to write' (a \\ProofToWrite box),
    or '--' for definitions and for standard inputs cited without proof;
  - its metadata \\meta{label}{class}{machine}{prose}{texts}{anchor}{cross-checks}.
Writes
  parts/00-guide/chapter-table.tex   Table tab:chapters (state of each chapter)
  parts/99-appendices/B-anchors.tex  Appendix B: statements and declarations, with status
and prints the totals.  Run from paper/:  python3 tools/build_tables.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENVS = ('theorem', 'lettheorem', 'proposition', 'lemma', 'corollary', 'definition')
NAME = {'lettheorem': 'Theorem', 'theorem': 'Theorem', 'proposition': 'Proposition', 'lemma': 'Lemma',
        'corollary': 'Corollary', 'definition': 'Definition'}
SHORT = {'lettheorem': 'Thm.', 'theorem': 'Thm.', 'proposition': 'Prop.', 'lemma': 'Lemma', 'corollary': 'Cor.', 'definition': 'Def.'}
SKIP = ('chapter-table', 'B-anchors')


def braced(s, i):
    assert s[i] == '{'
    depth = 0
    for j in range(i, len(s)):
        if s[j] == '{':
            depth += 1
        elif s[j] == '}':
            depth -= 1
            if depth == 0:
                return s[i + 1:j], j + 1
    raise ValueError('unbalanced braces')


def chapter_files():
    out, part = [], None
    for line in (ROOT / 'main.tex').read_text(encoding='utf-8').splitlines():
        if line.strip() == '\\appendix':
            part = None
        # a group of chapters: \part, \part* or \part[short]{title}, followed by its label;
        # groups may be unnumbered, chapters may start at 0 (all numbers are printed with \ref)
        m = (re.match(r'\s*\\part\*?(?:\[[^\]]*\])?\{(.*)\}\\label\{([^}]*)\}', line)
             or re.match(r'\s*\\Group\{(.*)\}\{([^}]*)\}', line))
        if m:
            part = m.group(2)
            continue
        m = re.match(r'\s*\\input\{(parts/[^}]*)\}', line)
        if m and not m.group(1).endswith(SKIP) and part is not None:
            out.append((part, ROOT / (m.group(1) + '.tex')))
    return out


def metas(text):
    res = {}
    for m in re.finditer(r'\\meta\{', text):
        j = m.end() - 1
        args = []
        for _ in range(7):
            a, j = braced(text, j)
            args.append(a)
        res[args[0]] = args
    return res


def results(text):
    """Yield dicts for the numbered results of one chapter, in order."""
    pat = re.compile(r'\\begin\{(' + '|'.join(ENVS) + r')\}')
    starts = [m for m in pat.finditer(text)]
    for k, m in enumerate(starts):
        env = m.group(1)
        end = text.index('\\end{' + env + '}', m.end())
        head = text[m.end():end]
        lab = re.search(r'\\label\{([^}]*)\}', head)
        label = lab.group(1) if lab else None
        tagzone = head[:300]
        cls = 'core' if '\\Core' in tagzone else ('std' if '\\Std' in tagzone else 'def')
        new = '\\New' in tagzone
        nxt = starts[k + 1].start() if k + 1 < len(starts) else len(text)
        after = text[end:nxt]
        after = after[:after.find('\\section')] if '\\section' in after else after
        if env == 'definition':
            state = '--'
        elif '\\ProofToWrite' in after:
            state = 'to write'
        elif re.search(r'\\begin\{proof\}\[(Sketch|Outline)', after):
            state = 'sketch'
        elif '\\begin{proof}' in after:
            state = 'proof'
        else:
            state = 'cited' if cls == 'std' else 'to write'
        yield dict(env=env, label=label, cls=cls, new=new, state=state)


STATUSES = ('proof', 'reconstruction', 'sketch', 'statement', 'classical', 'conjecture', 'definition')


def understanding(r):
    """The status of a result on the one axis the book keeps: how far it is understood.

    The second argument of \\meta may name the status directly (one of STATUSES); otherwise it
    is derived: a standard input is classical, a definition is a definition, and a core result is
    proved, sketched, reconstructed in prose (if the metadata names texts that do so) or known
    only by its statement."""
    meta = r['meta']
    if meta and meta[1] in STATUSES:
        st = meta[1]
    elif r['env'] == 'definition':
        st = 'definition'
    elif r['cls'] == 'std':
        st = 'classical'
    elif r['state'] == 'proof':
        st = 'proof'
    elif r['state'] == 'sketch':
        st = 'sketch'
    elif meta and meta[3] == 'rec':
        st = 'reconstruction'
    else:
        st = 'statement'
    if st == 'reconstruction' and meta and meta[4]:
        st += ' (%s)' % meta[4]
    return st


def site_sections(cid):
    import yaml
    book = yaml.safe_load((ROOT.parent / 'content/book.yaml').read_text(encoding='utf-8'))
    for p in book['parts']:
        for c in p['chapters']:
            if c['id'] == cid:
                return list(c.get('sections') or [])
    return []


def main():
    chapters = []
    allres = []
    for part, path in chapter_files():
        text = path.read_text(encoding='utf-8')
        mt = re.search(r'\\chapter\{(.*?)\}\\label\{([^}]*)\}', text)
        site = re.search(r'\\SiteChapter\{([^}]*)\}', text)
        if not mt:
            continue
        ms = metas(text)
        rs = list(results(text))
        for r in rs:
            r['meta'] = ms.get(r['label'])
            st = r['meta'][1] if r['meta'] else None
            # an explicit status overrides the proof state found from the layout
            if st in ('proof', 'sketch'):
                r['state'] = st
            elif st in ('classical', 'definition') and r['state'] == 'to write':
                r['state'] = 'cited' if st == 'classical' else '--'
        chapters.append(dict(part=part, label=mt.group(2), title=mt.group(1), res=rs,
                             site=site.group(1) if site else None,
                             expansion='\\Expansion' in text))
        allres.extend(rs)

    # chapter table
    lines = ['% generated by tools/build_tables.py -- do not edit',
             '{\\small',
             '\\begin{longtable}{@{}R{0.06\\linewidth}R{0.46\\linewidth}R{0.10\\linewidth}rrrr@{}}',
             '\\caption{State of each chapter: written out, or a skeleton of statements; the numbered results and the state of their proofs (cited standard results are not counted as proofs).}\\label{tab:chapters}\\\\',
             '\\toprule',
             'Ch. & Title & State & res. & proof & sketch & to write\\\\',
             '\\midrule', '\\endfirsthead',
             '\\toprule',
             'Ch. & Title & State & res. & proof & sketch & to write\\\\',
             '\\midrule', '\\endhead']
    for ch in chapters:
        rs = [r for r in ch['res'] if r['env'] != 'definition']
        pr = sum(r['state'] == 'proof' for r in rs)
        sk = sum(r['state'] == 'sketch' for r in rs)
        tw = sum(r['state'] == 'to write' for r in rs)
        title = re.sub(r'\\texorpdfstring\{([^}]*)\}\{[^}]*\}', r'\1', ch['title'])
        state = 'skeleton' if ch['expansion'] else 'written'
        lines.append('\\ref{%s} & %s & %s & %d & %d & %d & %d\\\\' % (
            ch['label'], title, state, len(rs), pr, sk, tw))
    lines += ['\\bottomrule', '\\end{longtable}}', '']
    (ROOT / 'parts/00-guide/chapter-table.tex').write_text('\n'.join(lines), encoding='utf-8')

    # appendix A
    out = ['% generated by tools/build_tables.py -- do not edit',
           '\\chapter{Statements and declarations}\\label{app:results}\\SiteChapter{ap-anchors}', '',
           'For every numbered result: the state of its proof in this draft, the Lean declarations that state it '
           'in the formalisation (\\texttt{grh/} at commit \\texttt{72fead10}), and its status. ``Proof'' means a '
           'complete proof is given, ``sketch'' a sketch, ``to write'' that the proof is still to be written, ``cited'' '
           'a standard input stated with a reference. The status says how far the result is understood: proof (a '
           'complete proof in this book), reconstruction (a written reconstruction, with the texts that give it), '
           'sketch, statement (only the statement has been read), classical, conjecture, or definition.', '',
           '{\\footnotesize',
           '\\begin{longtable}{@{}R{0.14\\linewidth}R{0.08\\linewidth}R{0.40\\linewidth}R{0.26\\linewidth}@{}}',
           '\\toprule', 'Result & Proof & Lean declarations & Status; texts\\\\', '\\midrule', '\\endhead']
    for ch in chapters:
        out.append('\\multicolumn{4}{@{}l}{\\textit{Chapter~\\ref{%s}}}\\\\' % ch['label'])
        for r in ch['res']:
            if r['label'] is None:
                continue
            meta = r['meta']
            anchor = meta[5] if meta else '---'
            texts = meta[6] if meta else ''
            mark = ' (new)' if r['new'] else ''
            out.append('%s~\\ref{%s}%s & %s & %s & %s; %s\\\\' % (
                SHORT[r['env']], r['label'], mark, r['state'], anchor, understanding(r), texts))
    out += ['\\bottomrule', '\\end{longtable}}', '', '\\Concepts{%s}' % ','.join(site_sections('ap-anchors')), '']
    (ROOT / 'parts/99-appendices/B-anchors.tex').write_text('\n'.join(out), encoding='utf-8')

    # totals
    rs = [r for r in allres if r['env'] != 'definition']
    defs = [r for r in allres if r['env'] == 'definition']
    tot = lambda f: sum(1 for r in rs if f(r))
    print('chapters', len(chapters), 'without expansion box:',
          [c['label'] for c in chapters if not c['expansion']])
    print('numbered results (excluding definitions):', len(rs), ' definitions:', len(defs))
    print('core:', tot(lambda r: r['cls'] == 'core'), ' standard:', tot(lambda r: r['cls'] == 'std'),
          ' new:', tot(lambda r: r['new']))
    for st in ('proof', 'sketch', 'to write', 'cited'):
        print(' ', st, tot(lambda r, st=st: r['state'] == st),
              ' (core: %d)' % tot(lambda r, st=st: r['state'] == st and r['cls'] == 'core'))
    print('chapters without \\SiteChapter:', [c['label'] for c in chapters if not c['site']])
    missing = [r['label'] for r in allres if r['label'] and r['meta'] is None]
    print('results without metadata:', missing)


if __name__ == '__main__':
    main()
