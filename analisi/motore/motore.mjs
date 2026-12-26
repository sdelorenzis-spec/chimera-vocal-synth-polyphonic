// Dal progetto CHIMERA agli accordi: metro, tonalita', versi, proposte, basso e arpeggio
import * as H from './armonia.mjs';import * as B from './battiti.mjs';
export const QN={maj:'maj',min:'min',dim:'dim',dom:'7'};
export const nomeAcc=(c,ton)=>H.NOMI[(H.root(c)+ton)%12]+['','m','°','7'][c&3];
export function metro(m){const barQ=m.num*4/m.den,comp=m.den===8&&m.num%3===0&&m.num>3,bq=comp?1.5:m.den===8&&m.num===3?.5:4/m.den,appQ=m.den===8?(m.num===6?1.5:.5):1;return{barQ,bq,bb:Math.round(barQ/bq),comp,appB:Math.round(barQ/appQ),appQ}}
export function tonalita(note){const w=Array(12).fill(0);note.forEach(n=>w[((n.pitch%12)+12)%12]+=n.dur);const u=note.reduce((a,b)=>b.start+b.dur>=a.start+a.dur?b:a);w[u.pitch%12]+=note.reduce((s,n)=>s+n.dur,0)*.12;
  const K={maj:[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],min:[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17]},c=(a,b)=>{const x=a.reduce((s,v)=>s+v)/12,y=b.reduce((s,v)=>s+v)/12;let n=0,p=0,q=0;a.forEach((v,i)=>{n+=(v-x)*(b[i]-y);p+=(v-x)**2;q+=(b[i]-y)**2});return n/Math.sqrt(p*q||1)};
  let best=null;for(const modo of['maj','min'])for(let t=0;t<12;t++){const v=c(w.map((_,i)=>w[(i+t)%12]),K[modo]);if(!best||v>best.v)best={v,ton:t,modo}}
  // terza minore e maggiore insieme (cromatismi): decide quella che si sente per prima
  const pr=i=>note.reduce((s,n)=>(n.pitch-best.ton+120)%12===i?Math.min(s,n.start):s,1e9);if(pr(3)<1e9&&pr(4)<1e9)best.modo=pr(3)<pr(4)?'min':'maj';return best}
// versi: [{da,a,segno}] in quarti. st = 2 se ogni battito e' lento
export function proposte(M,note,versi,mt,{ton,modo,st=1,colore=1,cambiaInciso=true}){const u=mt.bq/st,tb=mt.bb*st,bb=st===1?(mt.bb):(mt.bb%2===0||mt.bb===2?4:2),per=tb;
  const V=versi.map(v=>{const da=Math.round(v.da/u),n=Math.round((v.a-v.da)/u);return{segno:v.segno||null,off:da,n,fissi:v.fissi?.length?new Map(v.fissi):null,altre:(v.altre||[]).map(x=>({pitch:x.pitch-ton+120,start:(x.start-v.da)/u,dur:x.dur/u})),note:note.filter(x=>x.start>=v.da-1e-6&&x.start<v.a-1e-6).map(x=>({pitch:x.pitch-ton+120,start:(x.start-v.da)/u,dur:Math.min(x.dur,v.a-x.start)/u})).sort((a,b)=>a.start-b.start)}});
  const conf=[['Semplice','popolare',{lam:1,cambio:mt.bb===3?0:2,colore:0,nuovo:0,inciso:0}],['Colorata','classico',{lam:1,cambio:st===2||mt.bb===3?0:2,colore,nuovo:1,inciso:cambiaInciso?1:0,linea:cambiaInciso?2:0}]],out=V.map(()=>[]);
  const pieni=V.map((v,i)=>i).filter(i=>V[i].note.length);
  for(const[nome,stile,op]of conf){const R=B.canto(M[stile][modo],pieni.map(i=>V[i]),bb,{modo,per,...op});R.forEach((x,j)=>{const i=pieni[j],v=V[i],rip=B.incisi(v.note,v.n,per,v.off);let P=x.p;if(P.length>1)P=P.filter((p,z)=>z===0||H.root(p.finale)!==5);
    P.forEach((p,z)=>{let o=p.o,pc={},int={};if(op.inciso){const e=rip.reduce((a,y,k)=>y&&(k+v.off)%per===0?k:a,-1);if(e>=0){const l=B.discesa(o,e,rip[e],per,o[e]);if(l){l.forEach((q,w)=>pc[e-(l.length-1-w)*per]=q);const D=B.prepara(v.note,v.n,bb,v.off);o=B.cromatica(o,D,rip,v.off,per)}}}
      if(!out[i].some(y=>y.o.join()===o.join()))out[i].push({nome:nome+(z?' 2':''),o,pc,finale:p.finale,diverso:x.diverso,incisi:rip.some(y=>y)})})})}
  return{prop:out,V,u,per}}
// scelta per verso -> blocchi (locks) dell'app
export function blocchi(R,V,scelte,u,per,mt,{ton}){const seqs=[],tot=[];V.forEach((v,i)=>{const s=scelte[i];if(!s)return;const q=[];s.o.forEach((c,k)=>{const l=q.at(-1);if(l&&l.c===c&&s.pc[k]===undefined)l.a=v.off+k+1;else q.push({c,da:v.off+k,a:v.off+k+1,inizio:k===0,...(s.pc[k]!==undefined?{pc:s.pc[k]}:{})})});q.at(-1).cad=true;if(q.length>1&&H.root(q.at(-2).c)===7&&q.at(-2).pc===undefined)q.at(-2).cad=true;seqs.push(q)});
  const seq=seqs.flat();if(!seq.length)return{};const b=seqs.flatMap(q=>H.rivolti(q,{...R,kB:2},{tonica:ton})),v3=H.voci(seq,b,{tonica:ton}),acc=new Map(),nt=[];
  const passo=.5;seq.forEach((s,i)=>{for(let k=s.da;k<s.a;k++)acc.set(k,s.c);const da=s.da*u,a=s.a*u,p=[b[i].p,...v3[i]],lung=mt.barQ;
    if(a-da<=1+1e-6&&!mt.comp){nt.push([p[0],da,a-da],[p[1],da+(a-da)/2,(a-da)/2],[p[3]??p[2],da+(a-da)/2,(a-da)/2]);return}
    let j=0;for(let t=da;t<a-1e-6;t+=passo){if(Math.abs(t/lung-Math.round(t/lung))<1e-6||(mt.comp&&Math.abs(t/1.5-Math.round(t/1.5))<1e-6&&Math.abs(t-da)<1e-6))j=0;const n=mt.comp?[p[0],p[1],p[2],p[3]??p[2],p[2],p[1]]:p;nt.push([n[j%n.length],t,Math.min(passo,a-t)]);j++}});
  const locks={},kk=[...acc.keys()],b0=Math.floor(Math.min(...kk)*u/mt.barQ+1e-6),b1=Math.ceil((Math.max(...kk)+1)*u/mt.barQ-1e-6);
  for(let q=b0;q<b1;q++){const c=[];for(let z=0;z<mt.appB;z++){const k=Math.floor((q*mt.barQ+z*mt.appQ)/u+1e-6);let x=acc.get(k);if(x===undefined){const d=kk.reduce((a,y)=>Math.abs(y-k)<Math.abs(a-k)?y:a);x=acc.get(d)}c.push({root:(H.root(x)+ton)%12,q:QN[H.qual(x)]})}
    locks[q]={q:mt.barQ,c,n:nt.filter(x=>x[1]>=q*mt.barQ-1e-6&&x[1]<(q+1)*mt.barQ-1e-6).map(([p,t,d])=>[p,+(t-q*mt.barQ).toFixed(4),+Math.min(d,(q+1)*mt.barQ-t).toFixed(4)])}}
  return locks}
