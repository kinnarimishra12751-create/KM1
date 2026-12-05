/* ===== DATA (edit content here) ===== */
const EXP=[
 ["Oct 2025 – Present","Manager, ICT Cell","Parul University"],
 ["Aug 2019 – Present","Assistant Professor, Computer Engineering","PIET-DS, Parul University"],
 ["Nov 2017 – Mar 2019","Lecturer, BCA","OMVVIM, Saurashtra University"],
 ["Dates to add","Lecturer, BCA","Dr. Babasaheb Ambedkar Open University, Baroda"],
 ["Dates to add","Visiting Lecturer, Faculty of Family & Community Science","M.S. University, Baroda"],
 ["Dates to add","Lecturer, Information Technology","Parul Polytechnic Institute, Parul University"],
 ["Dates to add","Faculty of PGDCA","INFOSOFT, Baroda"]];
const PUBS=[
 ["Aug 2020","SVM-RFE Based Feature Selection and Taguchi Parameters Optimization for Multiclass SVM Classifier"],
 ["Jul 2021","A Survey on Big Data Analytics with Data Mining"],
 ["Apr 2022","A Survey on Customer Behaviour Analysis Using Data Mining"],
 ["May 2023","A Survey on Smart Cap"],
 ["Apr 2024","Customer Feedback Analysis Using Text Mining"],
 ["Apr 2024","An Improvised Ideology Based K-Means Clustering Approach for Classification of Customer Reviews"],
 ["2025 · ICAIN 2025","Emotion Recognition for Predicting Depression Severity Levels (International Conference on Artificial Intelligence and Networking)"],
 ["2025 · Kufa Journal of Engineering","AIBRF - A tool for authenticating and recognizing people using facial features"],
 ["2025 · IRJET","Image Classification Using Modified Convolutional Neural Network Architecture"]];
const SKILLS={
 "Programming":["ASP.NET with C#","Visual Basic","Core Java","C","Python (basics for AI/ML)","SQL"],
 "AI & Machine Learning":["AI tools for research","ML fundamentals","Generative AI tools","Sentiment analysis","Data mining","Opinion mining","Predictive analytics","WEKA","Data preprocessing","Model evaluation","NLP basics"],
 "Data science & analytics":["Data warehouse concepts","SSIS 2012","Data visualization","Statistical analysis","Dataset preparation","Research data analysis"],
 "Web":["ASP.NET","ADO.NET","HTML","CSS","JavaScript","Multimedia","SEO"],
 "Databases":["Oracle 8i","SQL Server 2005","MS-Access","FoxPro","Prolog"],
 "E-learning":["LMS","E-content development","Online examination systems","Mentimeter","LaTeX"],
 "Graphics & design":["Flash","Dreamweaver","Computer graphics using C"],
 "Systems & tools":["Windows 9x/2000/XP/7","Red Hat Linux","Computer hardware","Networking fundamentals","MS Office","Tally"]};
const GUIDED=["Tiffiness (PHP, MySQL)","Milk Delivery App (Android, MySQL)","Web Portal for Lawyers (HTML, MySQL)","Multipurpose Services","Book Tall App (Android, MySQL)","ATLNG: Automatic Timetable Lab & Notes Generator","Smart Help","Accident Helper","Petify (Flutter)","Expiration Tracker (Bootstrap, HTML, CSS)"];
const STATS=[[9,"Research publications"],[3,"Books published"],[10,"Student projects guided"],[3,"Projects done"],[2,"Life memberships"],["—","Citations (add)"]];
const SOCIAL=[["LinkedIn","https://www.linkedin.com/in/kinnari-mishra-a211391a4"],["Google Scholar"],["ORCID"],["ResearchGate"],["GitHub"],["Scopus"],["YouTube"],["X (Twitter)"]];

/* ===== RENDER ===== */
const $=(s)=>document.querySelector(s), el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
EXP.forEach(([d,t,o])=>$('#exp').append(el(`<div class="card rv"><div class="meta">${d}</div><h3>${t}</h3><p>${o}</p></div>`)));
PUBS.forEach(([d,t])=>$('#pubs').append(el(`<article class="card rv"><div class="meta">${d}</div><h3>${t}</h3></article>`)));
STATS.forEach(([n,l])=>$('#statGrid').append(el(`<div class="card stat rv"><b data-n="${n}">${n}</b>${l}</div>`)));
Object.entries(SKILLS).forEach(([k,v])=>$('#skillGrid').append(el(`<div class="card rv"><h3>${k}</h3><div class="tags">${v.map(s=>`<span>${s}</span>`).join('')}</div></div>`)));
GUIDED.forEach(g=>$('#guided').append(el(`<span>${g}</span>`)));
SOCIAL.forEach(([n,u])=>$('#social').append(el(u?`<a href="${u}" target="_blank" rel="noopener">${n}</a>`:`<a href="#contact" title="Add your link">${n} <span class="ph">add link</span></a>`)));
$('#yr').textContent=new Date().getFullYear();

/* ===== THEME ===== */
const root=document.documentElement;
const saved=(()=>{try{return localStorage.getItem('theme')}catch(e){return null}})();
root.dataset.theme=saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};

/* ===== MOBILE MENU ===== */
$('#menu').onclick=e=>{const o=$('#links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>$('#links').classList.remove('open')));

/* ===== LOADER ===== */
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),400));

/* ===== TYPING ===== */
const lines=["Teaching computer engineering","Researching data mining and machine learning","Leading digital learning at Parul University"];
let li=0,ci=0,del=false;const ty=$('#typing');
(function tick(){const s=lines[li];ci+=del?-1:1;ty.textContent=s.slice(0,ci);
 let w=del?25:55;if(!del&&ci===s.length){del=true;w=1800}else if(del&&ci===0){del=false;li=(li+1)%lines.length;w=400}
 setTimeout(tick,w)})();

/* ===== REVEAL + COUNTERS ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
 const b=e.target.querySelector('[data-n]');if(b&&!isNaN(b.dataset.n)){const to=+b.dataset.n;let c=0;const st=setInterval(()=>{c++;b.textContent=c;if(c>=to)clearInterval(st)},700/to)}
 io.unobserve(e.target)}),{threshold:.15});
document.querySelectorAll('.rv').forEach(n=>io.observe(n));

/* ===== SCROLL: progress, back-to-top, active link ===== */
const secs=[...document.querySelectorAll('main section')],links=[...document.querySelectorAll('#links a')];
addEventListener('scroll',()=>{const h=document.documentElement;
 $('#bar').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
 $('#top').classList.toggle('show',scrollY>500);
 let cur='';secs.forEach(s=>{if(scrollY+120>=s.offsetTop)cur=s.id});
 links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))},{passive:true});
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* ===== RIPPLE ===== */
document.addEventListener('click',e=>{const b=e.target.closest('.btn,button');if(!b)return;
 const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');
 s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
 b.append(s);setTimeout(()=>s.remove(),600)});

/* ===== CONTACT FORM (opens visitor's email app; no server needed) ===== */
$('#cf').onsubmit=e=>{e.preventDefault();
 location.href=`mailto:mishrakinnari@gmail.com?subject=${encodeURIComponent('Message from '+$('#n').value)}&body=${encodeURIComponent($('#m').value+'\n\n'+$('#e').value)}`;
 $('#fmsg').textContent='Opening your email app to send this message.'};
