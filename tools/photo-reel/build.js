const {chromium}=require('playwright');const fs=require('fs');const S=__dirname;fs.mkdirSync(S+'/out',{recursive:true});
const b64=(p,m)=>`data:${m};base64,`+fs.readFileSync(p).toString('base64');
const font=fs.readdirSync(S+'/f/package/files').filter(f=>f.includes('latin-wght-normal')&&!f.includes('ext'))[0];
const logo=`<svg width="54" height="54" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="10" fill="#1f3d35" stroke="#4a665d"/><path d="M17 24a7 7 0 0 1 14 0z" fill="#e8703a"/><path d="M1 31L13 21l5 5 6-5 5 4 8-5 10 9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`;
const slides=[
{img:'union',pos:'50% 50%',cover:1,tag:'Dec 30 to Jan 3',h:'What to do in Denver this week',s:'5 plans. 3 are free.',c:'Union Station. Cameron Agostino / Unsplash'},
{img:'sky',pos:'50% 0%',tag:'Wed + Thu',price:'Free',h:'Watch the drones, then walk inside a 110-foot tree',s:'Drone show 7 p.m., weather permitting. Mile High Tree 5 to 10 p.m. Tivoli Quad. Both end Thursday.',c:'Denver skyline. Ryan De Hamer / Unsplash'},
{img:'fw3',pos:'50% 0%',zoom:1.35,tag:'Thu, Dec 31',price:'Free',h:'Fireworks on 16th Street. Twice.',s:'9 p.m. and midnight. RTD buses and trains are free from 7 p.m. to 7 a.m.',c:'Matthew Landers / Unsplash'},
{img:'hike2',pos:'50% 50%',tag:'Fri, Jan 1',price:'Parks pass',h:'Start the year on a First Day Hike',s:'Cherry Creek at 11 a.m., or Roxborough at 9 or 10 a.m. Register on the state parks site first, and bring ice spikes.',c:'Garden of the Gods. DJ / Unsplash'},
{img:'larimer',pos:'62% 50%',tag:'Any night but Monday',price:'Free',h:'See City Hall light up to music',s:'5:45 and 6:45 p.m. at the City and County Building, Civic Center. Runs through Jan 24.',c:'Larimer St. Gennady Zakharin / Unsplash'},
{img:'trees',pos:'70% 50%',tag:'Sun, Jan 3',price:'$32.95 adult',h:'Last night of Zoo Lights',s:'4:30 to 9 p.m. at Denver Zoo. Youth $22.95, ages 2 and under free.',c:'Bryan Dickerson / Unsplash'},
{img:'snowbus',pos:'50% 40%',end:1,tag:'Free to use',h:'Want a plan made for you?',s:'Tell us your day. Get a personalized ski day or date night, start to finish.',c:'16th Street. Colin Lloyd / Unsplash'}];
const html=(d,i,W,H,mode)=>{const reel=H>1400;const pad=reel?'250px 130px 430px 80px':'72px 80px 70px';
return `<style>@font-face{font-family:B;src:url(${b64(S+'/f/package/files/'+font,'font/woff2')});font-weight:200 800}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;overflow:hidden;font-family:Inter;color:#fff;position:relative}
.bg{position:absolute;inset:0;background:url(${b64(S+'/img/'+(d.img=='sky'?(reel?'skyr':'skyc'):d.img)+'.jpg','image/jpeg')}) ${d.pos}/cover;${d.zoom?`transform:scale(${d.zoom});transform-origin:50% 0;`:''}}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,18,15,.62) 0,rgba(10,18,15,.05) 26%,rgba(10,18,15,.12) 42%,rgba(10,18,15,.9) 74%,rgba(10,18,15,.95) 100%)}
.w{position:absolute;inset:0;padding:${pad};display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:14px;font:700 36px B;letter-spacing:-1px}
.b{margin-top:auto}.t{display:flex;gap:14px;margin-bottom:26px}.t span{font:700 32px Inter;padding:12px 24px;border-radius:99px;background:#e8703a;color:#14201c}.t .p{background:#f4f5f1}
h1{font:800 ${d.cover?(reel?128:124):(reel?88:80)}px/1 B;letter-spacing:-.03em;text-wrap:balance}
.s{font:500 ${d.cover?48:38}px/1.36 Inter;margin-top:26px;color:#eef1ec}
.url{display:inline-block;font:800 ${reel?68:72}px B;letter-spacing:-.02em;color:#14201c;background:#e8703a;border-radius:22px;padding:18px 34px;margin-top:36px}
.c{font:500 22px Inter;color:#b9c4bd;margin-top:30px}</style>
${mode!='text'?'<div class=bg></div>':''}${mode!='bg'?`<div class=sh></div><div class=w><div class=top>${logo}weekend range</div><div class=b><div class=t><span>${d.tag}</span>${d.price?`<span class=p>${d.price}</span>`:''}</div><h1>${d.h}</h1><div class=s>${d.s}</div>${d.end?'<div class=url>weekendrange.com</div>':''}<div class=c>Stock photo: ${d.c}</div></div></div>`:''}`};
(async()=>{const br=await chromium.launch();
for(const [n,W,H,modes] of [['c',1080,1350,['all']],['r',1080,1920,['bg','text']]]){const p=await br.newPage({viewport:{width:W,height:H}});
for(let i=0;i<slides.length;i++)for(const m of modes){await p.setContent(html(slides[i],i,W,H,m));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:`${S}/out/${n}${i+1}${m=='all'?'':'-'+m}.png`,omitBackground:m=='text'})}}
await br.close()})();
