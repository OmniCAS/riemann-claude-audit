"""Build local source bundles from an unpacked openai/math tree. Standard library."""
import hashlib, json, re, sys
from pathlib import Path
root=Path(sys.argv[1])
manifest=json.loads(Path('static/erh-384.json').read_text())
folder=Path('static/research')
folder.mkdir(parents=True,exist_ok=True)
modules={}
parts={}
for item in manifest['files']:
    path=item['path']
    data=(root/path).read_bytes()
    oid=hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()
    if not oid==item['before']==item['after']:
        raise ValueError(path)
    if not path.startswith(('lean/OAI/','lean/ComparatorChallenges/')): continue
    key=path.removeprefix('lean/').removesuffix('.lean').replace('/','.')
    text=data.decode()
    imports=re.findall(r'(?m)^(?:public )?(?:meta )?import (?:all )?(OAI\.[\w.]+)',text)
    part=len(modules)//40
    modules[key]=[part,text.count('\n'),imports]
    parts.setdefault(part,{})[key]=text
assert len(modules)==1083
assert all(k in modules for _,_,deps in modules.values() for k in deps)
for i, files in [*parts.items(),('index',modules)]:
    (folder/('lean-'+str(i)+'.json')).write_text(json.dumps(files,ensure_ascii=False,separators=(',',':'))+'\n')
print(len(modules),sum(v[1] for k,v in modules.items() if k.startswith('OAI.')),sum(len(v[2]) for v in modules.values()))
