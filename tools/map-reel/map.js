const {chromium}=require('playwright');const fs=require('fs');const S='../photo-reel';
const b64=(p,m)=>`data:${m};base64,`+fs.readFileSync(p).toString('base64');
const font=b64(S+'/f/package/files/bricolage-grotesque-latin-wght-normal.woff2','font/woff2');
// metres from 16th & Wynkoop; x east, y south. Downtown grid is turned 45 degrees.
const r=Math.SQRT1_2, P=(along,across)=>[(along-across)*-0+ (along*r+across*r), (along*r-across*r)]; // along 16th to the SE, across to the NE
let g='';const named=['Wynkoop','Wazee','Blake','Market','Larimer','Lawrence','Arapahoe','Curtis','Champa','Stout','California','Welton','Glenarm','Tremont'];
const L=(a,b,w,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
named.forEach((n,i)=>g+=L(P(i*122,-250),P(i*122,900),16,'#2b4a41'));
for(let k=-2;k<=7;k++) if(k!=0) g+=L(P(-10,k*125),P(1640,k*125),16,'#2b4a41');
g+=L(P(-10,0),P(1640,0),26,'#6d8f83');
const cr=`<path d="M${P(-260,-420)} C${P(200,-370)} ${P(900,-330)} ${P(1700,-330)}" fill="none" stroke="#2f6f86" stroke-width="30"/><path d="M${P(-260,-350)} C${P(200,-305)} ${P(900,-270)} ${P(1700,-270)}" fill="none" stroke="#39594f" stroke-width="30"/>`;
const T=[-385,850-0],tree=[-390,800],us=P(-60,125),fw=P(620,0);
// Tivoli, by coordinates: 39.7450,-105.0055 against 16th & Wynkoop 39.7521,-105.0010
tree[0]=-385;tree[1]=790;
const route1=[tree,P(488,-831),P(488,0),P(0,0),P(0,125),us], route2=[us,P(0,125),P(0,0),fw];
let bl='';const B=(al,ac,w,h)=>{const q=[P(al,ac),P(al+w,ac),P(al+w,ac+h),P(al,ac+h)];bl+=`<polygon points="${q.map(p=>p.join(',')).join(' ')}" fill="#22423a" stroke="#315a4e" stroke-width="5"/>`};
[[60,-700,150,90],[60,-960,120,170],[330,-1010,130,110],[560,-760,150,100],[560,-980,170,120],[-40,-560,130,80],[790,-900,130,190],[330,-620,120,80],[800,-600,130,100]].forEach(q=>B(...q));
let tr='';[[0,0,170],[-0,-120,130],[0,-225,90]].forEach(([x,y,w])=>tr+=`<path d="M${-w} ${y}L0 ${y-190}L${w} ${y}Z" fill="#2f7a5c"/>`);
const cols=['#ffd9a0','#f08a57','#8fd3ff','#fff'];for(let i=0;i<26;i++){const y=-10-i*14.5,w=(1-i/27)*135;tr+=`<circle class="lt" data-k="${i}" cx="${(Math.sin(i*2.4)*w).toFixed(0)}" cy="${y}" r="9" fill="${cols[i%4]}"/>`}
tr+='<path d="M0-450l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="#ffd9a0"/>';
const pl=a=>'M'+a.map(p=>p.join(',')).join('L');
const pin=(p,n,id)=>`<g id="${id}" transform="translate(${p})"><circle r="78" fill="#e8703a" opacity=".22" class="pulse"/><circle r="40" fill="#e8703a" stroke="#fff" stroke-width="7"/><text y="15" text-anchor="middle" font-family="B" font-weight="800" font-size="44" fill="#14201c">${n}</text></g>`;
const lab=(p,t,dx,dy,a='start')=>`<text x="${p[0]+dx}" y="${p[1]+dy}" text-anchor="${a}" font-family="Inter" font-weight="700" font-size="42" fill="#fff" stroke="#14211d" stroke-width="10" paint-order="stroke">${t}</text>`;
const logo=`<svg width="54" height="54" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="10" fill="#1f3d35" stroke="#4a665d"/><path d="M17 24a7 7 0 0 1 14 0z" fill="#e8703a"/><path d="M1 31L13 21l5 5 6-5 5 4 8-5 10 9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`;
const card=(id,tag,h,s)=>`<div class="card" id="${id}"><span>${tag}</span><h2>${h}</h2><p>${s}</p></div>`;
const html=`<style>@font-face{font-family:B;src:url(${font});font-weight:200 800}*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;background:#14211d;color:#fff;font-family:Inter;position:relative}
svg.m{position:absolute;inset:0}.top{position:absolute;top:235px;left:80px;display:flex;gap:14px;align-items:center;font:700 36px B}
#shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,33,29,.95) 0,rgba(20,33,29,.75) 17%,rgba(20,33,29,0) 32%,rgba(20,33,29,0) 52%,rgba(20,33,29,.92) 70%,#14211d 100%)}
#hook{position:absolute;left:80px;right:120px;top:330px;font:800 136px/.98 B;letter-spacing:-.035em}#hook i{font-style:normal;color:#f08a57}
#hs{position:absolute;left:80px;top:1240px;font:600 50px/1.3 Inter;right:140px}
.card{position:absolute;left:80px;right:140px;top:1080px;opacity:0}.card span{display:inline-block;font:700 36px Inter;background:#e8703a;color:#14201c;border-radius:99px;padding:12px 26px}
.card h2{font:800 88px/1 B;letter-spacing:-.03em;margin:24px 0 20px;text-wrap:balance}.card p{font:500 40px/1.35 Inter;color:#eef1ec}
#end{position:absolute;inset:0;opacity:0;background:linear-gradient(180deg,rgba(10,18,15,.35),rgba(10,18,15,.2) 40%,rgba(10,18,15,.95) 75%),url(${b64(S+'/img/fw3.jpg','image/jpeg')}) 50% 0/auto 150%}
#end div{position:absolute;left:80px;right:130px;top:920px}#end h2{font:800 96px/1 B;letter-spacing:-.03em}#end p{font:500 42px/1.35 Inter;margin:24px 0 34px}#end b{font:800 68px B;background:#e8703a;color:#14201c;border-radius:22px;padding:18px 34px;display:inline-block}#end small{display:block;font:500 22px Inter;color:#b9c4bd;margin-top:30px}
#ns{position:absolute;left:80px;top:1510px;font:500 22px Inter;color:#9db0a8}</style>
<svg class="m" width="1080" height="1920"><g id="cam">${bl}${g}${cr}
${lab(P(1000,0),'16th St',40,-30)}${lab(P(1000,-330),'Speer Blvd',0,0)}
<path id="r1" d="${pl(route1)}" fill="none" stroke="#f5f2e8" stroke-width="18" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<path id="r2" d="${pl(route2)}" fill="none" stroke="#f5f2e8" stroke-width="18" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<g id="burst" transform="translate(${fw})"></g>
<g transform="translate(${tree[0]} ${tree[1]-60}) scale(.8)">${tr}</g>${pin(tree,1,'p1')}${pin(us,2,'p2')}${pin(fw,3,'p3')}</g></svg><div id="shade"></div>
<div class="top">${logo}weekend range</div>
<div id="hook">New Year's Eve in Denver for <i>$0</i></div><div id="hs">3 stops. A free ride home.</div>
${card('c1','9 p.m.','Tree countdown','Mile High Tree at Tivoli Quad, Auraria Campus. Free.')}
${card('c2','From 9 p.m.','Union Station party','DJ and a midnight countdown in the Great Hall. Free, until it is full.')}
${card('c3','Midnight','Fireworks on 16th','Launched from two rooftops. There is a 9 p.m. show too. Free.')}
${card('c4','7 p.m. to 7 a.m.','Ride home free','All RTD buses and trains, from Thursday night into Friday morning.')}
<div id="ns">Simplified map</div>
<div id="end"><div><h2>Need dinner first?</h2><p>Get a personalized date night plan, free.</p><b>weekendrange.com</b><small>Stock photo: Matthew Landers / Unsplash</small></div></div>
<script>
const $=i=>document.getElementById(i),cl=x=>Math.max(0,Math.min(1,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)};
const pts={all:[${(tree[0]+fw[0])/2+60},${(tree[1])/2+60}],t:[${tree[0]},${tree[1]-130}],u:[${us}],f:[${fw}]};
const K=[[0,'all',.86],[2.3,'all',.9],[3.1,'t',1.35],[5.6,'t',1.45],[7.2,'u',1.35],[9.4,'u',1.45],[10.8,'f',1.3],[13.4,'f',1.4],[14.4,'all',.84],[17,'all',.88]];
let b='';for(let i=0;i<22;i++){const a=i/22*6.283;b+='<line data-a="'+a+'" stroke="'+['#f08a57','#ffd9a0','#f5f2e8'][i%3]+'" stroke-width="13" stroke-linecap="round"/>'}$('burst').innerHTML=b;
window.R=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],e=ez((t-A[0])/(B[0]-A[0])),m=(x,y)=>x+(y-x)*e,z=m(A[2],B[2]),cx=m(pts[A[1]][0],pts[B[1]][0]),cy=m(pts[A[1]][1],pts[B[1]][1]);
$('cam').setAttribute('transform','translate(540 800) scale('+z+') translate('+(-cx)+' '+(-cy)+')');
$('r1').setAttribute('stroke-dashoffset',1-ez((t-5.4)/1.8));$('r2').setAttribute('stroke-dashoffset',1-ez((t-9.3)/1.5));
document.querySelectorAll('.pulse').forEach(c=>c.setAttribute('r',62+26*Math.abs(Math.sin(t*2.4))));
const h=1-ez((t-2.2)/.4);$('hook').style.opacity=$('hs').style.opacity=h;
[['c1',2.9,6],['c2',6.9,9.8],['c3',10.5,13.9],['c4',14.2,16.9]].forEach(([c,s,f])=>{const o=ez((t-s)/.35)*(1-ez((t-f)/.3));$(c).style.opacity=o;$(c).style.transform='translateY('+(1-ez((t-s)/.45))*60+'px)'});
$('burst').querySelectorAll('line').forEach((l,k)=>{const q=((t-10.8)%1.5)/1.5,on=t>10.8&&t<14.2,a=+l.dataset.a,R=60+330*Math.sqrt(q),r0=60+250*Math.max(0,q-.25);l.setAttribute('x1',Math.cos(a)*r0);l.setAttribute('y1',Math.sin(a)*r0);l.setAttribute('x2',Math.cos(a)*R);l.setAttribute('y2',Math.sin(a)*R);l.style.opacity=on?1-q*q:0});
document.querySelectorAll('.lt').forEach(c=>c.style.opacity=.35+.65*Math.abs(Math.sin(t*3+c.dataset.k*1.7)));$('end').style.opacity=ez((t-17)/.4)};R(0)</script>`;
fs.mkdirSync('fr',{recursive:true});(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
const only=process.argv[2];const N=600;for(let f=0;f<N;f++){if(only&&f%50)continue;await p.evaluate(t=>R(t),f/30);await p.screenshot({path:'fr/'+String(f).padStart(4,'0')+'.jpg',type:'jpeg',quality:93})}await br.close()})();
