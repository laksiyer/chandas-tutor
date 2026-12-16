from scan_vavilla import *
# Search all continuous halves; true boundary must land between syllables (and cannot split a guru),
# allow short-final rise for each quarter, not consonant-cluster relaxation.
patterns={'वैतालीयम्':([14,16],'GLGLG'),'औपच्छन्दसिकम्':([16,18],'GLGLGG'),'आपातलिका':([14,16],'GLLGG')}
for r in records:
 if len(r['halves'])!=2:continue
 for name,(ns,cad) in patterns.items():
  halfopts=[]
  for a in r['scans']:
   w=[x['w'] for x in a]; opts=[]
   for j in range(1,len(w)):
    for first in (w[:j],w[:j-1]+[2]) if w[j-1]==1 else (w[:j],):
     for second in (w[j:],w[j:-1]+[2]) if w[-1]==1 else (w[j:],):
      if [sum(first),sum(second)]!=ns:continue
      p=[''.join('G' if x==2 else 'L' for x in z) for z in (first,second)]
      if all(z.endswith(cad) for z in p) and 'LLLLLL' not in p[1][:-len(cad)]:opts.append((j,p))
   halfopts.append(opts)
  if all(halfopts):print(r['id'],r['label'],name,halfopts)
