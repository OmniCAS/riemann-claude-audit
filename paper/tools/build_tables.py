#!/usr/bin/env python3
"""Generate the status tables of the outline from the chapter files.

Reads main.tex, follows its \\input lines in order, and writes
  parts/00-front/status-table.tex   the table "What is proved where" (Section 0.2)
  parts/00-front/size-table.tex     size and status by part
  parts/08-appendices/A-results.tex Appendix A: results, Lean anchors and status
Run from paper/:  python3 tools/build_tables.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
THM = ('theorem', 'proposition', 'lemma', 'corollary', 'statement', 'hypothesis', 'definition', 'task')
NAME = {'theorem': 'Theorem', 'proposition': 'Proposition', 'lemma': 'Lemma', 'corollary': 'Corollary',
        'statement': 'Statement', 'hypothesis': 'Hypothesis', 'definition': 'Definition', 'task': 'Task'}


def braced(s, i):
    """Return (content, end) of the brace group starting at s[i] == '{'."""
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


def macro_args(s, name, n):
    i = s.find('\\' + name + '{')
    if i < 0:
        return None
    j = i + len(name) + 1
    args = []
    for _ in range(n):
        a, j = braced(s, j)
        args.append(a)
    return args


def chapter_files():
    main = (ROOT / 'main.tex').read_text(encoding='utf-8')
    out, part = [], None
    for line in main.splitlines():
        if line.strip() == '\\appendix':
            part = None
        m = re.match(r'\\part\{(.*)\}\\label\{([^}]*)\}', line)
        if m:
            part = (m.group(1), m.group(2))
            continue
        m = re.match(r'\\input\{(parts/[^}]*)\}', line)
        if m and not m.group(1).endswith(('00-part-intro', 'status-table', 'size-table', 'A-results')):
            out.append((part, ROOT / (m.group(1) + '.tex')))
    return out


def sections(text):
    idx = [m.start() for m in re.finditer(r'^\\section\{', text, re.M)] + [len(text)]
    for a, b in zip(idx[:-1], idx[1:]):
        sec = text[a:b]
        title, _ = braced(sec, len('\\section'))
        lab = re.search(r'\\label\{(sec:[^}]*)\}', sec)
        kind = re.search(r'\\Kind\{(\w+)\}', sec)
        env = re.search(r'\\begin\{(' + '|'.join(THM) + r')\}(\[[^\]]*\])?\\label\{([^}]*)\}', sec)
        st = macro_args(sec, 'St', 4)
        lean = macro_args(sec, 'Lean', 1)
        yield dict(title=title, label=lab.group(1) if lab else None, kind=kind.group(1) if kind else None,
                   env=(env.group(1), env.group(3)) if env else None, st=st, lean=lean[0] if lean else None)


def status_cell(st):
    if not st:
        return ''
    m, p, texts, _ = st
    return '\\Lmach{%s}\\Lprose{%s}{%s}' % (m, p, texts)


def result_cell(s):
    ref = '\\S\\ref{%s}' % s['label']
    if s['env']:
        return '%s~\\ref{%s} (%s)' % (NAME[s['env'][0]], s['env'][1], ref)
    return ref


def main():
    rows, app, size = [], [], {}
    for part, path in chapter_files():
        if part is None:
            continue
        text = path.read_text(encoding='utf-8')
        ch = re.search(r'\\chapter\{(.*)\}\\label\{([^}]*)\}', text)
        lit = part[1] == 'part:literature'
        d = size.setdefault(part, dict(chapters=0, sections=0, precise=0, partial=0, pending=0, review=0,
                                        ours=0, rec=0, nt=0))
        d['chapters'] += 1
        for s in sections(text):
            d['sections'] += 1
            if s['kind']:
                d[s['kind']] += 1
            if s['st']:
                if s['st'][0] == 'ours':
                    d['ours'] += 1
                if s['st'][1] in ('rec', 'nt'):
                    d[s['st'][1]] += 1
            if lit or s['kind'] == 'review':
                continue
            rows.append((part, '%s & %s & %s' % (result_cell(s), s['title'], status_cell(s['st']))))
            anchor = s['lean'] if s['lean'] else 'no anchor recorded yet'
            app.append((part, '%s & %s & %s' % (result_cell(s), anchor, status_cell(s['st']))))
        if lit and ch and re.search(r'^L\d+ &', text, re.M):
            ns = [int(x) for x in re.findall(r'^L(\d+) &', text, re.M)]
            rows.append((part, 'Chapter~\\ref{%s} & %s: L%d--L%d & %s' % (
                ch.group(2), ch.group(1), ns[0], ns[-1], '\\Lthird\\ \\Lnt')))
            app.append((part, 'Chapter~\\ref{%s} (L%d--L%d) & every entry is proved in the development; the declarations are to be located & %s' % (
                ch.group(2), ns[0], ns[-1], '\\Lthird\\ \\Lnt')))

    def longtable(rows, head, spec):
        out = ['{\\small', '\\begin{longtable}{@{}%s@{}}' % spec, '\\toprule', head + '\\\\', '\\midrule\\endhead',
               '\\bottomrule\\endfoot']
        cur = None
        for part, r in rows:
            if part != cur:
                cur = part
                out.append('\\multicolumn{3}{@{}l}{\\textbf{Part~\\ref{%s}. %s}}\\\\[2pt]' % (part[1], part[0]))
            out.append(r + '\\\\')
        out += ['\\end{longtable}}', '']
        return '\n'.join(out)

    (ROOT / 'parts/00-front/status-table.tex').write_text(
        '% Generated by tools/build_tables.py; do not edit by hand.\n' +
        longtable(rows, 'Result & Content & Status', 'R{0.21\\linewidth}R{0.36\\linewidth}R{0.36\\linewidth}'),
        encoding='utf-8')

    t = ['% Generated by tools/build_tables.py; do not edit by hand.', '\\begin{center}\\small',
         '\\begin{tabular}{@{}lrrrrrrrrr@{}}', '\\toprule',
         'Part & Ch. & Sect. & precise & partial & pending & none & certified & in prose & not traced\\\\', '\\midrule']
    tot = None
    for part, d in size.items():
        vals = [d[k] for k in ('chapters', 'sections', 'precise', 'partial', 'pending', 'review', 'ours', 'rec', 'nt')]
        tot = vals if tot is None else [a + b for a, b in zip(tot, vals)]
        t.append('\\ref{%s} & %s\\\\' % (part[1], ' & '.join(map(str, vals))))
    t += ['\\midrule', 'Total & %s\\\\' % ' & '.join(map(str, tot)), '\\bottomrule', '\\end{tabular}', '\\end{center}', '']
    (ROOT / 'parts/00-front/size-table.tex').write_text('\n'.join(t), encoding='utf-8')

    appx = ['% Generated by tools/build_tables.py; do not edit by hand.',
            '\\chapter{Results, Lean anchors and status}\\label{app:results}', '',
            'For each statement of Parts~\\ref{part:statements}--\\ref{part:automorphic}, the Lean anchor recorded in its section and its status. '
            'The marks after the names are those of Section~\\ref{sec:sources}: \\ours\\ means read by this project; \\perJ, \\perA\\ and \\perR\\ mean taken from Jaswal, Adriazola or the survey without our having opened the declaration. '
            'Part~\\ref{part:literature} is summarised by chapter.', '',
            longtable(app, 'Result & Lean anchor & Status', 'R{0.19\\linewidth}R{0.38\\linewidth}R{0.36\\linewidth}')]
    (ROOT / 'parts/08-appendices/A-results.tex').write_text('\n'.join(appx), encoding='utf-8')
    print('rows', len(rows), 'appendix rows', len(app))
    for part, d in size.items():
        print(part[1], d)


if __name__ == '__main__':
    main()
