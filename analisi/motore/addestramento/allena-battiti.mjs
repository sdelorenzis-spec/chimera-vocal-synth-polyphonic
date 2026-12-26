import fs from 'fs';import * as H from '../armonia.mjs';import * as B from '../battiti.mjs';
const {S,id,toni,root}=H,rd=f=>JSON.parse(fs.readFileSync(f)),old=rd('modello3.json').M,W=rd('wir.json');
const X=[];for(const T of rd('../nott.json')){if(T.bb<3)continue;for(const s of T.S){const n=s.bars*T.bb,cs=[...s.c].sort((a,b)=>a[0]-b[0]),tr=[];let c=null,i=0;for(let k=0;k<n;k++){while(i<cs.length&&cs[i][0]<=k+.25)c=cs[i++][1];tr.push(c?id(c[0]-T.ton,c[1]):-1)}
 X.push({t:T.t,bb:T.bb,test:T.test,modo:T.modo,tr,D:B.prepara(s.n.map(([p,a,d])=>({pitch:p-T.ton+120,start:a,dur:d})).sort((a,b)=>a.start-b.start),n,T.bb,0,false),off:s.pick?T.bb:0,s,T})}}
// quota di cambi su battito debole nelle analisi classiche
{const q=[0,0,0];for(const[g,te,r]of W)if(!te)for(let i=1;i<r.length;i++){if(r[i][0]===r[i-1][0]&&r[i][1]===r[i-1][1])continue;const b=r[i][3];if(Math.abs(b-Math.round(b))>.05){q[2]++;continue}q[Math.round(b)%2===1?0:1]++}console.log('classico, cambi su battiti dispari/pari/fuori',q.map(x=>(100*x/(q[0]+q[1]+q[2])).toFixed(0)+'%').join(' '))}
const nl=r=>{const s=r.reduce((a,b)=>a+b);return r.map(v=>+Math.log(v/s).toFixed(4))};
function allena(modo,ww){const E=[...Array(S)].map((_,c)=>[...Array(12)].map((_,i)=>.4+(toni(c).includes(i)?6:0))),A=[0,1,2,3,4,5].map(()=>[...Array(S)].map(()=>Array(S).fill(.01))),U=Array(S).fill(.3),N={};let ne=0,nt=0;
 for(const x of X){if(x.test||x.modo!==modo)continue;let p=-1;x.tr.forEach((c,k)=>{if(c<0)return;x.D.ob[k].forEach((y,i)=>E[c][i]+=y);U[c]++;if(p>=0)A[B.tab(k,x.bb)][p][c]++;p=c;for(const[q,t]of x.D.at[k]){const e=!toni(c).includes(q);(N[t]??=[0,0])[1]++;N[t][0]+=e;ne+=e;nt++}})}
 if(ww){const C=[...Array(S)].map(()=>Array(S).fill(0));for(const[g,te,r]of W){if(te||(r[0][4]?'min':'maj')!==modo)continue;for(let i=1;i<r.length;i++){const a=id(r[i-1][0],r[i-1][1]),b=id(r[i][0],r[i][1]);if(a!==b)C[a][b]++}}
  for(const M of A)for(let a=0;a<S;a++){const n=C[a].reduce((x,y)=>x+y,0);if(!n)continue;const mov=M[a].reduce((x,y)=>x+y,0)-M[a][a]+1;for(let b=0;b<S;b++)if(b!==a)M[a][b]=(1-ww)*M[a][b]+ww*mov*(C[a][b]+.05)/(n+.05*S)}}
 // la tendenza a cambiare si prende dalla media quando l'accordo e' raro
 for(const M of A){let se=0,to=0;for(let a=0;a<S;a++){se+=M[a][a];to+=M[a].reduce((x,y)=>x+y,0)}const med=se/to;for(let a=0;a<S;a++){const n=M[a].reduce((x,y)=>x+y,0),mv=n-M[a][a],p=Math.min((M[a][a]+20*med)/(n+20),.995);M[a][a]=mv*p/(1-p)}}
 const base=ne/nt,NN={};for(const t in N)NN[t]=+Math.log(((N[t][0]+base*10)/(N[t][1]+10))/base).toFixed(3);
 return{E:ww?old.classico[modo].E:E.map(nl),A:A.map(a=>a.map(nl)),U:nl(U),N:NN}}
const M={popolare:{maj:allena('maj',0),min:allena('min',0)},classico:{maj:allena('maj',.6),min:allena('min',.1)}};
console.log('pesi note estranee',JSON.stringify(M.popolare.maj.N));
const tri=c=>c<0?c:(c&3)===3?c-3:c;
export function misura(set,f){let ok=0,t=0,dur=0,durV=0,nb=0,deb=0,ca=0,caV=0;for(const x of set){const o=f(x);x.tr.forEach((c,k)=>{if(c<0||!x.D.ob[k].some(y=>y))return;t++;ok+=tri(o[k])===tri(c);for(const[p,ty]of x.D.at[k])if(/salta|su|fine/.test(ty)){nb++;dur+=!toni(o[k]).includes(p);durV+=!toni(c).includes(p)}if(k){ca+=o[k]!==o[k-1];caV+=x.tr[k]!==x.tr[k-1];if(B.forza(k,x.bb)===2)deb+=o[k]!==o[k-1]}})}return`giusti ${(100*ok/t).toFixed(1)}% | estranee senza risoluzione ${(100*dur/nb).toFixed(1)}% (veri ${(100*durV/nb).toFixed(1)}%) | cambi ogni 100 battiti ${(100*ca/t).toFixed(0)} (veri ${(100*caV/t).toFixed(0)}), su deboli ${(100*deb/t).toFixed(1)}`}
const vecchio=st=>x=>{const h=x.bb/2,o=H.percorso(old[st][x.modo],H.pesi(x.s.n.map(([p,a,d])=>({pitch:p-x.T.ton+120,start:a,dur:d})),h,x.s.bars*2),{pos:k=>k-(x.off?2:0),modo:x.modo}).o;return x.tr.map((_,k)=>o[Math.min(o.length-1,Math.floor(k/h+1e-6))])};
const sel=(te,mo,bb)=>X.filter((x,i)=>!!x.test===te&&x.modo===mo&&x.bb===bb&&(te||i%4===0));
const dose={};for(const lam of[0,.5,1,1.5,2,3])for(const sc of[.5,.7])console.log('taratura',lam,sc,misura(sel(false,'maj',4),x=>B.percorso(M.popolare.maj,x.D,{pos:k=>k-x.off,lam,scalaE:sc}).o));
for(const mo of['maj','min'])for(const bb of[4,3]){const s=sel(true,mo,bb);console.log(`\nMAI VISTI ${mo} ${bb}/4 (${s.length} sezioni)`);console.log(' prima   ',misura(s,vecchio('popolare')));for(const lam of[0,1,2,3])for(const ca of[0,2])console.log(` lam ${lam} cambio ${ca}`,misura(s,x=>B.percorso(M.popolare[mo],x.D,{pos:k=>k-x.off,modo:mo,lam,cambio:ca}).o))}
fs.writeFileSync('modello4.json',JSON.stringify({M,R:rd('modello3.json').R}));
