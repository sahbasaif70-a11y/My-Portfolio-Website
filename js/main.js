const {links:LINKS,email:EMAIL,github:GH}=CONFIG;
let PROJECTS=CONFIG.projects;
if(GH&&!LINKS.github) LINKS.github="https://github.com/"+GH;
const $ = id => document.getElementById(id);
let timer;
function toast(t){ $('toast').textContent=t; $('toast').hidden=false; clearTimeout(timer); timer=setTimeout(()=>$('toast').hidden=true,3500); }
function copyEmail(){
  const fail=()=>toast("Email: "+EMAIL);
  try{ navigator.clipboard.writeText(EMAIL).then(()=>toast("Email copied: "+EMAIL),fail); }catch(e){ fail(); }
}
function modal(title,text){ $('dt').textContent=title; $('dd').textContent=text; $('dlg').showModal(); }
$('dc').onclick=()=>$('dlg').close();
$('da').onclick=()=>{ $('dlg').close(); copyEmail(); };
document.querySelectorAll('[data-link]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.link;
  if(k==='email') return copyEmail();
  if(LINKS[k]) open_(LINKS[k]);
  else toast(k==='cv'?"CV will be available soon.":"This profile link will be added soon.");
});

/* Projects: config se, aur GitHub username ho tu live GitHub se */
const HUES=[185,350,220,210,265,150];
function el(tag,cls,text){ const e=document.createElement(tag); if(cls)e.className=cls; if(text)e.textContent=text; return e; }
function render(){
  $('grid').replaceChildren(...PROJECTS.map((p,i)=>{
    const c=el('button','card'), t=el('div','thumb'), d=el('div','info'), s=el('span');
    t.style.setProperty('--h',HUES[i%HUES.length]); t.append(el('span','',p.icon||'💻'));
    s.append(el('h3','',p.name),el('small','',p.desc)); d.append(s,el('b','','→')); c.append(t,d);
    c.onclick=()=>{ if(p.url) return open_(p.url); modal(p.name,p.desc+". For details or a demo, email "+EMAIL+"."); };
    tilt(c); reveal(c); return c;
  }));
}
function open_(u){ const a=document.createElement('a'); a.href=u; a.target='_blank'; a.rel='noopener'; document.body.append(a); a.click(); a.remove(); }
async function loadGitHub(){
  if(!GH) return;
  if(CONFIG.projects && CONFIG.projects.length > 0){
    try{
      const r=await fetch(`https://api.github.com/users/${encodeURIComponent(GH)}/repos?sort=pushed&per_page=100`);
      if(!r.ok) return;
      const repos=await r.json();
      if(!Array.isArray(repos)) return;
      const map=new Map();
      repos.forEach(x=>{
        if(x.html_url) map.set(x.html_url.toLowerCase().replace(/\.git$/,''), x);
        if(x.name) map.set(x.name.toLowerCase(), x);
      });
      PROJECTS=CONFIG.projects.map(p=>{
        const u=(p.url||'').toLowerCase().replace(/\.git$/,'');
        const n=(p.name||'').toLowerCase();
        const m=map.get(u)||map.get(n);
        return m&&m.description?{...p,desc:m.description}:p;
      });
      render();
    }catch(e){}
    return;
  }
}
$('all').onclick=()=>modal("All Projects",PROJECTS.map(p=>p.name+" ("+p.desc+")").join(" • "));
$('more').onclick=()=>modal("About Sahba","BS IT graduate based in Muridke, Pakistan, interested in Web, Android and AI development.");
const talk=()=>modal("Let's Talk","Email me at "+EMAIL);
$('talk').onclick=$('hire').onclick=talk;

/* Real-time clock (Pakistan) */
function tick(){
  const n=new Date(), z={timeZone:'Asia/Karachi'};
  $('clock').textContent=n.toLocaleTimeString('en-US',z);
  $('date').textContent=n.toLocaleDateString('en-GB',{...z,weekday:'long',day:'numeric',month:'long',year:'numeric'})+" · Pakistan";
  const h=+n.toLocaleString('en-GB',{...z,hour:'2-digit',hourCycle:'h23'});
  $('greet').textContent=h>=5&&h<12?"Good morning":h>=12&&h<17?"Good afternoon":h>=17&&h<22?"Good evening":"Hello";
}
tick(); setInterval(tick,1000);

/* Theme */
const root=document.documentElement;
try{ const t=localStorage.getItem('ss-theme'); if(t) root.dataset.theme=t; }catch(e){}
$('theme').onclick=()=>{ const t=root.dataset.theme==='light'?'dark':'light'; root.dataset.theme=t; try{localStorage.setItem('ss-theme',t)}catch(e){} };

/* Chat */
function reply(t){
  const s=t.toLowerCase();
  if(/project|work/.test(s)) return "My featured projects: "+PROJECTS.map(p=>p.name).join(", ")+".";
  if(/\bcv\b|resume/.test(s)) return LINKS.cv?"Use the Download CV button at the top.":"My CV will be available soon. Please email "+EMAIL+".";
  if(/contact|email|hire/.test(s)) return "You can email me at "+EMAIL;
  if(/skill|tech/.test(s)) return "React.js, Kotlin, JavaScript, Python, Firebase, MySQL, Tailwind CSS, Git & GitHub and CrewAI.";
  if(/about|who|you/.test(s)) return "I'm Sahba Saif, a BS IT graduate and Full Stack, Android & AI Developer.";
  if(/\b(hi|hello|hey|salam)\b/.test(s)) return "Hello! Ask me about my skills, projects or contact details.";
  return "I can answer about me, my skills, projects, CV and contact.";
}
function add(t,me){ const d=document.createElement('div'); d.textContent=t; if(me)d.className='me'; $('log').hidden=false; $('log').append(d); $('log').scrollTop=1e6; }
function ask(t){ add(t,true); setTimeout(()=>add(reply(t)),450); }
document.querySelectorAll('.q').forEach(b=>b.onclick=()=>{ ask(b.textContent); if(/projects/.test(b.textContent)) $('projects').scrollIntoView(); });
$('form').onsubmit=e=>{ e.preventDefault(); const t=$('msg').value.trim(); if(t){ask(t); $('msg').value='';} };
$('close').onclick=()=>$('box').hidden=true;
$('avatar').onclick=()=>$('box').hidden=false;

/* Menu, scroll */
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'));
const navs=[...$('links').children];
navs.forEach(a=>a.onclick=()=>$('links').classList.remove('open'));
function spy(){
  let cur=navs[0];
  if(scrollY>40) navs.forEach(a=>{ if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.4) cur=a; });
  navs.forEach(a=>a.classList.toggle('on',a===cur));
  $('up').hidden=scrollY<300;
}
addEventListener('scroll',spy,{passive:true}); spy();
$('up').onclick=()=>scrollTo({top:0});

/* Animations */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); setTimeout(()=>e.target.classList.remove('reveal','in'),800); } }),{threshold:.1});
function reveal(e){ if(!calm){ e.classList.add('reveal'); io.observe(e); } }
function tilt(c){
  if(calm) return;
  c.onpointermove=e=>{ if(e.pointerType!=='mouse')return; const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; c.style.transform=`perspective(600px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`; };
  c.onpointerleave=()=>c.style.transform='';
}
document.querySelectorAll('.about,.two section,.head').forEach(reveal);
render(); loadGitHub();

/* Experience + Certifications */
for(const [id,list] of [['exp',CONFIG.experience],['cert',CONFIG.certifications]])
  if(list.length) $(id).replaceChildren(...list.map(x=>{
    if(typeof x==='object'&&x&&x.title){
      const p=el('p','','');
      if(x.url||x.pdf){
        const a=document.createElement('a');
        a.textContent=x.title+' ↗';
        a.href=x.url||x.pdf; a.target='_blank'; a.rel='noopener';
        p.append(a);
      }else{
        const st=document.createElement('strong');
        st.textContent=x.title;
        p.append(st);
      }
      if(x.desc) p.append(el('small',' — '+x.desc));
      return p;
    }
    return el('p','',x);
  }));

/* Aapki pictures: file mojood ho tu khud lag jati hai */
for(const [id,src,hide] of [['chibi',CONFIG.cartoon,'.bot']]){
  if(!src) continue;
  const i=$(id); i.onload=()=>{ i.hidden=false; document.querySelector(hide).hidden=true; }; i.src=src;
}

/* Typing effect */
const ROLES=["Full Stack Developer","Android Developer","AI Developer","Full Stack, Android & AI Developer"];
if(!calm){ let r=0,n=0,del=false;
  (function type(){ const w=ROLES[r]; n+=del?-1:1; $('typed').textContent=w.slice(0,n);
    let wait=del?35:75;
    if(!del&&n===w.length){del=true;wait=1700} else if(del&&n===0){del=false;r=(r+1)%ROLES.length}
    setTimeout(type,wait); })();
}

/* Stars + shooting stars */
const cv=$('sky'), cx=cv.getContext('2d');
let stars=[], shot=null, mx=0, my=0;
function size(){ cv.width=innerWidth; cv.height=innerHeight; stars=Array.from({length:Math.min(140,innerWidth/9|0)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.6+.3,v:Math.random()*.25+.05,p:Math.random()*6})); if(calm) draw(0); }
function draw(t){
  cx.clearRect(0,0,cv.width,cv.height);
  cx.fillStyle=getComputedStyle(root).getPropertyValue('--accent');
  for(const s of stars){ if(!calm){ s.y-=s.v; if(s.y<0)s.y=cv.height; } cx.globalAlpha=.45+.45*Math.sin(t/700+s.p); cx.beginPath(); cx.arc(s.x+mx*s.r*8,s.y+my*s.r*8,s.r,0,7); cx.fill(); }
  if(!calm){
    if(!shot&&Math.random()<.006) shot={x:Math.random()*cv.width,y:Math.random()*cv.height*.4,l:1};
    if(shot){ cx.globalAlpha=shot.l; cx.strokeStyle=cx.fillStyle; cx.lineWidth=2; cx.beginPath(); cx.moveTo(shot.x,shot.y); cx.lineTo(shot.x-80,shot.y-35); cx.stroke(); shot.x+=11; shot.y+=5; shot.l-=.018; if(shot.l<=0)shot=null; }
    requestAnimationFrame(draw);
  }
}
addEventListener('resize',size);
addEventListener('pointermove',e=>{ mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; },{passive:true});
size(); if(!calm) requestAnimationFrame(draw);
