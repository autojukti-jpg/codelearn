# CodeLearn: প্রতিটা কোর্স/পাঠের আসল URL পেজ বানায় (index.html-এর কপি, নিজস্ব title/description/canonical)
import pathlib, re, json, subprocess
root = pathlib.Path(__file__).parent
base = "https://code.autojukti.com"
shell = (root/"index.html").read_text()
data = json.loads(subprocess.check_output(["node","-e","""
global.window={};const fs=require('fs');
for(const c of ['html','css','js','python','rust'])eval(fs.readFileSync('data/'+c+'.js','utf8'));
const out={};for(const c of ['html','css','js','python','rust'])
 out[c]=window['CL_'+c.toUpperCase()].map(x=>({id:x.id,title:x.title,level:x.level,what:(Array.isArray(x.what)?x.what.join(' '):(x.what||'')).replace(/<[^>]+>/g,'').slice(0,150)}));
console.log(JSON.stringify(out));"""], cwd=root))
NAMES={'html':'HTML','css':'CSS','js':'JavaScript','python':'Python','rust':'Rust'}
DESC={'html':'ওয়েবসাইটের কাঠামো — শিরোনাম, লেখা, ছবি, লিংক, ফর্ম।',
'css':'ওয়েবসাইটের সাজ — রং, ফন্ট, লেআউট, মোবাইলে ঠিক দেখানো।',
'js':'ওয়েবসাইটের প্রাণ — বাটনে ক্লিক, হিসাব, গেম, অ্যাপের আচরণ।',
'python':'প্রোগ্রামিংয়ের ভিত — হিসাব, অটোমেশন, ডেটা, ভবিষ্যতে AI।','rust':'দ্রুত আর নিরাপদ প্রোগ্রাম — সিস্টেম, গেম, বড় সফটওয়্যারের ভাষা।'}
urls=["/","/about.html","/contact.html","/privacy.html","/courses/","/web/"]
def page(path,title,desc):
    s=shell
    s=s.replace('src="/app.js"','src="/app.js?v=20261230"')
    s=re.sub(r'<title>.*?</title>',f'<title>{title}</title>',s,flags=re.S)
    s=re.sub(r'(<meta name="description" content=")[^"]*(")',r'\g<1>'+desc.replace('"','')+r'\g<2>',s)
    s=re.sub(r'(<link rel="canonical" href=")[^"]*(")',r'\g<1>'+base+path+r'\g<2>',s)
    s=re.sub(r'(<meta property="og:title" content=")[^"]*(")',r'\g<1>'+title+r'\g<2>',s)
    s=re.sub(r'(<meta property="og:description" content=")[^"]*(")',r'\g<1>'+desc.replace('"','')+r'\g<2>',s)
    s=re.sub(r'(<meta property="og:url" content=")[^"]*(")',r'\g<1>'+base+path+r'\g<2>',s)
    d=root/path.strip('/'); d.mkdir(parents=True,exist_ok=True)
    (d/"index.html").write_text(s); urls.append(path)
page("/courses/","সব কোর্স — CodeLearn | HTML, CSS, JavaScript, Python, Rust বাংলায়","বাংলায় ফ্রি কোডিং কোর্স বেছে নাও — HTML, CSS, JavaScript, Python, Rust। প্রতিটা ১০ মডিউল, এডিটর আর কুইজসহ। Made by AutoJukti.")
page("/web/","ওয়েবসাইট বানাও — HTML + CSS + JS একসাথে | CodeLearn","ব্রাউজারেই HTML, CSS আর JavaScript একসাথে লিখে নিজের ওয়েবসাইট বানাও। ফ্রি, ফোনেই চলবে।")
for c,lessons in data.items():
    page(f"/{c}/",f"{NAMES[c]} কোর্স বাংলায় — CodeLearn",f"{DESC[c]} ১০টা মডিউল বাংলায়, নিজে কোড লিখে রান করার এডিটরসহ। ফ্রি।")
    page(f"/editor/{c}/",f"{NAMES[c]} এডিটর — কোড লিখে রান করো | CodeLearn",f"ব্রাউজারেই {NAMES[c]} কোড লেখো আর রান করো। ভুল হলে বাংলা ব্যাখ্যা। ফ্রি।")
    for x in lessons:
        page(f"/{c}/{x['id']}/",f"{x['title']} — {NAMES[c]} বাংলায় | CodeLearn",(x['what'] or DESC[c]).strip())
        page(f"/{c}/{x['id']}/try/",f"চালিয়ে দেখো: {x['title']} — {NAMES[c]} | CodeLearn",f"{x['title']} পাঠের কোড নিজে বদলে রান করে দেখো।")
        page(f"/{c}/{x['id']}/practice/",f"অনুশীলন: {x['title']} — {NAMES[c]} | CodeLearn",f"{x['title']} পাঠের অনুশীলন — নিজে কোড লিখে যাচাই করো, ইঙ্গিতসহ।")
sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for u in urls:
    pr='1.0' if u=='/' else '0.8' if u.count('/')<=2 else '0.6'
    sm+=f"  <url><loc>{base}{u}</loc><changefreq>weekly</changefreq><priority>{pr}</priority></url>\n"
(root/"sitemap.xml").write_text(sm+"</urlset>\n")
print(len(urls),"pages")
