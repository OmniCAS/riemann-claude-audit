"""Read-only GitHub tree comparison for the fixed ERH audit. Standard library only."""
import concurrent.futures as futures
import json
from pathlib import Path
from urllib.request import urlopen

LEFT='0a7d702ba75db81ba09de7600adeefcd637588c1'
RIGHT='d8a83e95f2784780115951f4e26343f0de305676'
MANIFEST='d6688059aef3c856f3b6b372d318e895600049f2'
SOURCE='https://raw.githubusercontent.com/mrubinst/openai-erh-lean-check/'+MANIFEST+'/erh.modules'
OUTPUT=Path('erh-384-recheck.json')
def get(url):
    with urlopen(url,timeout=30) as r:
        return r.read()
def read_tree(sha,recursive=False):
    url='https://api.github.com/repos/openai/math/git/trees/'+sha
    result=json.loads(get(url+('?recursive=1' if recursive else '')))
    assert not result['truncated']
    return {row['path']:row['sha'] for row in result['tree']}
paths=['lean/'+s.replace('.','/')+'.lean' for s in get(SOURCE).decode().splitlines()]+['lean/docs/384.md','lean/lean-toolchain','lean/lake-manifest.json','lean/lakefile.lean']
assert len(set(paths))==len(paths)==1087
cache={}
def pair(a,b,recursive):
    with futures.ThreadPoolExecutor(max_workers=2) as pool:
        missing=[id for id in {a,b} if (id,recursive) not in cache]
        for sha,tree in zip(missing,pool.map(lambda h:read_tree(h,recursive),missing)):
            cache[sha,recursive]=tree
    return cache[a,recursive],cache[b,recursive]
def descend(left,right,names,prefix=''):
    recursive=prefix in ('lean/ComparatorChallenges/','lean/docs/','lean/OAI/NumberTheory/ExtendedRiemannHypothesis/','lean/OAI/NumberTheory/Transcendence/','lean/OAI/LinearAlgebra/','lean/OAI/Probability/','lean/OAI/Analysis/AffineBernstein/')
    a,b=pair(left,right,recursive)
    for pr in sorted(set(names if recursive else [p.split('/')[0] for p in names])):
        if recursive or pr in names:
            yield dict(path=prefix+pr,before=a[pr],after=b[pr])
        else:
            group=[p[len(pr)+1:] for p in names if p.startswith(pr+'/')]
            yield from descend(a[pr],b[pr],group,prefix+pr+'/')
rows=list(descend(LEFT,RIGHT,paths))
assert sorted(paths)==sorted(x['path'] for x in rows)
OUTPUT.write_text(json.dumps(dict(before=LEFT,after=RIGHT,source=SOURCE,files=rows),indent=2)+'\n')
print(len(rows),'checked;',sum(x['before']!=x['after'] for x in rows),'changed')
