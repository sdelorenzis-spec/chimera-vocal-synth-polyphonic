// Motore a battiti: la nota estranea sul battito costa secondo come si muove (pesi imparati)
import * as H from './armonia.mjs';
const {S,id,root,qual,toni,pesi}=H;
export const forza=(k,bb)=>{const b=((k%bb)+bb)%bb;return b===0?0:bb===4&&b===2?1:2};
export const tab=(k,bb)=>bb===3?forza(k,3)===0?3:((k%3)+3)%3===1?4:5:forza(k,bb); // il 3/4 ha le sue tabelle
export function moti(note){return note.map((x,i)=>{let j=i+1;while(j<note.length&&note[j].pitch===x.pitch)j++;const m=j<note.length?note[j].pitch-x.pitch:99;return m===99?'fine':m<0&&m>=-2?'giu':m===1?'semi':m===2?'su':'salta'})}
export const cls=(x,mv,bb)=>(x.dur>=1-1e-6?'L':'B')+(forza(Math.round(x.start),bb)<2?'F':'D')+mv;
export function prepara(note,n,bb,off=0,legate=true,altre=[]){const mv=moti(note),ob=pesi(note,1,n),at=[...Array(n)].map(()=>[]);note.forEach((x,i)=>{if(Math.abs(x.start-Math.round(x.start))<1e-6&&x.start<n)at[Math.round(x.start)].push([((x.pitch%12)+12)%12,cls({...x,start:x.start+off},mv[i],bb)])});// nota legata oltre un battito forte: vale come nota forte (e' un ritardo se poi scende di grado)
  if(legate)note.forEach((x,i)=>{for(let k=Math.floor(x.start+1e-6)+1;k<x.start+x.dur-1e-6&&k<n;k++)if(forza(k+off,bb)<2)at[k].push([((x.pitch%12)+12)%12,'LF'+mv[i]])});
  if(altre.length)pesi(altre,1,n).forEach((w,k)=>w.forEach((x,i)=>ob[k][i]+=.6*x));
  return{ob,at,n,bb}}
export function percorso(m,D,{pos=k=>k,lam=1,cambio=0,scalaE=.5,finale=null,colore=0,modo='maj',vincolo=null,nuovo=0,sentiti=null,dove=null,fissi=null}={}){
  const{ob,at,n,bb}=D,sec=H.secondarie(modo),scala=modo==='maj'?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10,11],G=Array(S).fill(null);sec.forEach(c=>G[c]=(root(c)+5)%12);
  let v=null;const bk=[];for(let k=0;k<n;k++){const f=forza(pos(k),bb);
    const e=[...Array(S)].map((_,c)=>{let s=scalaE*1.6*ob[k].reduce((a,w,i)=>a+w*m.E[c][i],0);for(const[p,t]of at[k])if(!toni(c).includes(p))s+=lam*(m.N[t]??0);if(sec.includes(c)&&(k===0||k===n-1))s-=30;if(k===n-1&&finale!==null&&c!==finale)s-=1e6;if(vincolo&&!vincolo(k,c))s-=1e6;if(fissi?.has(k)&&fissi.get(k)!==c)s-=60;return s});
    if(!v){v=e.map((y,c)=>y+m.U[c]);bk.push(null);continue}
    const nv=[],b=[];for(let c=0;c<S;c++){let bi=0,bv=-1e12;for(let q=0;q<S;q++){let z=v[q]+m.A[tab(pos(k),bb)][q][c]+(q!==c&&f===2?cambio+(fissi&&fissi.has(k)!==fissi.has(k-1)?4:0):0)+(q!==c&&nuovo&&!sentiti.has(root(c)+(c&3)%3*12)?nuovo*(typeof dove==='function'?dove(k/n):1):0);if(G[q]!==null){if(c===q)z-=.75;else z+=!(root(c)===G[q]&&scala.includes(root(c))&&(c&3)!==2)?-30:colore*2+(f<2?.5:0)}if(z>bv){bv=z;bi=q}}nv.push(bv+e[c]);b.push(bi)}v=nv;bk.push(b)}
  let c=v.indexOf(Math.max(...v));const val=v[c],o=[c];for(let k=n-1;k>0;k--){c=bk[k][c];o.unshift(c)}return{o,val}}
// arrivo = primo battito da cui suona solo la nota finale; prima ci vuole la cadenza, che copre anche il battito forte se la sua nota e' estranea alla tonica
export function proponi(m,D,{segno=null,modo='maj',...r}={}){const{ob,at,n,bb}=D,I=id(0,modo),V=id(7,'maj'),V7=id(7,'dom'),IV=id(5,modo),VI=id(modo==='maj'?9:8,modo==='maj'?'min':'maj'),pos=r.pos??(k=>k);
  let u=n-1;while(u>0&&!ob[u].some(x=>x))u--;const ult=ob[u].flatMap((x,i)=>x?[i]:[]);let arr=u;while(arr>0&&ob[arr-1].some(x=>x)&&ob[arr-1].every((x,i)=>!x||ult.includes(i)))arr--;
  let da=arr-1;if(arr>1&&forza(pos(arr-1),bb)===2){let f=arr-1;while(f>0&&forza(pos(f),bb)===2)f--;if(at[f].some(([p])=>!toni(I).includes(p)))da=f}
  const out=[];for(const f of[I,V,VI,IV]){if(!ult.some(p=>toni(f).includes(p)))continue;let b=null;const prep=f===I?[[V,V7],[IV]]:f===VI?[[V,V7,id((root(VI)+7)%12,'dom')]]:[null];
    for(const c of prep){if(c&&arr<2)c.length=c.length;const y=(r.inciso&&r.rip?.some(x=>x)?percorsoInciso:percorso)(m,D,{...r,modo,finale:f,vincolo:c&&arr>0?(k,x)=>k>=arr?x===f:k>=da?c.includes(x):true:null});if(y.val>-1e5&&(!b||y.val>b.val))b=y}
    if(b)out.push({...b,finale:f,v:b.val+(segno==='.'&&f===I?4:0)+((segno===','||segno==='?')&&f===V?4:0)-(f===I||f===V?0:2)})}
  // la nota finale non sta in nessuna chiusura prevista: il percorso migliore senza imporre l'arrivo (mai restare senza accordi)
  if(!out.length){let y=percorso(m,D,{...r,modo});if(!(y.val>-1e5))y=percorso(m,D,{...r,modo,colore:0});out.push({...y,finale:y.o.at(-1),v:y.val})}
  return out.sort((a,b)=>b.v-a.v).slice(0,2)}

// somiglianza fra due versi (0-1): quota di battiti con la stessa nota, anche trasportata (imitazione)
export function somiglianza(a,b,n){const su=(x,t)=>{let r=null;for(const y of x)if(y.start<=t+1e-6&&y.start+y.dur>t+1e-6)r=y.pitch;return r};let m=0;const c={};let tot=0;for(let t=0;t<n;t+=.5){const p=su(a,t),q=su(b,t);if(p===null&&q===null)continue;tot++;if(p!==null&&q!==null){c[p-q]=(c[p-q]||0)+1;m=Math.max(m,c[p-q])}}return tot?m/tot:0}
export const chiave=c=>root(c)+(c&3)%3*12; // Sol e Sol7 contano come lo stesso accordo
// armonizza un canto intero verso per verso: il verso diverso dai precedenti cerca accordi nuovi nella seconda meta'
export function canto(m,versi,bb,{soglia=.6,nuovo=1,...r}={}){const sentiti=new Set(),fatti=[];return versi.map(({note,n,segno,off=0,altre=[],fissi=null},i)=>{const sim=i?Math.max(...fatti.map(f=>f.n===n?somiglianza(note,f.note,n):somiglianza(note,f.note,Math.min(n,f.n)))):1,diverso=i>0&&sim<soglia;
  const fa=fissi=>proponi(m,prepara(note,n,bb,off,true,altre),{segno,fissi,pos:k=>k+off,rip:incisi(note,n,r.per||bb,off),...r,...(diverso&&nuovo?{nuovo,sentiti:new Set(sentiti),dove:(z=>x=>x>=z-1e-6?1:-1)((q=>q<0?.5:q/n)(incisi(note,n,r.per||bb,off).findIndex(x=>x)))}:{})}),p0=fa(null),ok=x=>[...fissi].every(([k,c])=>!(k in x.o)||root(x.o[k])===root(c)),pc=fissi&&!p0.every(ok)?fa(fissi):null,p=pc?p0.map((x,j)=>ok(x)?x:pc[j]).filter(Boolean):p0; /* gli accordi fissati vincolano solo le proposte che non li hanno gia' */
  p[0]?.o.forEach(c=>sentiti.add(chiave(c)));fatti.push({note,n});return{sim,diverso,p}})}
// INCISO: battute (allineate alla stanghetta) che ripetono la precedente: stesso ritmo, altezze uguali salvo al massimo una
export function incisi(note,n,bb,off=0){const at=b=>note.filter(x=>x.start+off>=b*bb-1e-6&&x.start+off<(b+1)*bb-1e-6).map(x=>[x.pitch,x.start+off-b*bb]);
  const rip=Array(n).fill(0);for(let b=Math.floor(off/bb)+1;b*bb<off+n;b++){const A=at(b-1),C=at(b);if((b-1)*bb<off-1e-6||A.length<3||C.length<3)continue;
    const chi=new Map(A.map(([p,t])=>[t.toFixed(2),p])),comuni=C.filter(([p,t])=>chi.get(t.toFixed(2))===p).length;
    if(comuni>=Math.max(A.length,C.length)-1&&comuni>=3)for(let k=0;k<bb;k++){const j=b*bb+k-off;if(j<n&&j-bb>=0)rip[j]=1+rip[j-bb]}}return rip}
// come percorso, ma con memoria: quando l'inciso torna, lo stesso accordo di una battuta prima costa "inciso"
export function percorsoInciso(m,D,{pos=k=>k,lam=1,cambio=0,scalaE=.5,finale=null,colore=0,modo='maj',vincolo=null,nuovo=0,sentiti=null,dove=null,inciso=0,rip=null,linea=0,per=0,fissi=null}={}){
  const{ob,at,n,bb}=D,sec=H.secondarie(modo),scala=modo==='maj'?[0,2,4,5,7,9,11]:[0,2,3,5,7,8,10,11],G=Array(S).fill(null);sec.forEach(c=>G[c]=(root(c)+5)%12);per=per||bb;
  let st=null;for(let k=0;k<n;k++){const f=forza(pos(k),bb);
    const e=[...Array(S)].map((_,c)=>{let s=scalaE*1.6*ob[k].reduce((a,w,i)=>a+w*m.E[c][i],0);for(const[p,t]of at[k])if(!toni(c).includes(p))s+=lam*(m.N[t]??0);if(sec.includes(c)&&(k===0||k===n-1))s-=30;if(k===n-1&&finale!==null&&c!==finale)s-=1e6;if(vincolo&&!vincolo(k,c))s-=1e6;if(fissi?.has(k)&&fissi.get(k)!==c)s-=60;return s});
    if(!st){st=e.map((y,c)=>[{v:y+m.U[c],o:[c]}]);continue}
    const nv=[];for(let c=0;c<S;c++){const L=[];for(let q=0;q<S;q++){let z=m.A[tab(pos(k),bb)][q][c]+(q!==c&&f===2?cambio+(fissi&&fissi.has(k)!==fissi.has(k-1)?4:0):0)+(q!==c&&nuovo&&!sentiti.has(chiave(c))?nuovo*(dove?dove(k/n):1):0);
        if(G[q]!==null){if(c===q)z-=.75;else z+=!(root(c)===G[q]&&scala.includes(root(c))&&(c&3)!==2)?-30:colore*2+(f<2?.5:0)}
        for(const h of st[q])L.push([h.v+z+e[c]-(rip?.[k]&&giro(h.o,k,rip[k],per,c)?inciso:0)+(linea&&rip?.[k]&&((pos(k)%per)+per)%per===0&&discesa(h.o,k,rip[k],per,c)?linea:0),h])}
      L.sort((a,b)=>b[0]-a[0]);const visti=new Set(),R=[];for(const[v,h]of L){const s=h.o.slice(-(3*per-1)).join();if(visti.has(s))continue;visti.add(s);R.push({v,o:[...h.o,c]});if(R.length>=20)break}nv.push(R)}st=nv}
  const b=st.flat().reduce((a,x)=>x.v>a.v?x:a);return{o:b.o,val:b.v}}
// l'accordo c e' gia' stato usato, nello stesso posto della battuta, in una delle volte precedenti dell'inciso?
function giro(o,k,volte,bb,c){for(let j=1;j<=volte;j++)if(chiave(o[k-j*bb])===chiave(c))return true;return false}
// BASSO CHE SCENDE: sotto l'inciso ripetuto, sui primi battiti, esiste una linea di basso che scende sempre di grado? (niente quinta al basso, salvo nelle settime)
const bassi=c=>toni(c).filter((_,i)=>i!==2||(c&3)===3);
export function discesa(o,k,volte,bb,c){const S=[];for(let j=volte;j>0;j--)S.push(o[k-j*bb]);S.push(c);let L=[[root(S[0])]]; /* si parte dallo stato fondamentale */ for(let i=1;i<S.length;i++)L=L.flatMap(l=>bassi(S[i]).filter(b=>{const d=(l.at(-1)-b+12)%12;return d===1||d===2}).map(b=>[...l,b]));
  return L.sort((a,b)=>S.reduce((s,x,i)=>s+(b[i]===root(x))-(a[i]===root(x)),0))[0]??null}
// linea cromatica interna: accordo maggiore la cui terza scende di tono sull'accordo seguente -> sull'ultimo battito diventa minore (si, si bemolle, la)
export function cromatica(o,D,rip,off=0,per=0){const x=[...o],{n,ob}=D,bb=per||D.bb;for(let k=1;k<n;k++)if(rip[k]&&(k+off)%bb===0&&k>=2){const a=o[k-1],q=a&3;if((q===0||q===3)&&k>=bb&&o.slice(k-bb,k).every(c=>c===a)){ /* solo se l'accordo ha riempito la battuta */ const t=(root(a)+4)%12;if(toni(o[k]).includes((t+10)%12)&&!ob[k-1][t]&&toni(H.id(root(a),'min')).some(p=>ob[k-1][p]))x[k-1]=H.id(root(a),'min')}}return x}
