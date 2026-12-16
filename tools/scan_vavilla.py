import re, pathlib, unicodedata as U, json, collections, sys
src=pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
head=src.split('## पीठिका\n',1)[1].split('## Footnotes',1)[0]; head='## पीठिका\n'+head
notes=dict(re.findall(r'^\[\^(\d+)\]: (.*)$',src,re.M))
V='अआइईउऊऋॠऌॡएऐओऔ'; S='ािीुूृॄॢॣेैोौ'; long='आईऊॠॡएऐओऔाीूॄॣेैोौ'; C='कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसहळ'
def clean(t): return re.sub(r'\[\^\d+\]','',t)
def norm(t):return ''.join(c for c in U.normalize('NFC',t) if '\u0900'<=c<='\u097f' and not c.isdigit() and c not in '।॥')
def scan(t):
    t=U.normalize('NFC',t); phon=[]
    for i,c in enumerate(t):
        if c in C:
            phon.append(('C',c,i))
            n=t[i+1:i+2]
            if n not in list(S+'़्'):phon.append(('V','अ',i))
        elif c in V+S:phon.append(('V',c,i))
        elif c in 'ंःँ':phon.append(('X',c,i))
    vi=[i for i,p in enumerate(phon) if p[0]=='V']; out=[]
    for j,k in enumerate(vi):
        p=phon[k]; nxt=vi[j+1] if j+1<len(vi) else len(phon); tail=phon[k+1:nxt]; cs=sum(x[0]=='C' for x in tail); x=any(x[0]=='X' for x in tail); reason='long' if p[1] in long else 'anusvara/visarga' if x else 'cluster' if cs>=2 else 'final consonant' if j==len(vi)-1 and cs else 'short'; out.append({'w':2 if reason!='short' else 1,'reason':reason,'pos':p[2]})
    return out

def group(w, sizes):
    p=0; gs=[]
    for n in sizes:
        a=[]
        while p<len(w) and sum(a)<n:a.append(w[p]);p+=1
        if sum(a)!=n:return None
        gs.append(''.join('G' if x==2 else 'L' for x in a))
    return gs if p==len(w) else None
sizes={30:[4]*7+[2],27:[4]*5+[1,4,2],32:[4]*7+[2,2]}
def arya(w,n):
    g=group(w,sizes[n]); issues=[]
    if g is None:return None,['group boundary']
    if any(g[i]=='LGL' for i in (0,2,4,6)):issues.append('jagana in odd group')
    if n!=27 and g[5] not in ('LGL','LLLL'):issues.append('sixth group')
    if n==27 and g[5]!='L':issues.append('sixth group')
    return g,issues

def variants(a):
    w=[x['w'] for x in a]; return [w,w[:-1]+[2]] if w and w[-1]==1 else [w]
family={(30,30):'गीतिः',(30,27):'आर्या',(27,27):'उपगीतिः',(27,30):'उद्गीतिः',(32,32):'आर्यागीतिः'}
records=[]; chapter='पीठिका'; ch=0
for m in re.finditer(r'^## (.+)$|((?:^> .*\n)+)\s*\^v-(\d+)',head,re.M):
    if m[1]:
        chapter=m[1];ch+=int('पाख्यान' in chapter);continue
    raw=m[2]; id=int(m[3]); label=re.search(r'`\[([^\]]+)\]`',raw)
    if not label:print('missing label',id);continue
    label=label[1]; nums=re.findall(r'॥\s*([०-९]+)\s*॥',raw); printed=nums[-1] if nums else None
    txt=re.sub(r'`\[[^\]]+\]`','',raw); txt=re.sub(r'॥\s*[०-९]+\s*॥','॥',txt); txt=re.sub(r'^> ','',txt,flags=re.M); txt=clean(txt).strip(); lines=[re.sub(r'[^\u0900-\u097f\s]','',x).strip() for x in re.split(r'[।॥\n]+',txt)];lines=[x for x in lines if x];
    # source wraps 2 or 4 lines; combine to halves
    if len(lines)==2:halves=lines
    elif len(lines)==4:halves=[' '.join(lines[:2]),' '.join(lines[2:])]
    else:halves=[]
    scans=[scan(t) for t in halves]; matches=[]
    for a in variants(scans[0]) if scans else []:
        for b in variants(scans[1]):
            ns=(sum(a),sum(b));
            if ns in family:
                gs=[arya(w,n) for w,n in zip([a,b],ns)]
                if all(not g[1] for g in gs):matches.append({'name':family[ns],'totals':ns,'groups':[g[0] for g in gs],'weights':[a,b],'raised':[a!=[x['w'] for x in scans[0]],b!=[x['w'] for x in scans[1]]]})
    r=dict(id=id,anchor=f'v-{id:03}',chapter=chapter,ch=ch,printed=printed,label=label,raw=raw.strip(),lines=lines,halves=halves,counts=[sum(x['w'] for x in a) for a in scans],scans=scans,matches=matches,footnotes={n:notes[n] for n in re.findall(r'\[\^(\d+)\]',raw)})
    records.append(r)
if __name__=='__main__':
 print('records',len(records),collections.Counter(r['label'] for r in records));
 for r in records:
    if r['label'] in ('Gīti','Āryā','Aupacchandasika','Viyoginī','Puṣpitāgrā') or r['matches']:
        print(r['id'],r['ch'],r['printed'],r['label'],r['counts'],[(m['name'],m['raised']) for m in r['matches']],','.join(r['footnotes']),r['halves'][0][:30] if r['halves'] else '')
 if len(sys.argv)>2: pathlib.Path(sys.argv[2]).write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding="utf-8")
