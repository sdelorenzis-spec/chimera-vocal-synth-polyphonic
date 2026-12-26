import re,glob,json,hashlib
from fractions import Fraction as F
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}; SH='FCGDAEB'; FL='BEADGCF'
MAJ={'C':0,'G':1,'D':2,'A':3,'E':4,'B':5,'F#':6,'F':-1,'Bb':-2,'Eb':-3,'Ab':-4,'Db':-5}
def key(k):
    m=re.match(r'\s*([A-G][b#]?)\s*(\w*)',k); 
    if not m: return None
    t,mo=m.group(1),m.group(2).lower()[:3]; pc=(PC[t[0]]+(t[1:]=='#')-(t[1:]=='b'))%12
    off={'':0,'maj':0,'m':-3,'min':-3,'dor':-2,'mix':-1}.get(mo)
    if off is None or t not in MAJ: return None
    n=MAJ[t]+off; a={x:0 for x in 'ABCDEFG'}
    for i in range(abs(n)): a[(SH if n>0 else FL)[i]]=1 if n>0 else -1
    return pc,('min' if mo in('m','min','dor') else 'maj'),a
def chord(c):
    m=re.match(r'([A-G])([b#]?)(m(?!aj)|dim|o)?(7)?',c)
    if not m: return None
    r=(PC[m.group(1)]+(m.group(2)=='#')-(m.group(2)=='b'))%12
    return r,("min" if m.group(3)=="m" else "dim" if m.group(3) else "dom" if m.group(4) else "maj"),bool(m.group(4))
TOK=re.compile(r'"([^"]*)"|\{[^}]*\}|(\|:|:\||::|\|\||\|\]|\[\||\|)|\[([12])|\((\d)|([\^_=]*)([A-Ga-gzx])([,\']*)(\d*(?:/+\d*)?)([<>]*)|(-)|.')
def ln(s):
    if not s: return F(1)
    m=re.match(r'(\d*)(/*)(\d*)',s); a=int(m.group(1) or 1)
    return F(a) if not m.group(2) else F(a,int(m.group(3)) if m.group(3) else 2**len(m.group(2)))
out=[]
for f in sorted(glob.glob('nottingham-dataset/ABC_cleaned/*.abc')):
    for tune in re.split(r'\n(?=X:)',open(f,encoding='latin1').read()):
        H=dict(re.findall(r'^([TMLK]):\s*(.*)$',tune,re.M)[::-1]); k=key(H.get('K','')); M=H.get('M','')
        if not k or M not in('4/4','2/2','C','2/4','3/4','6/8','C|'): continue
        num,den=(4,4) if M in('C','C|') else map(int,M.split('/')); bb=F(num*4,den); L=F(H.get('L','1/8').strip())*4
        ton,mo,sig=k; body='\n'.join(l for l in tune.split('\n') if not re.match(r'^(\w:|%|\s*$)',l)); body=re.sub(r'%.*','',body).replace('\\\n','').replace('\n',' ')
        body=re.sub(r'\[([A-Ga-g][^\]12]*)\]',lambda m:re.findall(r"[\^_=]*[A-Ga-g][,']*",m.group(1))[-1],body)
        secs=[[]]; bar={'n':[],'c':[]}; t=F(0); acc={}; tup=0; carry=F(1); tie=False
        def close(new):
            global bar,t,acc
            if bar['n'] or t>0: bar['len']=t; secs[-1].append(bar)
            bar={'n':[],'c':[]}; t=F(0); acc={}
            if new and secs[-1]: secs.append([])
        for m in TOK.finditer(body):
            if m.group(1) is not None:
                c=chord(m.group(1)); c and bar['c'].append((t,c))
            elif m.group(2): close(m.group(2)!='|')
            elif m.group(4): tup=int(m.group(4)) if m.group(4)=='3' else 0
            elif m.group(6):
                a,l,o,d,br=m.group(5),m.group(6),m.group(7),ln(m.group(8))*L*carry,m.group(9); carry=F(1)
                if tup: d*=F(2,3); tup-=1
                if br: x=F(1,2**len(br)); d*=(2-x) if br[0]=='>' else x; carry=x if br[0]=='>' else 2-x
                if l not in 'zx':
                    u=l.upper(); z=(u,l.islower(),o)
                    if a: acc[z]=a.count('^')-a.count('_')
                    p=60+PC[u]+12*l.islower()+12*o.count("'")-12*o.count(',')+acc.get(z,sig[u]); bar['n'].append((p,t,d))
                t+=d
        close(False)
        S=[]; last=None
        for s in secs:
            N=[];C=[];ok=True
            if s and s[0]['len']<bb and len(s)>1: st=[bb-s[0]['len']]
            else: st=[0]
            for i,b in enumerate(s):
                if b['len']>bb: ok=False;break
                o=i*bb+(st[0] if i==0 else 0); N+=[(p,float(o+a),float(d)) for p,a,d in b['n']]; C+=[(float(o+a),c) for a,c in b['c']]
            if ok and len(s)>=4 and C: S.append({'pick':bool(st[0]),'bars':len(s),'n':N,'c':C})
        if S: out.append({'t':H.get('T','?').strip(),'ton':ton,'modo':mo,'bb':float(bb),'S':S,'test':int(hashlib.md5(H.get('T','').strip().lower().encode()).hexdigest(),16)%5==0})
json.dump(out,open('nott.json','w')); print(len(out),'brani',sum(len(x['S']) for x in out),'sezioni; minori',sum(x['modo']=='min' for x in out),'test',sum(x['test'] for x in out)); print(out[0]['t'],out[0]['S'][0]['n'][:8],out[0]['S'][0]['c'][:5])
