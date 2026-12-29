const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NAMES={html:'HTML',css:'CSS',js:'JavaScript',python:'Python'};
const DESC={
 html:'ওয়েবসাইটের কাঠামো — শিরোনাম, লেখা, ছবি, লিংক, ফর্ম।',
 css:'ওয়েবসাইটের সাজ — রং, ফন্ট, লেআউট, মোবাইলে ঠিক দেখানো।',
 js:'ওয়েবসাইটের প্রাণ — বাটনে ক্লিক, হিসাব, গেম, অ্যাপের আচরণ।',
 python:'প্রোগ্রামিংয়ের ভিত — হিসাব, অটোমেশন, ডেটা, ভবিষ্যতে AI।'};
const MAKE={html:'নিজের প্রোফাইল পেজ',css:'সুন্দর, মোবাইল-বান্ধব ডিজাইন',js:'ক্যালকুলেটর / কুইজ গেম',python:'নম্বর-হিসাব প্রোগ্রাম / গেম'};
const L={html:window.CL_HTML||[],css:window.CL_CSS||[],js:window.CL_JS||[],python:window.CL_PYTHON||[]};
const ORDER=['html','css','js','python'];

/* ---------- progress (এই ব্রাউজারেই সেভ) ---------- */
let done={};try{done=JSON.parse(localStorage.getItem('cl_done')||'{}')}catch(e){}
const saveDone=()=>{try{localStorage.setItem('cl_done',JSON.stringify(done))}catch(e){}};
const doneCount=c=>L[c].filter(x=>done[c+'/'+x.id]).length;

/* ---------- home / list ---------- */
function courseCard(c){
  const n=L[c].length,d=doneCount(c),pct=n?Math.round(d/n*100):0;
  return `<a class="card" href="#course/${c}"><b>${NAMES[c]}</b>
  <p>${DESC[c]}</p>
  <div class="progress"><i style="width:${pct}%"></i></div>
  <span class="meta">${n}টা মডিউল · বেসিক → অ্যাডভান্সড${d?` · ${d}/${n} শেষ (${pct}%)`:''}<br>শেষে বানাবে: ${MAKE[c]}</span></a>`;
}
function paintHome(){
  $('cards').innerHTML=ORDER.map(courseCard).join('');
  $('cards2').innerHTML=ORDER.map(courseCard).join('');
  $('road').innerHTML=ORDER.map((c,i)=>`<a href="#course/${c}"><span class="step">ধাপ ${i+1}</span><b>${NAMES[c]}</b><span class="meta">${DESC[c]}</span></a>`).join('');
  const tiles=$('tiles');
  if(tiles)tiles.innerHTML=ORDER.map(c=>`<a class="tile ${c}" href="#course/${c}"><span class="play">▶</span><b>${NAMES[c]}</b><span>${DESC[c]}</span><span>১০ মডিউল · শেষে: ${MAKE[c]}</span></a>`).join('');
}

/* ---------- course overview ---------- */
function overview(c){
  const d=doneCount(c),n=L[c].length,pct=n?Math.round(d/n*100):0;
  const next=L[c].find(x=>!done[c+'/'+x.id])||L[c][0];
  $('overview').innerHTML=`
  <p class="tag">কোর্স</p><h2>${NAMES[c]}</h2><p class="lead">${DESC[c]}</p>
  <p>শেষে বানাবে: <b style="color:var(--ink)">${MAKE[c]}</b></p>
  <div class="progress" style="max-width:480px"><i style="width:${pct}%"></i></div>
  <p class="meta" style="color:var(--muted)">${d}/${n} মডিউল শেষ (${pct}%)</p>
  ${next?`<p><a class="btn hot" href="#course/${c}/${next.id}">${d?'যেখানে ছিলে সেখান থেকে শুরু':'প্রথম মডিউল শুরু করো'} »</a>
  <a class="btn" href="#${c}">${NAMES[c]} এডিটরে কোড লেখো</a></p>`:''}
  <div class="modlist">${L[c].map((x,i)=>`
    <a class="mod ${done[c+'/'+x.id]?'done':''}" href="#course/${c}/${x.id}">
      <span class="no">${done[c+'/'+x.id]?'✔':i+1}</span>
      <span class="grow"><b>${esc(x.title)}</b>
      <span class="meta">${esc(x.level)} · আনুমানিক ${x.mins||15} মিনিট${i===n-1?' · ⭐ প্রজেক্ট':''}</span></span>
      <span>»</span></a>`).join('')}</div>`;
}

/* ---------- syntax highlight ---------- */
const KW={python:'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield',
js:'await async break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return super switch this throw true try typeof undefined var void while yield'};
const BI={python:'print input len range int str float list dict set tuple sum min max abs round sorted enumerate zip map filter type open bool',
js:'console log document window Math JSON String Number Array Object alert setTimeout Date Promise parseInt'};
const span=(c,t)=>`<span class="${c}">${esc(t)}</span>`;
function paintCode(src,l){
  const kw=new Set((KW[l]||'').split(' ')),bi=new Set((BI[l]||'').split(' ')),fn=new Set();
  for(const m of src.matchAll(/\b(?:def|class|function)\s+([A-Za-z_$][\w$]*)/g))fn.add(m[1]);
  const com=l==='python'?'#.*':'\\/\\/.*|\\/\\*[\\s\\S]*?(?:\\*\\/|$)';
  const re=new RegExp('('+com+')|("{3}[\\s\\S]*?(?:"{3}|$)|"(?:\\\\.|[^"\\\\\\n])*"?|\'(?:\\\\.|[^\'\\\\\\n])*\'?|`(?:\\\\.|[^`\\\\])*`?)|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-z_$][\\w$]*)','g');
  let o='',i=0;
  for(const m of src.matchAll(re)){const t=m[0];
    const c=m[1]?'c':m[2]?'s':m[3]?'n':kw.has(t)?'k':fn.has(t)?'f':bi.has(t)?'b':'v';
    o+=esc(src.slice(i,m.index))+span(c,t);i=m.index+t.length;}
  return o+esc(src.slice(i));
}
function paintBy(src,re,cls){
  let o='',i=0;
  for(const m of src.matchAll(re)){const g=m.findIndex((x,j)=>j&&x!==undefined);
    o+=esc(src.slice(i,m.index))+span(cls[g-1],m[0]);i=m.index+m[0].length;}
  return o+esc(src.slice(i));
}
function highlight(src,l){
  if(l==='html')return paintBy(src,/(<!--[\s\S]*?(?:-->|$))|("[^"\n]*"|'[^'\n]*')|(<\/?[A-Za-z][\w-]*|\/?>)|([\w-]+(?==))/g,['c','s','t','a']);
  if(l==='css')return paintBy(src,/(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"|'[^'\n]*')|([\w-]+(?=\s*:[^{}]*(?:;|\}|$)))|(#[0-9a-fA-F]{3,8}\b|-?\d+(?:\.\d+)?(?:px|em|rem|%|s|vh|vw)?)|([.#]?[A-Za-z][\w-]*(?=[^{};]*\{))|([A-Za-z-]+)/g,['c','s','a','n','t','b']);
  return paintCode(src,l);
}

/* ---------- lesson page ---------- */
function codeBlock(c,code,label){
  return `<div class="block"><div><span>${label||NAMES[c]}</span><button data-copy>কপি</button></div><pre>${highlight(code,c)}</pre></div>`;
}
function lesson(c,i){
  const x=L[c][i],url=n=>'#course/'+c+'/'+L[c][n].id,base=url(i);let lv='';
  $('side').innerHTML=`<a href="#course/${c}">← ${NAMES[c]} কোর্স</a>`+L[c].map((l,n)=>
    (l.level!==lv?`<small>${lv=l.level}</small>`:'')+
    `<a href="${url(n)}" ${n===i?'aria-current="page"':''}>${done[c+'/'+l.id]?'✔ ':''}${n+1}. ${esc(l.title)}</a>`).join('');
  const paras=a=>(a||[]).map(s=>`<p>${esc(s)}</p>`).join('');
  $('lesson').innerHTML=`
  <p class="tag">${NAMES[c]} · মডিউল ${i+1} / ${L[c].length} · ${esc(x.level)} · আনুমানিক ${x.mins||15} মিনিট</p>
  <h1>${esc(x.title)}</h1>
  <div class="goals"><b>আজকে যা শিখবে</b><ul>${(x.goals||[]).map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>
  ${paras(x.story)}
  <h2>এটা কী, কেন লাগে</h2>${paras(x.what)}
  <h2>প্রথম উদাহরণ</h2>${codeBlock(c,x.ex)}
  <p><a class="btn hot" href="${base}/try">নিজে চালিয়ে দেখো »</a></p>
  <h2>ধরে ধরে বুঝি</h2><ul>${(x.line||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
  ${x.ex2?`<h2>আরেকটা বাস্তব উদাহরণ</h2>${x.ex2note?`<p>${esc(x.ex2note)}</p>`:''}${codeBlock(c,x.ex2)}`:''}
  ${x.try2?.length?`<h2>নিজে বদলে দেখো</h2><ol>${x.try2.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
  <p><a class="btn" href="${base}/try">এডিটরে গিয়ে বদলাও »</a></p>`:''}
  ${x.mistakes?.length?`<h2>সাধারণ ভুল</h2>${x.mistakes.map(m=>`
    <div class="mistake"><p><b style="color:#ff8089">✖ ভুল:</b></p>${codeBlock(c,m.bad)}
    <p><b style="color:var(--green)">✔ ঠিক:</b></p>${codeBlock(c,m.good)}
    <p>${esc(m.note)}</p></div>`).join('')}`:''}
  ${x.remember?`<div class="remember"><b>মনে রাখার কৌশল:</b> ${esc(x.remember)}</div>`:''}
  <h2>এবার তুমি করো</h2><p>${esc(x.task)}</p>
  <p><a class="btn hot" href="${base}/practice">অনুশীলন শুরু করো »</a></p>
  ${x.quiz?.length?`<h2>ছোট কুইজ</h2>${x.quiz.map((q,qi)=>`
    <div class="quiz"><p><b>${qi+1}. ${esc(q.q)}</b></p>
    ${q.opts.map((o,oi)=>`<button data-quiz="${qi}" data-opt="${oi}">${esc(o)}</button>`).join('')}
    <p class="quiz-msg" role="status"></p></div>`).join('')}`:''}
  ${x.summary?`<h2>সারসংক্ষেপ</h2><p>${esc(x.summary)}</p>`:''}
  <p><button class="btn ${done[c+'/'+x.id]?'':'hot'}" id="markDone">${done[c+'/'+x.id]?'✔ এই মডিউল শেষ করা আছে':'এই মডিউল শেষ করলাম ✔'}</button></p>
  <div class="lesson-nav">
    ${i>0?`<a class="btn" href="${url(i-1)}">← আগের: ${esc(L[c][i-1].title)}</a>`:'<span></span>'}
    ${i<L[c].length-1?`<a class="btn hot" href="${url(i+1)}">পরের: ${esc(L[c][i+1].title)} »</a>`:`<a class="btn hot" href="#course/${c}">কোর্স শেষ — তালিকায় ফিরো ✔</a>`}
  </div>`;
  $('lesson').querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{
    navigator.clipboard?.writeText(b.closest('.block').querySelector('pre').innerText);
    b.textContent='কপি হয়েছে ✔';setTimeout(()=>b.textContent='কপি',1500);});
  $('lesson').querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>{
    const q=x.quiz[+b.dataset.quiz],ok=+b.dataset.opt===q.ans;
    b.classList.add(ok?'right':'wrong');
    b.closest('.quiz').querySelector('.quiz-msg').textContent=ok?'✔ ঠিক!':'✖ হয়নি — আবার ভাবো, পাঠটা উপরে আছে।';});
  $('markDone').onclick=()=>{done[c+'/'+x.id]=true;saveDone();lesson(c,i);paintHome();};
}

/* ---------- editor ---------- */
const FREE={html:'<h1>Hello</h1>\n<p>Write your HTML here.</p>',
css:'h1 {\n  color: orangered;\n}\nbutton {\n  padding: 10px 20px;\n}',
js:'console.log("Hello");',
python:'name = input()\nprint("Hello", name)'};
let lang='html',mode='free',cur=null,runId=0,failed=false;
let code={...FREE},mine={...FREE},web={html:'<h1>আমার ওয়েবসাইট</h1>\n<p id="msg">বাটনে চাপ দাও</p>\n<button id="btn">চাপ দাও</button>',
css:'body { font-family: sans-serif; text-align: center; }\nh1 { color: orangered; }\nbutton { padding: 10px 22px; font-size: 17px; }',
js:'let n = 0;\ndocument.getElementById("btn").onclick = function() {\n  n = n + 1;\n  document.getElementById("msg").textContent = "চাপ দিয়েছো " + n + " বার";\n};'};
let webTab='html';
try{Object.assign(mine,JSON.parse(localStorage.getItem('cl_code')||'{}'));
    Object.assign(web,JSON.parse(localStorage.getItem('cl_web')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('cl_code',JSON.stringify(mine));
  localStorage.setItem('cl_web',JSON.stringify(web))}catch(e){}};
const curLang=()=>mode==='web'?webTab:lang;
function paint(){
  const s=code[curLang()]??'';
  $('hl').innerHTML=highlight(s,curLang())+'\n ';
  const n=s.split('\n').length;
  if($('nums').children.length!==n+2)
    $('nums').innerHTML=Array.from({length:n},(_,i)=>`<div>${i+1}</div>`).join('')+'<div style="visibility:hidden"></div>'.repeat(2);
  sync();
}
function sync(){$('hl').scrollTop=$('nums').scrollTop=$('code').scrollTop;$('hl').scrollLeft=$('code').scrollLeft}
const unmark=()=>[...$('nums').children].forEach(d=>d.classList.remove('x'));
function mark(n){const d=$('nums').children[n-1];if(d&&n<=(code[curLang()]||'').split('\n').length)d.classList.add('x')}
function lamp(cls,msg){$('status').className=cls;$('status').textContent=msg}
const out=t=>{$('log').textContent+=t};

/* বাংলা error বোঝানো */
function banglaError(m){
  const s=String(m);
  if(/NameError|is not defined/.test(s))return 'এই নামে কিছু বানাও নাই — বানানটা দেখো, আগে ভেরিয়েবল/ফাংশনটা বানিয়েছো তো?';
  if(/SyntaxError|invalid syntax|Unexpected/.test(s))return 'লেখার নিয়মে ভুল — বন্ধনী, কোটেশন (" "), কোলন (:) বা কমা বাদ পড়েছে কিনা দেখো।';
  if(/IndentationError|unexpected indent/.test(s))return 'লাইনের শুরুর ফাঁক (indent) ঠিক নেই — Python-এ ভিতরের লাইনগুলো সমান ফাঁক দিয়ে শুরু করতে হয়।';
  if(/TypeError/.test(s))return 'ভুল ধরনের জিনিস নিয়ে কাজ করতে গেছো — যেমন লেখার সাথে সংখ্যা যোগ করা। ধরনটা বদলে নাও (int()/str())।';
  if(/ZeroDivision|division by zero/.test(s))return 'শূন্য দিয়ে ভাগ করা যায় না।';
  if(/IndexError|out of range/.test(s))return 'তালিকার বাইরের নম্বর চেয়েছো — মনে রেখো গোনা শুরু হয় 0 থেকে।';
  if(/KeyError/.test(s))return 'ডিকশনারিতে এই নামের চাবি (key) নাই — বানান দেখো।';
  if(/Missing|Extra|Invalid|বন্ধ/.test(s))return 'ট্যাগ/বন্ধনী বন্ধ করা বা খোলায় ভুল আছে — জোড়াটা মিলিয়ে দেখো।';
  return '';
}
const lineAt=(s,i)=>s.slice(0,i).split('\n').length;
const blank=t=>t.replace(/[^\n]/g,' ');
function checkHTML(src){
  const s=src.replace(/<!--[\s\S]*?-->/g,blank)
    .replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(?=<\/\2>)/gi,(m,a,b,c)=>a+blank(c)),st=[];
  const VOID=/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/;
  for(const m of s.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'"<>])*?)(\/?)>/g)){
    const n=m[2].toLowerCase();if(VOID.test(n)||m[4]==='/')continue;
    if(!m[1])st.push([n,m.index]);
    else if(st.length&&st[st.length-1][0]===n)st.pop();
    else return [`বন্ধ করার ট্যাগ </${n}> মিলছে না`,lineAt(s,m.index)];}
  if(st.length)return [`<${st[st.length-1][0]}> ট্যাগটা বন্ধ করো নাই`,lineAt(s,st[st.length-1][1])];
}
function checkCSS(src){
  const s=src.replace(/\/\*[\s\S]*?\*\//g,blank),open=[];
  for(let i=0;i<s.length;i++){if(s[i]==='{')open.push(i);
    if(s[i]==='}'&&open.pop()===undefined)return ['বেশি "}" দিয়ে ফেলেছো',lineAt(s,i)];}
  if(open.length)return ['"}" দিয়ে বন্ধ করো নাই',lineAt(s,open[0])];
  for(const m of s.matchAll(/\{([^{}]*)\}/g)){let at=m.index+1;
    for(const line of m[1].split(';')){const start=at+line.search(/\S|$/);at+=line.length+1;
      if(!line.trim())continue;const i=line.indexOf(':');
      if(i<0||!CSS.supports(line.slice(0,i).trim(),line.slice(i+1).replace('!important','').trim()))
        return ['ভুল CSS: '+line.trim(),lineAt(s,start)];}}
  if(s.trim()&&!s.includes('{'))return ['"{ }" নাই — নিয়মটা বন্ধনীর ভিতরে লিখতে হয়',lineAt(s,s.search(/\S/))];
}
function score(){
  if(mode!=='practice')return;
  const good=!failed&&new RegExp(cur.check).test(code[lang]);
  $('result').textContent=failed?'ভুলটা ঠিক করে আবার রান করো।':
    good?'✔ সাবাশ! উত্তর ঠিক হয়েছে।':'এখনো হয়নি। প্রশ্নটা আবার পড়ে চেষ্টা করো — ইঙ্গিত বাটনও আছে।';
  $('result').style.color=good?'var(--green)':'var(--accent)';
  if(good){done[lang+'/'+cur.id]=true;saveDone();paintHome();}
}
const ok=()=>{if(!failed)lamp('good','✔ কোডে কোনো ভুল নেই।');score()};
function fail(m,n){
  failed=true;out(m+'\n');
  const bn=banglaError(m);if(bn)out('👉 '+bn+'\n');
  $('log').classList.add('err');
  if(n)mark(n);
  lamp('bad','✖ '+(n?n+' নম্বর লাইনে':'কোডে')+' ভুল আছে। '+(bn||''));
  score();
}
function run(){
  const id=++runId;failed=false;unmark();
  $('log').textContent='';$('log').classList.remove('err');$('frame').srcdoc='';
  lamp('run','চলছে...');
  if(mode!=='web'&&lang==='python'){
    const lines=$('stdin').value.split('\n');
    if(typeof Sk==='undefined'){fail('Python চালানোর ফাইল লোড হয়নি — ইন্টারনেট আছে কিনা দেখে আবার রান করো।');return;}
    Sk.configure({__future__:Sk.python3,execLimit:5000,
      output:t=>{if(id===runId)out(t)},inputfunTakesPrompt:true,
      inputfun:p=>{const v=lines.shift()??'';out((p||'')+v+'\n');return v;},
      read:f=>{if(!Sk.builtinFiles?.files[f])throw 'File not found: '+f;return Sk.builtinFiles.files[f];}});
    setTimeout(()=>Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,code.python,true))
      .then(()=>{if(id===runId)ok()},e=>{if(id===runId)fail(e.toString(),e.traceback?.[0]?.lineno||e.lineno)}),300);
    return;
  }
  const hook='<script>const P=(t,m)=>parent.postMessage({bc:'+id+',t,m},"*");'+
    'console.log=console.warn=console.info=(...a)=>P("log",a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" "));'+
    'console.error=(...a)=>P("err",a.join(" "));'+
    'onerror=(m,u,l)=>parent.postMessage({bc:'+id+',t:"err",m:String(m),l},"*");'+
    'onunhandledrejection=e=>P("err",String(e.reason));onload=()=>P("done")<\/script>';
  const demo='<h1>CodeLearn</h1><p>First paragraph.</p><p class="note">A note.</p><div class="box">A box.</div><button>Button</button>';
  let body;
  if(mode==='web')body='<style>'+web.css+'</style>'+web.html+'<script>'+web.js+'<\/script>';
  else body=lang==='html'?code.html:lang==='css'?'<style>'+code.css+'</style>'+demo
    :'<p id="demo">Demo text</p><button id="btn">Click</button><script>'+code.js+'<\/script>';
  $('frame').srcdoc='<meta charset="utf-8">'+hook+body;
  const bad=mode==='web'?null:lang==='html'?checkHTML(code.html):lang==='css'?checkCSS(code.css):null;
  if(bad)fail(...bad);
}
addEventListener('message',e=>{
  const d=e.data;if(e.source!==$('frame').contentWindow||!d||d.bc!==runId)return;
  if(d.t==='log')out(d.m+'\n');
  else if(d.t==='err')fail(d.m,(mode!=='web'&&lang==='js')?Math.max(0,d.l-1):0);
  else ok();
});

/* ---------- routing ---------- */
function route(){
  const p=location.hash.slice(1).split('/');
  const free=Object.hasOwn(L,p[0]),isWeb=p[0]==='web',inCourse=p[0]==='course';
  const [,c,id,m]=p,course=inCourse&&Object.hasOwn(L,c);
  const i=course?Math.max(0,L[c].findIndex(x=>x.id===id)):0;
  const isLesson=course&&!!id&&L[c].some(x=>x.id===id);
  const isLab=isLesson&&(m==='try'||m==='practice');
  $('p-home').hidden=free||isWeb||inCourse;
  $('p-list').hidden=!inCourse||course;
  $('p-overview').hidden=!(course&&!isLesson);
  $('p-course').hidden=!(isLesson&&!isLab);
  $('p-lab').hidden=!(isLab||free||isWeb);
  $('menu').classList.toggle('on',isLesson&&!isLab);
  $('side').classList.remove('show');
  document.body.classList.remove('show-out');
  const nav=free?p[0]:isWeb?'web':inCourse?'course':'home';
  document.querySelectorAll('header nav a').forEach(a=>
    a.hash==='#'+nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  runId++;
  if(course&&!isLesson)overview(c);
  if(isLesson&&!isLab)lesson(c,i);
  if(isLab||free||isWeb){
    mode=isWeb?'web':free?'free':m;
    lang=free?p[0]:c;cur=isLab?L[c][i]:null;
    if(isWeb){code={...web};}
    else code[lang]=free?mine[lang]:m==='try'?cur.ex:cur.start;
    $('title').textContent=isWeb?'ওয়েবসাইট বানাও — HTML + CSS + JS একসাথে':
      free?NAMES[lang]+' কোড লেখো':(m==='try'?'চালিয়ে দেখো: ':'অনুশীলন: ')+cur.title;
    $('tip').textContent=isWeb?'উপরে HTML / CSS / JS ট্যাব বদলে তিনটাই লেখো, তারপর রান করো। তোমার কোড এই ব্রাউজারেই সেভ থাকবে।':
      free?'এখানে নিজের '+NAMES[lang]+' কোড লিখে "রান করো" চাপো। কোড এই ব্রাউজারেই সেভ থাকবে।':
      m==='try'?'কোড বদলাও, তারপর "রান করো" চাপো। ভয় নেই — ভাঙলে "আবার শুরু" আছে।':cur.task;
    $('back').hidden=free||isWeb;
    if(isLab)$('back').href='#course/'+c+'/'+cur.id;
    $('hintBtn').hidden=mode!=='practice';$('hint').hidden=true;
    $('webTabs').hidden=!isWeb;
    $('codeLabel').textContent=isWeb?'কোড — '+webTab.toUpperCase():'কোড — '+NAMES[lang];
    $('stdin').hidden=isWeb||lang!=='python';
    $('stdin').value=free?'Rafi':(cur&&cur.stdin)||'5';
    $('frame').hidden=!isWeb&&lang==='python';
    $('code').value=code[curLang()];$('result').textContent='';
    paint();
    if(mode!=='practice')run();
    else{unmark();$('log').textContent='';$('frame').srcdoc='';lamp('','উত্তর লিখে "রান করো" চাপো।');}
  }
  scrollTo(0,0);
}

/* ---------- editor events ---------- */
$('menu').onclick=()=>$('side').classList.toggle('show');
$('code').oninput=e=>{
  code[curLang()]=e.target.value;
  if(mode==='free'){mine[lang]=code[lang];keep();}
  if(mode==='web'){web[webTab]=code[webTab];keep();}
  unmark();lamp('','"রান করো" চেপে দেখো।');$('result').textContent='';paint();
};
$('code').onscroll=sync;
$('code').onkeydown=e=>{
  const t=e.target;
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run();}
  else if(e.key==='Tab'){e.preventDefault();
    t.setRangeText('    ',t.selectionStart,t.selectionEnd,'end');
    t.dispatchEvent(new Event('input'));}
  else if(e.key==='Enter'){ /* auto-indent */
    const before=t.value.slice(0,t.selectionStart);
    const line=before.slice(before.lastIndexOf('\n')+1);
    const indent=(line.match(/^\s*/)[0])+( /[:{(\[]\s*$/.test(line)?'    ':'');
    if(indent){e.preventDefault();
      t.setRangeText('\n'+indent,t.selectionStart,t.selectionEnd,'end');
      t.dispatchEvent(new Event('input'));}
  }
};
$('run').onclick=()=>{run();if(innerWidth<=860)document.body.classList.add('show-out');
  document.querySelectorAll('#labTabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab==='out'));};
$('reset').onclick=()=>{
  if(mode==='free'){mine[lang]=FREE[lang];keep();}
  if(mode==='web'){web={html:'<h1>আমার ওয়েবসাইট</h1>\n<p>এখানে লেখো</p>',css:'h1 { color: orangered; }',js:'console.log("Hello");'};keep();}
  route();};
$('hintBtn').onclick=()=>{if(cur){$('hint').hidden=false;$('hint').textContent='💡 ইঙ্গিত: '+(cur.hint||'পাঠটা আবার পড়ো।');}};
document.querySelectorAll('#labTabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#labTabs button').forEach(x=>x.classList.toggle('on',x===b));
  document.body.classList.toggle('show-out',b.dataset.tab==='out');});
document.querySelectorAll('#webTabs button').forEach(b=>b.onclick=()=>{
  webTab=b.dataset.web;
  document.querySelectorAll('#webTabs button').forEach(x=>x.classList.toggle('on',x===b));
  $('codeLabel').textContent='কোড — '+webTab.toUpperCase();
  $('code').value=code[webTab];paint();});
let fontSize=14;
const setFont=d=>{fontSize=Math.min(20,Math.max(11,fontSize+d));
  document.documentElement.style.setProperty('--code-size',fontSize+'px');paint();};
$('fontPlus').onclick=()=>setFont(1);
$('fontMinus').onclick=()=>setFont(-1);

$('year').textContent=new Date().getFullYear();
paintHome();
addEventListener('hashchange',route);
route();

/* ===== animation: scroll reveal, counter, wave cards, genre tabs ===== */
(function(){
  const AV={html:['</>','#14b8a6'],css:['{ }','#a855f7'],js:['JS','#f59e0b'],python:['Py','#3b82f6']};
  const wc=$('waveCards');
  if(wc)wc.innerHTML=ORDER.map(c=>`<a class="wcard" href="#course/${c}">
    <span class="avatar" style="background:${AV[c][1]}">${AV[c][0]}</span>
    <b style="display:block">${NAMES[c]}</b><small>১০ মডিউল</small></a>`).join('');

  const pills=$('genrePills');
  function genre(c){
    document.querySelectorAll('#genrePills button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));
    $('genreList').innerHTML=L[c].slice(0,4).map((x,i)=>
      `<a href="#course/${c}/${x.id}" style="animation-delay:${i*0.08}s"><span><b>${esc(x.title)}</b><br>
      <small style="color:var(--muted)">${esc(x.level)} · ${x.mins||15} মিনিট</small></span><span class="play">▶</span></a>`).join('');
    const card=$('genreCard');
    card.style.background={html:'linear-gradient(160deg,#14b8a6,#0f766e)',css:'linear-gradient(160deg,#a855f7,#6d28d9)',
      js:'linear-gradient(160deg,#f59e0b,#ea580c)',python:'linear-gradient(160deg,#3b82f6,#1d4ed8)'}[c];
    card.innerHTML=`<b>${NAMES[c]}</b><p style="color:#ffffffdd">${DESC[c]}</p><span>শেষে বানাবে: ${MAKE[c]}</span>`;
    $('genreStart').href='#course/'+c;
  }
  if(pills){pills.innerHTML=ORDER.map(c=>`<button data-c="${c}">#${NAMES[c]}</button>`).join('');
    pills.querySelectorAll('button').forEach(b=>b.onclick=()=>genre(b.dataset.c));
    genre('html');}

  /* scroll reveal */
  const targets=document.querySelectorAll('#p-home section > .wrap > *, .mod, #lesson > *');
  targets.forEach((el,i)=>{el.classList.add('reveal');if(i%4===1)el.classList.add('d1');if(i%4===2)el.classList.add('d2');});
  if(!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('in'));}else{
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  targets.forEach(el=>io.observe(el));}

  /* counter count-up (আসল সংখ্যা: ৪ কোর্স, ৪০ মডিউল) */
  const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
  document.querySelectorAll('[data-count]').forEach(el=>{
    const end=+el.dataset.count;let cur=0;
    const step=()=>{cur+=Math.max(1,Math.round(end/90));
      if(cur>=end){el.textContent=bn(end);return;}
      el.textContent=bn(cur);requestAnimationFrame(step);};
    step();});
})();
