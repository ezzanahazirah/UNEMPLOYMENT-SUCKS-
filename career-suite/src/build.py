import re,sys
import os
HERE=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(HERE,'base.html')).read()
suite=open(os.path.join(HERE,'suite.js')).read()
def rep(old,new,count=1):
    global src
    n=src.count(old)
    if n<1: sys.exit('MISSING: '+old[:80])
    src=src.replace(old,new,count)
# meta/title
rep('<meta name="theme-color" content="#f5c400">','<meta name="theme-color" content="#17140f">')
rep('content="Bilingual (English / Bahasa Melayu) interview preparation guide and mini-game for any job role at any company in Malaysia and Sarawak."','content="Bilingual (English / Bahasa Melayu) career suite for Malaysia and Sarawak: ATS resume, government CV, cover letters, job search and tracker, HR and labour law guide, and interview prep."')
rep('<meta property="og:title" content="Interview PrepPass — Universal Interview Guide (EN/BM)">','<meta property="og:title" content="Unemployment Sucks · Career Suite (EN/BM)">')
rep('content="Flashcards, quiz, cheat sheet, dress code and checklist for your next interview in Malaysia and Sarawak."','content="Resume, CV, cover letter, job search, HR and law, and interview prep for Malaysia and Sarawak, in English and Bahasa Melayu."')
rep('<title>Interview PrepPass</title>','<title>Career Suite</title>')
# header
rep('''  <div class="brand"><i aria-hidden="true">✓</i><span>Interview PrepPass</span></div>''','''  <div class="brand"><i aria-hidden="true">✓</i><span>Unemployment Sucks</span></div>
  <label class="cand"><span class="sr" data-t="cand">Candidate</span><select id="cand"></select></label>''')
rep('''  <button type="button" class="btn" id="openSetup" aria-haspopup="dialog">⚙️ <span class="t" data-t="setup">Set up</span></button>
 </div>
</header>''','''  <button type="button" class="btn" id="openSetup" aria-haspopup="dialog" hidden>⚙️ <span class="t" data-t="setup">Set up</span></button>
 </div>
 <nav class="mainnav" aria-label="Sections"><div class="wrap">
  <button type="button" id="n-home">🏠 <span data-t="nHome">Home</span></button>
  <button type="button" id="n-profile">👤 <span data-t="nProfile">Profile</span></button>
  <button type="button" id="n-docs">📄 <span data-t="nDocs">Documents</span></button>
  <button type="button" id="n-jobs">🔎 <span data-t="nJobs">Jobs</span></button>
  <button type="button" id="n-law">⚖️ <span data-t="nLaw">HR &amp; Law</span></button>
  <button type="button" id="n-interview">🎯 <span data-t="nInterview">Interview prep</span></button>
 </div></nav>
</header>
<section class="sect" id="s-home" hidden><div class="wrap" id="homeBody"></div></section>
<section class="sect" id="s-profile" hidden><div class="wrap" id="profileBody"></div></section>
<section class="sect" id="s-docs" hidden><div class="wrap" id="docsBody"></div></section>
<section class="sect" id="s-jobs" hidden><div class="wrap" id="jobsBody"></div></section>
<section class="sect" id="s-law" hidden><div class="wrap" id="lawBody"></div></section>
<div id="s-interview" hidden>''')
rep('''</main>

<footer>''','''</main>
</div>

<footer>''')
rep('<p><b>Interview PrepPass</b> · <span data-t="foot1">Reusable template: works for any job role, any company, anywhere in Malaysia and Sarawak.</span></p>','<p><span data-t="foot1s">Unemployment Sucks · Career Suite: documents, job search, HR &amp; law, and interview prep for Malaysia and Sarawak.</span></p>')
# CSS
rep('.tabs{position:sticky;top:calc(56px + env(safe-area-inset-top,0px));','.tabs{position:sticky;top:var(--toph,104px);')
css=open(os.path.join(HERE,'suite.css')).read()
rep('#printSheet{display:none}','#printSheet{display:none}\n'+css)
rep(' .top,.hero,.share,.tabs,main,footer,.modal,.toast{display:none!important}',' .top,.hero,.share,.tabs,main,footer,.modal,.toast,.sect,#s-interview{display:none!important}')
# script
rep("const NS='preppass.v1.';","""const G={get(k,d){try{const v=localStorage.getItem('us.g.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('us.g.'+k,JSON.stringify(v))}catch(e){}}};
let PROFILES=G.get('profiles',null);if(!Array.isArray(PROFILES)||!PROFILES.length){PROFILES=[{id:'demo',name:'Demo (sample)'}];G.set('profiles',PROFILES)}
let ACTIVE=G.get('active','demo');if(!PROFILES.some(p=>p.id===ACTIVE))ACTIVE=PROFILES[0].id;
const NS='us.v1.'+ACTIVE+'.';""")
rep("let lang=store.get('lang',","let lang=G.get('lang',")
rep("$('#lang-en').onclick=()=>{lang='en';store.set('lang',lang);applyLang()};","$('#lang-en').onclick=()=>{lang='en';G.set('lang',lang);applyLang()};")
rep("$('#lang-ms').onclick=()=>{lang='ms';store.set('lang',lang);applyLang()};","$('#lang-ms').onclick=()=>{lang='ms';G.set('lang',lang);applyLang()};")
rep("window.addEventListener('hashchange',()=>show(location.hash.slice(1)));","window.addEventListener('hashchange',()=>route(location.hash));")
rep("document.addEventListener('keydown',e=>{if($('#m-qa').hidden||","document.addEventListener('keydown',e=>{if(curSect!=='interview'||$('#m-qa').hidden||")
rep("function renderAll(){renderPass();renderCompany();renderQA();renderCheat();renderCheck();updateShare()}","function renderAll(){renderPass();renderCompany();renderQA();renderCheat();renderCheck();updateShare();renderSuite()}")
rep("window.addEventListener('beforeprint',buildPrint);","window.addEventListener('beforeprint',()=>{if(printMode==='interview')buildPrint()});")
rep("""/* ---------- boot ---------- */
resetOrder(false);
applyLang();
show((location.hash||'').slice(1)||'company');""",suite+"""
/* ---------- boot ---------- */
const setTop=()=>document.documentElement.style.setProperty('--toph',$('.top').offsetHeight+'px');
window.addEventListener('resize',setTop);
resetOrder(false);
applyLang();
route(location.hash);
setTop();""")
open(os.path.join(HERE,'..','index.html'),'w').write(src)
print(len(src))
