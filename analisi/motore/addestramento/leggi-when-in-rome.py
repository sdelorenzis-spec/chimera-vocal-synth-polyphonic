import re,glob,json,collections,hashlib,zipfile,xml.etree.ElementTree as ET
MAJD=[0,2,4,5,7,9,11]; NUM={'i':0,'ii':1,'iii':2,'iv':3,'v':4,'vi':5,'vii':6}
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def grado(f,minore):
    m=re.match(r'([#b]*)([ivIV]+)(o|ø|%|\+|d)?(\d+)?',f)
    if f.startswith('Cad'): return 0,('min' if minore else 'maj'),2,False
    if f.startswith('N'): return 1,'maj',1 if '6' in f else 0,False
    if not m or m.group(2).lower() not in NUM: return None
    a,r,q,fig=m.groups(); d=NUM[r.lower()]; up=r.isupper(); fig=fig or ''
    base=MAJD[d]
    if minore:
        if d==2: base=3
        elif d==5: base=8 if up else 9
        elif d==6: base=10 if up else 11
    root=(base+(a.count('#')-a.count('b') if not(minore and d==6 and a=='#') else 0))%12
    inv={'':0,'5':0,'53':0,'7':0,'9':0,'6':1,'63':1,'65':1,'64':2,'43':2,'42':3,'2':3,'643':2,'642':3,'653':1}.get(fig)
    if inv is None: return None
    set7=fig in('7','65','43','42','2','9','643','642','653'); ql='dim' if q in('o','ø','%') else ('maj' if up else 'min')
    if set7 and ql=='maj' and d==4: ql='dom'
    return root,ql,inv,set7
def accordo(f,minore):
    f=re.sub(r'\[.*?\]|\(.*?\)','',f); 
    if '/' in f.replace('/o','ø'):
        a,*t=f.replace('/o','ø').split('/')
        try: tg=grado(re.sub(r'\d','',t[-1]),minore)
        except: return None
        if not tg or len(t)>1: return None
        x=grado(a,tg[1] in('min','dim'))
        if not x: return None
        r,q,i,s=x; 
        if q=='maj' and a.lstrip('#b').startswith('V') and not a.startswith('VI'): q='dom'
        return (r+tg[0])%12,q,i,s,tg[0]
    x=grado(f,minore); return x and (*x,None)
NB={'4/4':4,'2/4':2,'3/4':3,'6/8':2,'3/8':1,'2/2':2,'12/8':4,'9/8':3,'C':4,'3/2':3,'4/2':4,'6/4':2,'4/8':2}
def leggi(path):
    key=None; nb=4; ts='4/4'; ev=[]
    for l in open(path,encoding='utf-8',errors='replace'):
        m=re.match(r'Time Signature:\s*(\S+)',l)
        if m: ts=m.group(1); nb=NB.get(ts,4); continue
        m=re.match(r'm(\d+)(?:var\d+|[a-z])?\s+(.*)',l)
        if not m or '=' in l[:20]: continue
        mm=int(m.group(1)); b=1.0
        for x in m.group(2).split():
            q0=re.match(r'b(\d+(?:\.\d+)?)[\d.]*$',x)
            if q0: b=float(q0.group(1)); continue
            k=re.match(r'^([A-Ga-g])([#b-]?):$',x)
            if k: key=((PC[k.group(1).upper()]+(k.group(2)=='#')-(k.group(2) in('b','-') and k.group(2)!=''))%12,k.group(1).islower()); continue
            if key is None or x in('||:',':||','||'): continue
            a=accordo(x,key[1])
            ev.append((mm,min(.999,max(0,(b-1)/nb)),key,a,x,ts))
    return ev
def melodia(mxl):
    z=zipfile.ZipFile(mxl); n=[x for x in z.namelist() if x.endswith('.xml') and 'META' not in x][0]; r=ET.fromstring(z.read(n))
    for p in r.findall('part'):
        if p.find('.//lyric') is None: continue
        out={}; div=1; bt=4
        for me in p.findall('measure'):
            t=0; N=[]; 
            for e in me:
                if e.tag=='attributes':
                    d=e.find('divisions'); div=int(d.text) if d is not None else div; tm=e.find('time')
                    if tm is not None: bt=int(tm.find('beats').text)*4/int(tm.find('beat-type').text)
                elif e.tag=='backup': t-=int(e.find('duration').text)
                elif e.tag=='forward': t+=int(e.find('duration').text)
                elif e.tag=='note':
                    if e.find('grace') is not None: continue
                    du=int(e.find('duration').text); ch=e.find('chord') is not None
                    pi=e.find('pitch')
                    if pi is not None and not ch and (e.findtext('voice') or '1')=='1':
                        al=pi.find('alter'); N.append((60-48+12*int(pi.findtext('octave'))+PC[pi.findtext('step')]+(int(float(al.text)) if al is not None else 0),t/div,du/div))
                    if not ch: t+=du
            L=t/div
            try: k=int(me.get('number'))
            except: continue
            sh=bt-L if k==0 and L<bt else 0
            out.setdefault(k,(bt,[(a,(b+sh)/bt,c/bt) for a,b,c in N]))
        return out
if __name__=='__main__':
    inv=collections.defaultdict(collections.Counter); six=collections.Counter(); bm=collections.Counter(); tot=0; rep=collections.Counter(); sq=[]; bad=0
    for f in sorted(glob.glob('When-in-Rome/Corpus/**/analysis.txt',recursive=True)):
        ev=leggi(f); g=f.split('/')[2]; te=int(hashlib.md5(f.encode()).hexdigest(),16)%5==0; p=None; run=[]
        for i,(m,b,k,a,x,ts) in enumerate(ev):
            if a is None: bad+=1; p=None; run and sq.append((g,te,run)); run=[]; continue
            r,q,iv,s7,tg=a; tot+=1
            bass=(r+{'maj':[0,4,7,11],'dom':[0,4,7,10],'min':[0,3,7,10],'dim':[0,3,6,9]}[q][iv]+k[0])%12
            if p and p[0]!=k: run and sq.append((g,te,run)); run=[]
            if p and p[0]==k and not te:
                inv[f'{r}{q}'][iv]+=1; bm[min((bass-p[2])%12,(p[2]-bass)%12)]+=1
                if p[3]==(r,q): rep['stesso rivolto' if p[4]==iv else 'cambia']+=1
            if iv==2 and not s7:
                nx=ev[i+1][3] if i+1<len(ev) else None
                nb_=nx and nx[0]==7 and nx[1] in('maj','dom') and nx[2]==0
                six['cadenziale (I46 seguito da V)' if r==0 and nb_ else 'altro']+=1
            run.append([r,q,iv,m+b,int(k[1]),-1 if tg is None else tg]); p=(k,None,bass,(r,q),iv)
        run and sq.append((g,te,run))
    print('accordi',tot,'non letti',bad,'| 4-6:',sum(six.values()),dict(six)); n=sum(bm.values()); print('moto del basso (semitoni, %):',{i:round(100*bm[i]/n,1) for i in range(7)}); print('accordo ripetuto:',dict(rep))
    for k,n in (('0maj','I'),('0min','i'),('2min','II'),('5maj','IV'),('7maj','V'),('7dom','V7'),('9min','VI'),('0dom','V7/IV'),('2dom','V7/V'),('9dom','V7/II'),('4dom','V7/VI')):
        t=sum(inv[k].values()); print(n.ljust(6),t,{['fond.','1°','2°','3°'][i]:f'{100*inv[k][i]/t:.0f}%' for i in range(4)})
    json.dump(sq,open('wir.json','w')); json.dump({k:[v[i] for i in range(4)] for k,v in inv.items()},open('inv.json','w'))
    L=[]
    for f in sorted(glob.glob('When-in-Rome/Corpus/OpenScore-LiederCorpus/**/analysis.txt',recursive=True)):
        try: M=melodia(f.replace('analysis.txt','score.mxl'))
        except Exception as e: continue
        if M: L.append({'f':f.split('/')[3]+' '+f.split('/')[5],'M':{str(k):v for k,v in M.items()},'ev':[[m,b,k[0],int(k[1]),*(a if a else (None,)*5)] for m,b,k,a,x,ts in leggi(f)]})
    json.dump(L,open('lieder.json','w')); print('Lieder con melodia:',len(L),L[0]['f'],list(L[0]['M'].items())[5:7])
