import fs from 'fs';import * as H from '../armonia.mjs';
const {S,id,root,qual,toni,pesi,percorso}=H,QS=['maj','min','dim','dom'],rd=f=>JSON.parse(fs.readFileSync(f));
const X=[];for(const T of rd('../nott.json'))for(const s of T.S){const h=T.bb/2,n=s.bars*2,cs=[...s.c].sort((a,b)=>a[0]-b[0]),tr=[];let c=null,i=0;for(let k=0;k<n;k++){while(i<cs.length&&cs[i][0]<=k*h+h/2-1e-6)c=cs[i++][1];tr.push(c?id(c[0]-T.ton,c[1]):-1)}
 X.push({g:'pop',test:T.test,modo:T.modo,tr,ob:pesi(s.n.map(([p,a,d])=>({pitch:p-T.ton+120,start:a,dur:d})),h,n),off:s.pick?2:0})}
let li=0;for(const L of rd('../lieder.json')){li++;const ev=L.ev,mm=Object.keys(L.M).map(Number).sort((a,b)=>a-b);let cur=null,i=0,run=null;const st=[];
 for(const m of mm)for(const f of[0,.5]){while(i<ev.length&&ev[i][0]+ev[i][1]<=m+f+.24)cur=ev[i++];if(!cur||cur[4]===null){run=null;continue}const kk=cur[2]*2+cur[3];if(!run||run.kk!==kk){run={kk,g:'lied',test:li%5===0,modo:cur[3]?'min':'maj',tr:[],ob:[],off:0,m0:m*2+f*2};X.push(run)}
  run.tr.push(id(cur[4],cur[5]));run.ob.push(pesi(L.M[m][1].map(([p,a,d])=>({pitch:p-cur[2]+120,start:a,dur:d})),.5,1,f)[0])}}
const W=rd('wir.json');
function allena(modo,wp,wl,ww,cl=false){const E=[...Array(S)].map((_,c)=>Array(12).fill(cl?1.2:.4).map((x,i)=>x+(toni(c).includes(i)?6:0))),A=[0,1].map(()=>[...Array(S)].map((_,p)=>Array(S).fill(.01))),P=[...Array(16)].map(()=>Array(S).fill(.3)),U=Array(S).fill(.3);
 for(const x of X){if(x.test||x.modo!==modo)continue;const w=x.g==='pop'?wp:wl;let p=-1;x.tr.forEach((c,k)=>{if(c<0)return;x.ob[k].forEach((y,i)=>E[c][i]+=w*y);if(p>=0)A[(k+(x.g==='pop'?0:(x.m0||0)))%2][p][c]+=w;if(x.g==='pop')P[((k-x.off)%16+16)%16][c]+=w;U[c]+=w;p=c})}
 if(ww){const C=[0,1].map(()=>[...Array(S)].map(()=>Array(S).fill(0)));for(const[g,te,r]of W){if(te||(r[0][4]?'min':'maj')!==modo)continue;for(let i=1;i<r.length;i++){const a=id(r[i-1][0],r[i-1][1]),b=id(r[i][0],r[i][1]);if(a!==b)C[r[i][3]%1<.3?0:1][a][b]++}}
  // le analisi dicono DOVE andare quando si cambia; QUANDO cambiare lo dicono melodie e canti
  for(const t of[0,1])for(let a=0;a<S;a++){const c=C[t][a],n=c.reduce((x,y)=>x+y,0);if(!n)continue;const tot=A[t][a].reduce((x,y)=>x+y,0),self=A[t][a][a],mov=tot-self+1;for(let b=0;b<S;b++)if(b!==a)A[t][a][b]=(1-ww)*A[t][a][b]+ww*mov*(c[b]+.05)/(n+.05*S)}}
 // accordi visti poco: la tendenza a restare fermi si prende dalla media, non dal caso; e mai piu' alta
 if(cl)for(const t of[0,1]){let se=0,to=0;for(let a=0;a<S;a++){se+=A[t][a][a];to+=A[t][a].reduce((x,y)=>x+y,0)}const med=se/to;for(let a=0;a<S;a++){const r=A[t][a],n=r.reduce((x,y)=>x+y,0),mv=n-r[a],p=Math.min((r[a]+20*med*.7)/(n+20),.9);r[a]=mv*p/(1-p)}}
 const nl=r=>{const s=r.reduce((a,b)=>a+b);return r.map(v=>+Math.log(v/s).toFixed(4))};return{E:E.map(nl),A:A.map(a=>a.map(nl)),P:wp>=1&&!cl?P.map(nl):P.map(()=>nl(U)),U:nl(U)}}
const M={popolare:{maj:allena('maj',1,0,0),min:allena('min',1,0,0)},classico:{maj:allena('maj',.3,1,.6,true),min:allena('min',1,1,.6,true)}};
const tri=c=>c<0?c:(c&3)===3?c-3:c;
const STU=(g,mo)=>X.filter((x,i)=>!x.test&&x.g===g&&x.modo===mo&&x.tr.length>=8&&(g==='lied'||i%5===0));
// statistiche del basso
const raw=rd('inv.json'),inv={};for(const k in raw){const m=k.match(/^(\d+)(\w+)$/);inv[id(+m[1],m[2])]=raw[k]}
const basso=[.194,.187,.185,.083,.075,.264,.012],R={inv,basso};
for(const[re,kB,kS]of[[true,2,1]]){R.kB=kB;R.kS=kS;let ok=0,base=0,t=0;const J={originale:[0,0,0],nostro:[0,0,0],fondamentale:[0,0,0]},T={maj:[0,4,7,11],min:[0,3,7,10],dim:[0,3,6,9],dom:[0,4,7,10]},mv=(k,a,b)=>{const d=((a-b)%12+12)%12,x=Math.min(d,12-d);J[k][0]++;J[k][1]+=x<=2;J[k][2]+=x};for(const[gg,te,r]of W){if(!te||r.length<6||r.length>400)continue;const seq=r.map((x,i)=>({c:id(x[0],x[1]),forte:x[3]%1<.3}));if(r.some(x=>x[2]===3&&x[1]!=='dom'))continue;const b=H.rivolti(seq,R,{regola46:re,chiusa:false});b.forEach((x,i)=>{if(i){const f=(j,k)=>r[j][0]+T[r[j][1]][k];mv('originale',f(i,r[i][2]),f(i-1,r[i-1][2]));mv('nostro',x.p,b[i-1].p);mv('fondamentale',r[i][0],r[i-1][0])}t++;ok+=x.k===r[i][2];base+=r[i][2]===0})}console.log('rivolti su analisi mai viste'+`${re?'':' SENZA regola 4-6'} basso ${kB} statistica ${kS}`,`come l'originale ${(100*ok/t).toFixed(1)}%, sempre fondamentale ${(100*base/t).toFixed(1)}% (${t} accordi)`);for(const k in J)console.log('   basso',k.padEnd(13),`fermo o per grado ${(100*J[k][1]/J[k][0]).toFixed(0)}%, salto medio ${(J[k][2]/J[k][0]).toFixed(2)} semitoni`)}
const KB=+(process.env.KB||2);fs.writeFileSync('modello3.json',JSON.stringify({M,R:{...R,kB:KB,kS:1}}));
