/* AutoJukti traffic beacon — first in file on purpose, runs before anything can error */
(function(){try{var d=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'mobile':'desktop';var e='';var b=JSON.stringify({site:'codelearn',page:location.pathname,referrer:document.referrer||'',device:d,email:e});if(navigator.sendBeacon){navigator.sendBeacon('https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/autojukti-traffic',new Blob([b],{type:'text/plain'}));}else{fetch('https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/autojukti-traffic',{method:'POST',headers:{'Content-Type':'text/plain'},body:b,keepalive:true}).catch(function(){});}}catch(_){}})();

const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NAMES={html:'HTML',css:'CSS',js:'JavaScript',python:'Python',rust:'Rust'};
const DESC={
 html:'ওয়েবসাইটের কাঠামো — শিরোনাম, লেখা, ছবি, লিংক, ফর্ম।',
 css:'ওয়েবসাইটের সাজ — রং, ফন্ট, লেআউট, মোবাইলে ঠিক দেখানো।',
 js:'ওয়েবসাইটের প্রাণ — বাটনে ক্লিক, হিসাব, গেম, অ্যাপের আচরণ।',
 python:'প্রোগ্রামিংয়ের ভিত — হিসাব, অটোমেশন, ডেটা, ভবিষ্যতে AI।',
 rust:'দ্রুত আর নিরাপদ প্রোগ্রাম — সিস্টেম, গেম, বড় সফটওয়্যারের ভাষা।'};
const MAKE={html:'নিজের প্রোফাইল পেজ',css:'সুন্দর, মোবাইল-বান্ধব ডিজাইন',js:'ক্যালকুলেটর / কুইজ গেম',python:'নম্বর-হিসাব প্রোগ্রাম / গেম',rust:'নম্বর-হিসাব ও গ্রেড প্রোগ্রাম'};
const L={html:window.CL_HTML||[],css:window.CL_CSS||[],js:window.CL_JS||[],python:window.CL_PYTHON||[],rust:window.CL_RUST||[]};
const ORDER=['html','css','js','python','rust'];

/* ---------- progress (এই ব্রাউজারেই সেভ) ---------- */
let done={};try{done=JSON.parse(localStorage.getItem('cl_done')||'{}')}catch(e){}
const saveDone=()=>{try{localStorage.setItem('cl_done',JSON.stringify(done))}catch(e){}try{document.dispatchEvent(new Event('cl-progress'))}catch(e){}};
const doneCount=c=>L[c].filter(x=>done[c+'/'+x.id]).length;

/* ---------- home / list ---------- */
function courseCard(c){
  const n=L[c].length,d=doneCount(c),pct=n?Math.round(d/n*100):0;
  return `<a class="card c-${c}" href="/${c}/"><span class="card-ic">${{html:"&lt;/&gt;",css:"{ }",js:"JS",python:"Py",rust:"Rs"}[c]}</span><b>${NAMES[c]}</b>
  <p>${DESC[c]}</p>
  <div class="progress"><i style="width:${pct}%"></i></div>
  <span class="meta">${bn(n)}টা মডিউল · বেসিক → অ্যাডভান্সড${d?` · ${bn(d)}/${bn(n)} শেষ (${bn(pct)}%)`:''}<br>শেষে বানাবে: ${MAKE[c]}</span></a>`;
}
function paintHome(){
  $('cards2').innerHTML=ORDER.map(courseCard).join('');
  $('myDone').textContent=bn(ORDER.reduce((s,c)=>s+doneCount(c),0));
}
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* ---------- course overview ---------- */
function overview(c){
  const d=doneCount(c),n=L[c].length,pct=n?Math.round(d/n*100):0;
  const next=L[c].find(x=>!done[c+'/'+x.id])||L[c][0];
  $('overview').innerHTML=`
  <p><a class="backlink" href="/courses/">← সব কোর্সে ফিরো</a></p><p class="tag">কোর্স</p><h2>${NAMES[c]}</h2><p class="lead">${DESC[c]}</p>
  <p>শেষে বানাবে: <b style="color:var(--ink)">${MAKE[c]}</b></p>
  <div class="progress" style="max-width:480px"><i style="width:${pct}%"></i></div>
  <p class="meta" style="color:var(--muted)">${bn(d)}/${bn(n)} মডিউল শেষ (${bn(pct)}%)</p>
  ${next?`<p><a class="btn hot" href="/${c}/${next.id}/">${d?'যেখানে ছিলে সেখান থেকে শুরু':'প্রথম মডিউল শুরু করো'} »</a>
  <a class="btn" href="/editor/${c}/">${NAMES[c]} এডিটরে কোড লেখো</a></p>`:''}
  <div class="modlist">${L[c].map((x,i)=>`
    <a class="mod ${done[c+'/'+x.id]?'done':''}" href="/${c}/${x.id}/">
      <span class="no">${done[c+'/'+x.id]?'✔':bn(i+1)}</span>
      <span class="grow"><b>${esc(x.title)}</b>
      <span class="meta">${esc(x.level)} · আনুমানিক ${bn(x.mins||15)} মিনিট${i===n-1?' · ⭐ প্রজেক্ট':''}</span></span>
      <span>»</span></a>`).join('')}</div>`;
}

/* ---------- syntax highlight ---------- */
const KW={rust:'fn let mut const if else match for while loop return struct enum impl trait pub use mod break continue in ref move self Self true false',
python:'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield',
js:'await async break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return super switch this throw true try typeof undefined var void while yield'};
const BI={rust:'println print vec String Vec HashMap Option Result Some None Ok Err i32 i64 u32 usize f64 bool char str',
python:'print input len range int str float list dict set tuple sum min max abs round sorted enumerate zip map filter type open bool',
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
  const x=L[c][i],url=n=>'/'+c+'/'+L[c][n].id+'/',base=url(i).slice(0,-1);let lv='';
  $('side').innerHTML=`<a href="/${c}/">← ${NAMES[c]} কোর্স</a>`+L[c].map((l,n)=>
    (l.level!==lv?`<small>${lv=l.level}</small>`:'')+
    `<a href="${url(n)}" ${n===i?'aria-current="page"':''}>${done[c+'/'+l.id]?'✔ ':''}${bn(n+1)}. ${esc(l.title)}</a>`).join('');
  const paras=a=>(a||[]).map(s=>`<p>${esc(s)}</p>`).join('');
  $('lesson').innerHTML=`
  <p class="tag">${NAMES[c]} · মডিউল ${bn(i+1)} / ${bn(L[c].length)} · ${esc(x.level)} · আনুমানিক ${bn(x.mins||15)} মিনিট</p>
  <h1>${esc(x.title)}</h1>
  <div class="goals"><b>আজকে যা শিখবে</b><ul>${(x.goals||[]).map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>
  ${paras(x.story)}
  <h2>এটা কী, কেন লাগে</h2>${paras(x.what)}
  <h2>প্রথম উদাহরণ</h2>${codeBlock(c,x.ex)}
  <p><a class="btn hot" href="${base}/try/">নিজে চালিয়ে দেখো »</a></p>
  <h2>ধরে ধরে বুঝি</h2><ul>${(x.line||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
  ${x.ex2?`<h2>আরেকটা বাস্তব উদাহরণ</h2>${x.ex2note?`<p>${esc(x.ex2note)}</p>`:''}${codeBlock(c,x.ex2)}`:''}
  ${x.try2?.length?`<h2>নিজে বদলে দেখো</h2><ol>${x.try2.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
  <p><a class="btn" href="${base}/try/">এডিটরে গিয়ে বদলাও »</a></p>`:''}
  ${x.mistakes?.length?`<h2>সাধারণ ভুল</h2>${x.mistakes.map(m=>`
    <div class="mistake"><p><b style="color:#ff8089">✖ ভুল:</b></p>${codeBlock(c,m.bad)}
    <p><b style="color:var(--green)">✔ ঠিক:</b></p>${codeBlock(c,m.good)}
    <p>${esc(m.note)}</p></div>`).join('')}`:''}
  ${x.remember?`<div class="remember"><b>মনে রাখার কৌশল:</b> ${esc(x.remember)}</div>`:''}
  <h2>এবার তুমি করো</h2><p>${esc(x.task)}</p>
  <p><a class="btn hot" href="${base}/practice/">অনুশীলন শুরু করো »</a></p>
  ${x.quiz?.length?`<h2>ছোট কুইজ</h2>${x.quiz.map((q,qi)=>`
    <div class="quiz"><p><b>${bn(qi+1)}. ${esc(q.q)}</b></p>
    ${q.opts.map((o,oi)=>`<button data-quiz="${qi}" data-opt="${oi}">${esc(o)}</button>`).join('')}
    <p class="quiz-msg" role="status"></p></div>`).join('')}`:''}
  <!-- AD: lesson-middle --><div class="ad-slot" data-ad="lesson-middle" hidden></div>
  ${x.summary?`<h2>সারসংক্ষেপ</h2><p>${esc(x.summary)}</p>`:''}
  <p><button class="btn ${done[c+'/'+x.id]?'':'hot'}" id="markDone">${done[c+'/'+x.id]?'✔ এই মডিউল শেষ করা আছে':'এই মডিউল শেষ করলাম ✔'}</button></p>
  <div class="lesson-nav">
    ${i>0?`<a class="btn" href="${url(i-1)}">← আগের: ${esc(L[c][i-1].title)}</a>`:'<span></span>'}
    ${i<L[c].length-1?`<a class="btn hot" href="${url(i+1)}">পরের: ${esc(L[c][i+1].title)} »</a>`:`<a class="btn hot" href="/${c}/">কোর্স শেষ — তালিকায় ফিরো ✔</a>`}
  </div>
  <!-- AD: lesson-bottom --><div class="ad-slot" data-ad="lesson-bottom" hidden></div>`;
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
python:'name = input()\nprint("Hello", name)',
rust:'fn main() {\n    println!("Hello from Rust!");\n}'};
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
  if(/cannot find value|not found in this scope/.test(s))return 'এই নামে কিছু বানাও নাই — বানানটা দেখো, আগে let দিয়ে বানিয়েছো তো?';
  if(/cannot assign twice to immutable|cannot borrow.*mutable/.test(s))return 'এই ভেরিয়েবলটা বদলানো যাবে না — বদলাতে চাইলে let-এর পরে mut লেখো: let mut x = ...';
  if(/mismatched types/.test(s))return 'ধরন মিলছে না — যেখানে সংখ্যা দরকার সেখানে লেখা দিয়েছো, বা উল্টোটা।';
  if(/borrow of moved value|use of moved value/.test(s))return 'Ownership: জিনিসটা আগেই দিয়ে দিয়েছো (move হয়ে গেছে), তাই আবার ব্যবহার করা যাবে না। ধার দিতে চাইলে & ব্যবহার করো।';
  if(/expected `;`|expected expression/.test(s))return 'লেখার নিয়মে ভুল — সেমিকোলন (;) বা বন্ধনী বাদ পড়েছে কিনা দেখো।';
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
  const why=banglaError(m);if(why)out('👉 '+why+'\n');
  $('log').classList.add('err');
  if(n)mark(n);
  lamp('bad','✖ '+(n?bn(n)+' নম্বর লাইনে':'কোডে')+' ভুল আছে। '+why);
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
  if(mode!=='web'&&lang==='rust'){
    lamp('run','Rust compile হচ্ছে... একটু অপেক্ষা করো');
    fetch('https://play.rust-lang.org/execute',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({channel:'stable',mode:'debug',edition:'2021',crateType:'bin',tests:false,code:code.rust,backtrace:false})})
    .then(r=>r.json()).then(d=>{if(id!==runId)return;
      if(d.success){out(d.stdout||'');ok();}
      else{const err=(d.stderr||'').split('\n').filter(l=>!/^\s*Compiling|^\s*Finished|^\s*Running/.test(l)).join('\n').trim();
        const m=err.match(/src\/main\.rs:(\d+):/);fail(err||'Rust কোডে ভুল আছে।',m?+m[1]:0);}})
    .catch(()=>{if(id===runId)fail('Rust চালানো যায়নি — ইন্টারনেট আছে কিনা দেখে আবার রান করো।');});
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
  // পুরনো hash লিংক (#course/html/intro) আসল URL-এ পাঠাও
  const h=location.hash.slice(1);
  if(h&&h!=='home'){
    const hp=h.split('/');
    let dest='/';
    if(hp[0]==='course'&&hp[1])dest='/'+hp.slice(1).join('/')+'/';
    else if(hp[0]==='course')dest='/courses/';
    else if(hp[0]==='web')dest='/web/';
    else if(Object.hasOwn(L,hp[0]))dest='/editor/'+hp[0]+'/';
    if(dest!==location.pathname){location.replace(dest);return;}
  }
  const seg=location.pathname.split('/').filter(Boolean);
  let p;
  if(seg.length===0)p=['home'];
  else if(seg[0]==='courses')p=['course'];
  else if(seg[0]==='web')p=['web'];
  else if(seg[0]==='editor')p=[seg[1]];
  else if(Object.hasOwn(L,seg[0]))p=['course',seg[0],seg[1],seg[2]];
  else p=['home'];
  const free=seg[0]==='editor'&&Object.hasOwn(L,p[0]),isWeb=p[0]==='web',inCourse=p[0]==='course';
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
  document.querySelectorAll('#labTabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab==='code'));
  const navPath=free?'/editor/'+p[0]+'/':isWeb?'/web/':inCourse?'/courses/':'/';
  document.querySelectorAll('header nav a').forEach(a=>
    new URL(a.href).pathname===navPath?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const on=document.querySelector('header nav a[aria-current]');
  if(on)on.parentElement.scrollLeft=on.offsetLeft-on.parentElement.offsetLeft-60;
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
    if(isLab)$('back').href='/'+c+'/'+cur.id+'/';
    $('hintBtn').hidden=mode!=='practice';$('hint').hidden=true;
    $('webTabs').hidden=!isWeb;
    $('codeLabel').textContent=isWeb?'কোড — '+webTab.toUpperCase():'কোড — '+NAMES[lang];
    $('stdin').hidden=isWeb||lang!=='python';
    $('stdin').value=free?'Rafi':(cur&&cur.stdin)||'5';
    $('frame').hidden=!isWeb&&(lang==='python'||lang==='rust');
    $('code').value=code[curLang()];$('result').textContent='';
    paint();
    if(mode!=='practice')run();
    else{unmark();$('log').textContent='';$('frame').srcdoc='';lamp('','উত্তর লিখে "রান করো" চাপো।');}
  }
  scrollTo({top:0,behavior:'instant'});
  if(window.CLFX)CLFX.page();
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
$('run').onclick=()=>{run();if(innerWidth<=900)document.body.classList.add('show-out');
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

/* ===== হোমপেজের সাজ আর অ্যানিমেশন ===== */
var CLFX=(function(){
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AV={html:['</>','#14b8a6'],css:['{ }','#9b4dea'],js:['JS','#f08c16'],python:['Py','#3b72ee'],rust:['Rs','#de4a2b']};
  const ALL=ORDER.flatMap(c=>L[c].map(x=>({c,x})));
  const href=({c,x})=>`/${c}/${x.id}/`;

  $('allMods').textContent=$('modTotal').textContent=bn(ALL.length);
  $('quizTotal').textContent=bn(ALL.reduce((s,m)=>s+(m.x.quiz?.length||0),0));

  /* হিরোর হেলানো কার্ড */
  const shot=(c,inner,dark)=>`<div class="shot g-${c}"><b>${NAMES[c]}</b><div class="scr${dark?' dark':''}">${inner}</div></div>`;
  const cols=[
    [shot('css','<h4>সাজ</h4>রং, ফন্ট, ফাঁকা জায়গা<br><span class="fake-btn">বাটন</span>'),
     shot('python','>>> 7 * 6\n42\n>>> len("কোড")\n3',1),
     shot('html','<h4>ছবি আর লিংক</h4>🏞️ 🔗<br>&lt;img&gt; &lt;a&gt;'),
     shot('js','if (mark >= 33) {\n  "পাস"\n}',1)],
    [shot('js','<h4>কাউন্টার</h4>চাপ দিয়েছো ৫ বার<br><span class="fake-btn">+ ১</span>'),
     shot('html','<h4>আমার পেজ</h4>আমি রাফি। কোড শিখছি।<br><u>আমার কাজ</u>'),
     shot('python','for d in range(3):\n  print("দিন", d+1)\n\nদিন 1\nদিন 2\nদিন 3',1),
     shot('css','h1 {\n  color: coral;\n}',1)],
    [shot('html','&lt;h1&gt;হ্যালো&lt;/h1&gt;\n&lt;p&gt;প্রথম লেখা&lt;/p&gt;',1),
     shot('css','<h4>Flexbox</h4>🟪 🟪 🟪<br>পাশাপাশি সাজানো'),
     shot('js','<h4>কুইজ গেম</h4>২ + ৩ = ?<br><span class="fake-btn">৫ ✔</span>'),
     shot('python','<h4>রেজাল্ট</h4>মোট: ২৪৫<br>গ্রেড: A')]];
  $('wall').innerHTML='<div class="wall-in">'+cols.map(a=>`<div class="col">${a.join('')}</div>`).join('')+'</div>';

  /* চলন্ত মডিউল কার্ড (দুই সারি, জোড়া করে — যাতে লুপে ফাঁক না পড়ে) */
  const mixed=[];for(let i=0;i<10;i++)ORDER.forEach(c=>L[c][i]&&mixed.push({c,x:L[c][i],i}));
  const mcard=(m,copy)=>`<a class="mcard g-${m.c}" href="${href(m)}"${copy?' aria-hidden="true" tabindex="-1"':''}>
    <span class="badge">${NAMES[m.c]} · ${bn(m.i+1)}</span><pre>${esc(m.x.ex.split('\n').slice(0,3).join('\n'))}</pre><b>${esc(m.x.title)}</b><span class="play">▶</span></a>`;
  [['row1',0],['row2',1]].forEach(([id,k])=>{
    const list=mixed.filter((_,i)=>Math.floor(i/4)%2===k);
    $(id).innerHTML=list.map(m=>mcard(m)).join('')+list.map(m=>mcard(m,true)).join('');});

  $('waveCards').innerHTML=ORDER.map((c,i)=>`<a class="wcard" href="/${c}/">
    <span class="avatar" style="background:${AV[c][1]}">${esc(AV[c][0])}</span><b>${NAMES[c]}</b><small>ধাপ ${bn(i+1)} · ${bn(L[c].length)} মডিউল</small></a>`).join('');

  /* ভাষা বাছাই */
  let g=0;
  function genre(i){
    g=(i+ORDER.length)%ORDER.length;const c=ORDER[g];
    document.querySelectorAll('#genrePills button').forEach((b,n)=>{b.classList.toggle('on',n===g);b.setAttribute('aria-pressed',n===g)});
    $('genreList').innerHTML=L[c].slice(0,4).map((x,n)=>`<a href="${href({c,x})}" style="animation-delay:${n*.09}s">
      <span><b>${esc(x.title)}</b><small>${esc(x.level)} · ${bn(x.mins||15)} মিনিট</small></span><span class="play">▶</span></a>`).join('');
    const old=$('genreCard'),card=old.cloneNode(false);
    card.className='genre-card g-'+c;card.href='/'+c+'/';
    card.innerHTML=`<i>${esc(AV[c][0])}</i><b>${NAMES[c]}</b><span>শেষে বানাবে: ${MAKE[c]}</span>`;
    old.replaceWith(card);
    $('genreStart').href='/'+c+'/';
  }
  $('genrePills').innerHTML=ORDER.map(c=>`<button type="button">#${NAMES[c]}</button>`).join('');
  [...$('genrePills').children].forEach((b,i)=>b.onclick=()=>genre(i));
  $('gPrev').onclick=()=>genre(g-1);$('gNext').onclick=()=>genre(g+1);genre(0);

  /* সাধারণ ভুলের স্লাইডার (পাঠ থেকেই নেওয়া) */
  const mis=[];for(const i of [0,1,2])ORDER.forEach(c=>{const x=L[c][i],m=x?.mistakes?.[0];if(m)mis.push({c,x,m})});
  $('slider').innerHTML=mis.map(o=>`<a class="mis" href="${href(o)}">
    <header><span style="background:${AV[o.c][1]}">${esc(AV[o.c][0])}</span><div><b>${esc(o.x.title)}</b><small>${NAMES[o.c]}</small></div></header>
    <pre class="bad">✖ ${esc(o.m.bad)}</pre><pre class="good">✔ ${esc(o.m.good)}</pre><p>${esc(o.m.note)}</p></a>`).join('');
  const step=d=>{const s=$('slider'),w=s.firstElementChild.offsetWidth+18;
    const end=s.scrollLeft>=s.scrollWidth-s.clientWidth-4;
    if(d>0&&end)s.scrollTo({left:0,behavior:'smooth'});else s.scrollBy({left:d*w,behavior:'smooth'});};
  $('mPrev').onclick=()=>step(-1);$('mNext').onclick=()=>step(1);

  /* পাঠ খোঁজা */
  const box=$('search'),q=$('q');
  function find(){
    const t=q.value.trim().toLowerCase();
    const hit=ALL.filter(({c,x})=>!t||[NAMES[c],x.title,x.id,x.level,...(x.goals||[])].join(' ').toLowerCase().includes(t));
    $('qRes').innerHTML=hit.map(m=>`<a href="${href(m)}">${esc(m.x.title)}<small>${NAMES[m.c]} · ${esc(m.x.level)}</small></a>`).join('')
      ||'<p>কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করো।</p>';
  }
  const open=()=>{if(!box.open){q.value='';find();box.showModal();q.focus();}};
  $('searchBtn').onclick=open;document.querySelector('[data-search]').onclick=open;
  $('qClose').onclick=()=>box.close();q.oninput=find;
  box.onclick=e=>{if(e.target===box||e.target.closest('a'))box.close()};

  /* টাইপ হওয়া কোড — শুধু চোখের সামনে থাকলে চলে */
  const SRC='for i in range(1, 4):\n    print("দিন", i)\nprint("শাবাশ!")',OUT='দিন 1\nদিন 2\nদিন 3\nশাবাশ!';
  const typer=$('typer'),term=$('term');let n=0,seen=false,timer=0;
  function type(){
    timer=0;if(!seen)return;
    n=n>SRC.length?0:n+1;
    typer.innerHTML=highlight(SRC.slice(0,n),'python');term.textContent=n>SRC.length?OUT:'';
    timer=setTimeout(type,n>SRC.length?3200:65);
  }
  if(calm){typer.innerHTML=highlight(SRC,'python');term.textContent=OUT;}

  /* স্ক্রল করলে ধাপে ধাপে ভেসে ওঠা */
  const EASE='cubic-bezier(.22,.8,.24,1)';
  const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{
    if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.style.opacity='';
    el.animate([{opacity:0,translate:'0 56px',scale:.97},{opacity:1,translate:'0 0',scale:1}],
      {duration:1000,delay:(+el.dataset.rv||0)+Math.min(k++,6)*70,easing:EASE,fill:'backwards'});
  })},{rootMargin:'0px 0px -6% 0px'});
  function reveal(list){if(calm)return;list.forEach(el=>{el.style.opacity=0;io.observe(el)})}

  /* স্ক্রিনের বাইরের সেকশন থামানো */
  const pause=new IntersectionObserver(es=>es.forEach(e=>{
    e.target.classList.toggle('paused',!e.isIntersecting);
    if(e.target.classList.contains('freedom')&&!calm){seen=e.isIntersecting;if(seen&&!timer)type();}
  }),{rootMargin:'80px'});
  document.querySelectorAll('#p-home>section').forEach(s=>pause.observe(s));
  reveal(document.querySelectorAll('#p-home [data-rv]'));

  return{page(){
    if(box.open)box.close();
    const v=[...document.querySelectorAll('.page,#p-course')].find(p=>!p.hidden);
    if(!v||v.id==='p-home'||calm)return;
    v.classList.remove('page-in');void v.offsetWidth;v.classList.add('page-in');
    reveal(v.querySelectorAll('.mod,.card'));
  }};
})();
CLFX.page();

/* ---------- login + account progress (Student Tools-এর একই account) ---------- */
(function(){
  var SB_URL='https://lpmulscoglychlyyhyal.supabase.co';
  var SB_KEY='sb_publishable_BRKaI8iv92OcD3RkgUYJVg_vlGx0zgS';
  var icon=document.querySelector('.icons a[aria-label="আমার অগ্রগতি"]');
  if(!icon)return;
  icon.removeAttribute('href');icon.setAttribute('role','button');icon.style.cursor='pointer';
  icon.setAttribute('aria-label','লগইন / আমার প্রোফাইল');
  var dlg=document.createElement('dialog');dlg.id='clAuth';dlg.setAttribute('aria-label','লগইন ও প্রোফাইল');
  dlg.innerHTML='<div class="cla-box"><button type="button" class="cla-x" aria-label="বন্ধ করো">✕</button><div class="cla-body"></div></div>';
  document.body.appendChild(dlg);
  var body=dlg.querySelector('.cla-body');
  dlg.querySelector('.cla-x').onclick=function(){dlg.close()};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  var sb=null,user=null,mode='login',msg='';
  function loadSb(cb){
    if(window.supabase){cb();return}
    var s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload=cb;s.onerror=function(){msg='ইন্টারনেটে সমস্যা, আবার চেষ্টা করো।';paint()};
    document.head.appendChild(s);
  }
  function client(){if(!sb)sb=window.supabase.createClient(SB_URL,SB_KEY);return sb}
  function totalDone(){return ORDER.reduce(function(s,c){return s+doneCount(c)},0)}
  function lastLesson(){
    try{return JSON.parse(localStorage.getItem('cl_last')||'null')}catch(e){return null}
  }
  function nextLesson(){
    for(var i=0;i<ORDER.length;i++){var c=ORDER[i];
      for(var j=0;j<L[c].length;j++){if(!done[c+'/'+L[c][j].id])return{c:c,x:L[c][j]}}}
    return null;
  }
  function progressHtml(){
    var rows=ORDER.map(function(c){
      var n=L[c].length,d=doneCount(c),p=n?Math.round(d/n*100):0;
      var nx=L[c].find(function(x){return !done[c+'/'+x.id]});
      return '<div class="cla-row"><div class="cla-row-t"><b>'+NAMES[c]+'</b><span>'+bn(d)+'/'+bn(n)+' শেষ ('+bn(p)+'%)</span></div>'+
        '<div class="progress"><i style="width:'+p+'%"></i></div>'+
        (nx?'<a class="cla-next" href="/'+c+'/'+nx.id+'/">▶ '+(d?'এখান থেকে আবার শুরু':'শুরু করো')+': '+esc(nx.title)+'</a>':'<span class="cla-next">✔ পুরো কোর্স শেষ!</span>')+'</div>';
    }).join('');
    var last=lastLesson();
    return '<p class="cla-sum">মোট <b>'+bn(totalDone())+'টা</b> মডিউল শেষ করেছো।</p>'+rows+
      (last&&last.url?'<p><a class="btn hot small" href="'+esc(last.url)+'">শেষ যেখানে ছিলে সেখান থেকে চালিয়ে যাও »</a></p>':'');
  }
  function paint(){
    if(user){
      var name=(user.user_metadata&&user.user_metadata.full_name)||user.email||'';
      body.innerHTML='<h3>আমার প্রোফাইল</h3><p class="cla-mail">'+esc(name)+'</p>'+
        '<p class="cla-note">তোমার অগ্রগতি অ্যাকাউন্টে সেভ হচ্ছে — অন্য ফোন/কম্পিউটারে লগইন করলেও একই অগ্রগতি পাবে।</p>'+
        progressHtml()+(msg?'<p class="cla-msg">'+esc(msg)+'</p>':'')+
        '<button type="button" class="btn small" id="claOut">লগআউট</button>';
      body.querySelector('#claOut').onclick=function(){
        client().auth.signOut().then(function(){user=null;msg='লগআউট হয়েছে।';paint()});
      };
      return;
    }
    body.innerHTML='<h3>'+(mode==='login'?'লগইন করো':'অ্যাকাউন্ট খোলো')+'</h3>'+
      '<p class="cla-note">Student Tools-এর অ্যাকাউন্ট দিয়েই লগইন হবে। লগইন করলে কতটুকু শেষ করেছো আর কোথা থেকে আবার শুরু করবে — সব অ্যাকাউন্টে সেভ থাকবে, অন্য device-এও।</p>'+
      '<button type="button" class="btn cla-google" id="claGoogle">Google দিয়ে লগইন</button>'+
      '<p class="cla-or">অথবা ইমেইল দিয়ে</p>'+
      '<form id="claForm"><label>ইমেইল<input type="email" id="claEmail" required autocomplete="email"></label>'+
      '<label>পাসওয়ার্ড<input type="password" id="claPass" required minlength="6" autocomplete="'+(mode==='login'?'current-password':'new-password')+'"></label>'+
      (msg?'<p class="cla-msg">'+esc(msg)+'</p>':'')+
      '<button type="submit" class="btn hot cla-wide">'+(mode==='login'?'লগইন':'অ্যাকাউন্ট খোলো')+'</button></form>'+
      '<p class="cla-switch">'+(mode==='login'?'অ্যাকাউন্ট নেই? <a href="#" id="claSwap">অ্যাকাউন্ট খোলো</a>':'অ্যাকাউন্ট আছে? <a href="#" id="claSwap">লগইন করো</a>')+'</p>'+
      '<p class="cla-note">লগইন ছাড়াও সব পাঠ ফ্রি পড়া যাবে, অগ্রগতি এই ব্রাউজারেই সেভ থাকবে।</p>';
    body.querySelector('#claSwap').onclick=function(e){e.preventDefault();mode=mode==='login'?'signup':'login';msg='';paint()};
    body.querySelector('#claGoogle').onclick=function(){
      client().auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
    };
    body.querySelector('#claForm').onsubmit=function(e){
      e.preventDefault();
      var email=body.querySelector('#claEmail').value.trim();
      var pass=body.querySelector('#claPass').value;
      msg='একটু অপেক্ষা করো…';paint();
      var p=mode==='login'
        ?client().auth.signInWithPassword({email:email,password:pass})
        :client().auth.signUp({email:email,password:pass,options:{emailRedirectTo:location.origin+location.pathname}});
      p.then(function(r){
        if(r.error){msg=/confirm/i.test(r.error.message)?'ইমেইল এখনো কনফার্ম হয়নি — inbox/spam দেখো।':/invalid/i.test(r.error.message)?'ইমেইল বা পাসওয়ার্ড ভুল।':r.error.message;paint();return}
        if(mode==='signup'&&!r.data.session){msg='অ্যাকাউন্ট খোলা হয়েছে! ইমেইলে confirm link গেছে, ওইটা চাপলেই লগইন হবে।';mode='login';paint();return}
        user=r.data.user;msg='লগইন হয়েছে! অগ্রগতি অ্যাকাউন্টে সেভ হচ্ছে।';syncFromAccount();paint();
      }).catch(function(){msg='সমস্যা হয়েছে, আবার চেষ্টা করো।';paint()});
    };
  }
  function syncFromAccount(){
    if(!user)return;
    var md=user.user_metadata||{};
    var remote=md.cl_done||{};
    var changed=false;
    Object.keys(remote).forEach(function(k){if(remote[k]&&!done[k]){done[k]=true;changed=true}});
    if(changed){saveDone();try{paintHome()}catch(e){}}
    if(md.cl_last&&!lastLesson()){try{localStorage.setItem('cl_last',JSON.stringify(md.cl_last))}catch(e){}}
    pushToAccount();
  }
  var pushTimer=0;
  function pushToAccount(){
    if(!user||!sb)return;
    clearTimeout(pushTimer);
    pushTimer=setTimeout(function(){
      sb.auth.updateUser({data:{cl_done:done,cl_last:lastLesson()}}).then(function(r){
        if(r.data&&r.data.user)user=r.data.user;
      }).catch(function(){});
    },600);
  }
  /* lesson page-e thakle "shesh kothay chilam" mone rakho */
  var m=location.pathname.match(/^\/(html|css|js|python|rust)\/([^\/]+)\/?$/);
  if(m&&L[m[1]]&&L[m[1]].some(function(x){return x.id===m[2]})){
    try{localStorage.setItem('cl_last',JSON.stringify({url:location.pathname,at:Date.now()}))}catch(e){}
  }
  document.addEventListener('cl-progress',pushToAccount);
  icon.addEventListener('click',function(e){e.preventDefault();msg='';paint();dlg.showModal();loadSb(function(){paint()})});
  loadSb(function(){
    client().auth.getSession().then(function(r){
      user=r.data.session?r.data.session.user:null;
      if(user)syncFromAccount();
    }).catch(function(){});
    client().auth.onAuthStateChange(function(_e,session){
      var was=!!user;user=session?session.user:null;
      if(user&&!was)syncFromAccount();
      if(dlg.open)paint();
    });
  });
})();

/* Autojukti Bd Facebook + Messenger links in footer (Emon order 2 Jan 2027) */
document.addEventListener('DOMContentLoaded',function(){try{var f=document.querySelector('footer .muted')||document.querySelector('footer');if(!f||document.getElementById('aj-social-links'))return;var d=document.createElement('p');d.id='aj-social-links';d.style.marginTop='10px';d.innerHTML='<a href="https://www.facebook.com/profile.php?id=61598056629935" target="_blank" rel="noopener" style="display:inline-block;padding:8px 18px;border-radius:999px;background:#1877F2;color:#fff;font-weight:700;text-decoration:none;margin-right:8px">Facebook</a><a href="https://m.me/61598056629935" target="_blank" rel="noopener" style="display:inline-block;padding:8px 18px;border-radius:999px;background:linear-gradient(135deg,#00B2FF,#006AFF);color:#fff;font-weight:700;text-decoration:none">Messenger</a>';f.appendChild(d);}catch(e){}});
