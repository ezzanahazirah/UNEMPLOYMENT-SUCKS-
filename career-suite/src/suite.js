/* ================= CAREER SUITE (profiles, documents, jobs, HR & law) ================= */
const U={
en:{nHome:'Home',nProfile:'Profile',nDocs:'Documents',nJobs:'Jobs',nLaw:'HR & Law',nInterview:'Interview prep',
cand:'Candidate',newCand:'+ New candidate',
h_title:'Your career command centre',h_sub:'Build your documents, find jobs in Kuching and Sarawak, know your rights, and prepare for the interview. One person per profile, nothing mixed.',
h_for:'Working for',h_apps:'Applications tracked',h_int:'Interview readiness',h_kw:'Profile completeness',
go_profile:'Fill in the profile once',go_profile_d:'Everything else (resume, CV, cover letters, job matching) is built from it.',
go_docs:'Make your documents',go_docs_d:'ATS resume, government / academic CV, cover letter, certified-copy checklist.',
go_jobs:'Find & track jobs',go_jobs_d:'Search 15+ Malaysian and Sarawak portals in one tap, score each job against your skills, get ready-to-paste cover notes.',
go_law:'Know the rules',go_law_d:'Sarawak Labour Ordinance, EPF, SOCSO, EIS, tax, unfair dismissal, in plain words, for employees and employers.',
go_int:'Prepare for the interview',go_int_d:'Company research, flashcards, quiz, cheat sheet, dress code and checklist.',
sampleP:'Sample person: every detail here is made up. Replace it with real details or add a new candidate.',
p_h:'Candidate profile',p_sub:'Type it once. It saves automatically on this device, only for this candidate.',
p_basic:'Basic details',p_name:'Full name',p_head:'Target job title',p_phone:'Phone',p_email:'Email',p_town:'Home town / area',p_origin:'Where are you from?',o_swk:'Sarawak',o_my:'Other Malaysian state',o_fr:'Outside Malaysia',p_link:'LinkedIn or portfolio link',p_notice:'Notice period (e.g. 1 month, immediate)',
p_sum:'Short summary (2–3 lines)',p_skills:'Skills',p_hard:'Hard skills (tools, software, licences) — separate with commas',p_soft:'Soft skills — separate with commas',p_langs:'Languages and level',
p_edu:'Education (SPM upwards)',e_level:'Level',e_inst:'School / university',e_field:'Course / field',e_year:'Year',e_grade:'Result (CGPA / grades)',
p_exp:'Work experience (newest first)',x_title:'Job title',x_comp:'Company',x_place:'Place',x_from:'From',x_to:'To',x_bul:'What you achieved — one per line. Start with a verb and add a number.',
p_extra:'Extras',p_certs:'Certificates & licences',p_cocu:'Co-curricular / volunteering',p_refs:'Referees',
add:'+ Add',remove:'Remove',del:'Delete this candidate',delSure:'Tap again to delete for good',rename:'Rename',
pdpa:'Privacy: do not store your MyKad number here. Only share IC copies when an employer asks, and only through their official channel (Personal Data Protection Act 2010).',
d_h:'Documents',d_sub:'Built from the active profile. Edit the profile and these update. Print or save as PDF, or copy the plain text into online forms.',
d_res:'ATS resume',d_cv:'Government / academic CV',d_cl:'Cover letter',d_cert:'Certified-copy checklist',d_ats:'ATS keyword check',
printDoc:'Print / Save as PDF',copyTxt:'Copy as plain text',
r_sum:'Profile',r_skills:'Skills',r_exp:'Work experience',r_edu:'Education',r_certs:'Certificates',r_langs:'Languages',r_cocu:'Co-curricular',r_refs:'Referees',
ats_tips:'ATS tips: one column, standard headings, no photos or tables, file named Name_Resume.pdf, and use the exact words from the job ad where they are true for you.',
cv_note:'For SPA and e-Recruitment Sarawak, fill in every level from SPM with grades, and attach certified copies (see the checklist).',
cl_company:'Company',cl_role:'Job title',cl_to:'Addressed to (name or “Hiring Manager”)',cl_where:'Where you saw the job',cl_why:'One real reason you want this company',cl_win:'Your best achievement for this job',
cert_spa:'SPA (federal)',cert_ers:'e-Recruitment Sarawak',cert_pvt:'Private / GLC',
cert_who:'Who can certify copies?',cert_who_b:'Always follow the list in your call letter or the portal, because it is the final word. Commonly listed certifiers include a Commissioner for Oaths, a government officer of Grade 41 or above, a school principal, or (for Sarawak) a community leader such as a Ketua Kampung, Penghulu or Tuai Rumah.',
cert_mqa:'Degree from a private or overseas university? Check MQA accreditation on the Malaysian Qualifications Register (MQR). For government jobs, overseas degrees may need JPA recognition (eSisraf).',
ats_h:'Does your profile match this job ad?',ats_paste:'Paste the job ad text here',ats_run:'Check match',ats_score:'Keyword match',ats_have:'Ad words you already show',ats_miss:'Ad words missing from your profile',ats_note:'This counts words only. Add a missing word only if it is true for you.',
j_h:'Find jobs in Kuching & Sarawak',j_sub:'Pick keywords and an area, then open each portal with the search ready. Nothing is applied for you: you always press Submit yourself.',
j_kw:'Keywords',j_area:'Area',j_go:'Portals',j_glc:'Government & Sarawak GLCs',j_home:'opens home page',
imm:'Not from Sarawak? Sarawak runs its own immigration control. Before accepting a job here, check with the Immigration Department (Sarawak) whether you need a work pass or permit.',
t_h:'Rapid-apply tracker',t_sub:'Save each job you find. Paste the ad to score it against your skills and get a ready-to-paste cover note and screening answers.',
t_add:'+ Add job',t_title:'Job title',t_comp:'Company',t_loc:'Location',t_plat:'Platform',t_url:'Job link',t_jd:'Job ad text (optional, for scoring)',t_status:'Status',t_save:'Save job',t_none:'No jobs saved yet. Add your first one above.',
st:{saved:'Saved',applied:'Applied',interview:'Interview',offer:'Offer',rejected:'Not successful'},
t_note:'Cover note',t_screen:'Screening answers',t_prep:'Prep this interview',t_open:'Open ad',t_copy:'Copy',t_match:'match',t_noscore:'no ad text',
sc_sal:'Expected salary',sc_sal_a:'RM____ to RM____ per month, depending on the full package. (Research 5–10 similar ads first.)',sc_notice:'Notice period / start date',sc_why:'Why are you interested in this role?',sc_avail:'When are you available for an interview?',sc_avail_a:'I am available on weekdays and can attend online or in person at short notice.',
l_h:'HR & labour law, in plain words',l_sub:'Key rules for jobs in Sarawak and Malaysia. Switch between the employee and employer view. Each fact links to where it comes from.',
l_emp:'I am an employee / job seeker',l_er:'I am an employer / HR',l_src:'Source',l_disc:'General information, not legal advice. Laws change: confirm with the Labour Department of Sarawak (JTK Sarawak), the agency named, or a lawyer before acting.',
foot1s:'Unemployment Sucks · Career Suite: documents, job search, HR & law, and interview prep for Malaysia and Sarawak.'},
ms:{nHome:'Utama',nProfile:'Profil',nDocs:'Dokumen',nJobs:'Kerja',nLaw:'HR & Undang-undang',nInterview:'Persediaan temuduga',
cand:'Calon',newCand:'+ Calon baharu',
h_title:'Pusat kawalan kerjaya anda',h_sub:'Sediakan dokumen, cari kerja di Kuching dan Sarawak, kenali hak anda, dan bersedia untuk temuduga. Satu orang satu profil, tiada yang bercampur.',
h_for:'Untuk',h_apps:'Permohonan dijejak',h_int:'Kesediaan temuduga',h_kw:'Kelengkapan profil',
go_profile:'Isi profil sekali sahaja',go_profile_d:'Semua yang lain (resume, CV, surat iringan, padanan kerja) dibina daripadanya.',
go_docs:'Sediakan dokumen',go_docs_d:'Resume ATS, CV kerajaan / akademik, surat iringan, senarai semak salinan diakui sah.',
go_jobs:'Cari & jejak kerja',go_jobs_d:'Cari di 15+ portal Malaysia dan Sarawak dengan satu tekan, nilai setiap kerja ikut kemahiran anda, dapatkan nota iringan sedia tampal.',
go_law:'Kenali peraturan',go_law_d:'Ordinan Buruh Sarawak, KWSP, PERKESO, SIP, cukai, buang kerja tidak adil, dalam bahasa mudah, untuk pekerja dan majikan.',
go_int:'Bersedia untuk temuduga',go_int_d:'Kajian syarikat, kad imbas, kuiz, nota ringkas, panduan pakaian dan senarai semak.',
sampleP:'Contoh sahaja: semua butiran di sini rekaan. Gantikan dengan butiran sebenar atau tambah calon baharu.',
p_h:'Profil calon',p_sub:'Taip sekali. Ia disimpan automatik dalam peranti ini, untuk calon ini sahaja.',
p_basic:'Butiran asas',p_name:'Nama penuh',p_head:'Jawatan sasaran',p_phone:'Telefon',p_email:'E-mel',p_town:'Bandar / kawasan',p_origin:'Anda berasal dari mana?',o_swk:'Sarawak',o_my:'Negeri lain di Malaysia',o_fr:'Luar Malaysia',p_link:'Pautan LinkedIn atau portfolio',p_notice:'Tempoh notis (cth. 1 bulan, serta-merta)',
p_sum:'Ringkasan diri (2–3 baris)',p_skills:'Kemahiran',p_hard:'Kemahiran teknikal (alat, perisian, lesen) — pisahkan dengan koma',p_soft:'Kemahiran insaniah — pisahkan dengan koma',p_langs:'Bahasa dan tahap',
p_edu:'Pendidikan (SPM ke atas)',e_level:'Peringkat',e_inst:'Sekolah / universiti',e_field:'Kursus / bidang',e_year:'Tahun',e_grade:'Keputusan (PNGK / gred)',
p_exp:'Pengalaman kerja (terkini dahulu)',x_title:'Jawatan',x_comp:'Syarikat',x_place:'Tempat',x_from:'Dari',x_to:'Hingga',x_bul:'Pencapaian anda — satu setiap baris. Mula dengan kata kerja dan tambah angka.',
p_extra:'Tambahan',p_certs:'Sijil & lesen',p_cocu:'Kokurikulum / sukarelawan',p_refs:'Rujukan',
add:'+ Tambah',remove:'Buang',del:'Padam calon ini',delSure:'Tekan sekali lagi untuk padam terus',rename:'Tukar nama',
pdpa:'Privasi: jangan simpan nombor MyKad di sini. Kongsi salinan IC hanya apabila majikan minta, dan hanya melalui saluran rasmi mereka (Akta Perlindungan Data Peribadi 2010).',
d_h:'Dokumen',d_sub:'Dibina daripada profil aktif. Kemas kini profil dan dokumen ini ikut berubah. Cetak atau simpan sebagai PDF, atau salin teks biasa ke borang dalam talian.',
d_res:'Resume ATS',d_cv:'CV kerajaan / akademik',d_cl:'Surat iringan',d_cert:'Senarai salinan diakui sah',d_ats:'Semakan kata kunci ATS',
printDoc:'Cetak / Simpan PDF',copyTxt:'Salin teks biasa',
r_sum:'Profil',r_skills:'Kemahiran',r_exp:'Pengalaman kerja',r_edu:'Pendidikan',r_certs:'Sijil',r_langs:'Bahasa',r_cocu:'Kokurikulum',r_refs:'Rujukan',
ats_tips:'Tip ATS: satu lajur, tajuk standard, tiada gambar atau jadual, nama fail Nama_Resume.pdf, dan guna perkataan tepat daripada iklan kerja jika benar tentang anda.',
cv_note:'Untuk SPA dan e-Recruitment Sarawak, isi setiap peringkat dari SPM bersama gred, dan lampirkan salinan diakui sah (lihat senarai semak).',
cl_company:'Syarikat',cl_role:'Jawatan',cl_to:'Ditujukan kepada (nama atau “Pengurus Pengambilan”)',cl_where:'Di mana anda lihat iklan',cl_why:'Satu sebab sebenar anda mahu syarikat ini',cl_win:'Pencapaian terbaik anda untuk kerja ini',
cert_spa:'SPA (persekutuan)',cert_ers:'e-Recruitment Sarawak',cert_pvt:'Swasta / GLC',
cert_who:'Siapa boleh mengesahkan salinan?',cert_who_b:'Sentiasa ikut senarai dalam surat panggilan atau portal, kerana itulah yang muktamad. Pengesah yang biasa disenaraikan termasuk Pesuruhjaya Sumpah, pegawai kerajaan Gred 41 ke atas, pengetua sekolah, atau (di Sarawak) ketua masyarakat seperti Ketua Kampung, Penghulu atau Tuai Rumah.',
cert_mqa:'Ijazah dari universiti swasta atau luar negara? Semak akreditasi MQA dalam Daftar Kelayakan Malaysia (MQR). Untuk kerja kerajaan, ijazah luar negara mungkin perlu pengiktirafan JPA (eSisraf).',
ats_h:'Adakah profil anda sepadan dengan iklan ini?',ats_paste:'Tampal teks iklan kerja di sini',ats_run:'Semak padanan',ats_score:'Padanan kata kunci',ats_have:'Perkataan iklan yang sudah ada',ats_miss:'Perkataan iklan yang tiada dalam profil',ats_note:'Ini kira perkataan sahaja. Tambah perkataan yang tiada hanya jika ia benar tentang anda.',
j_h:'Cari kerja di Kuching & Sarawak',j_sub:'Pilih kata kunci dan kawasan, kemudian buka setiap portal dengan carian sedia. Tiada permohonan dibuat untuk anda: anda sentiasa tekan Hantar sendiri.',
j_kw:'Kata kunci',j_area:'Kawasan',j_go:'Portal',j_glc:'Kerajaan & GLC Sarawak',j_home:'buka laman utama',
imm:'Bukan dari Sarawak? Sarawak mempunyai kawalan imigresen sendiri. Sebelum menerima kerja di sini, semak dengan Jabatan Imigresen (Sarawak) sama ada anda perlukan pas atau permit kerja.',
t_h:'Penjejak mohon pantas',t_sub:'Simpan setiap kerja yang anda jumpa. Tampal iklan untuk menilai padanan kemahiran dan dapatkan nota iringan serta jawapan saringan sedia tampal.',
t_add:'+ Tambah kerja',t_title:'Jawatan',t_comp:'Syarikat',t_loc:'Lokasi',t_plat:'Platform',t_url:'Pautan kerja',t_jd:'Teks iklan (pilihan, untuk penilaian)',t_status:'Status',t_save:'Simpan kerja',t_none:'Belum ada kerja disimpan. Tambah yang pertama di atas.',
st:{saved:'Disimpan',applied:'Dimohon',interview:'Temuduga',offer:'Tawaran',rejected:'Tidak berjaya'},
t_note:'Nota iringan',t_screen:'Jawapan saringan',t_prep:'Sedia untuk temuduga ini',t_open:'Buka iklan',t_copy:'Salin',t_match:'padanan',t_noscore:'tiada teks iklan',
sc_sal:'Gaji dijangka',sc_sal_a:'RM____ hingga RM____ sebulan, bergantung pada pakej penuh. (Kaji 5–10 iklan serupa dahulu.)',sc_notice:'Tempoh notis / tarikh mula',sc_why:'Kenapa anda berminat dengan jawatan ini?',sc_avail:'Bila anda boleh hadir temuduga?',sc_avail_a:'Saya boleh hadir pada hari bekerja, secara dalam talian atau bersemuka, dengan notis singkat.',
l_h:'HR & undang-undang buruh, dalam bahasa mudah',l_sub:'Peraturan utama untuk kerja di Sarawak dan Malaysia. Tukar antara paparan pekerja dan majikan. Setiap fakta dipautkan kepada sumbernya.',
l_emp:'Saya pekerja / pencari kerja',l_er:'Saya majikan / HR',l_src:'Sumber',l_disc:'Maklumat umum, bukan nasihat undang-undang. Undang-undang berubah: sahkan dengan Jabatan Tenaga Kerja Sarawak (JTK Sarawak), agensi berkenaan, atau peguam sebelum bertindak.',
foot1s:'Unemployment Sucks · Suite Kerjaya: dokumen, carian kerja, HR & undang-undang, dan persediaan temuduga untuk Malaysia dan Sarawak.'}
};
Object.assign(T.en,U.en);Object.assign(T.ms,U.ms);

/* ---------- profile data ---------- */
const DEMO_PROFILE={name:'Aina Binti Contoh',head:'Communication Executive',phone:'012-000 0000',email:'aina.contoh@example.com',town:'Kuching, Sarawak',origin:'swk',link:'',notice:'1 month',
summary:'Communication graduate with hands-on experience in social media, press releases and community events. Writes clearly in English and Bahasa Melayu.',
hard:'Copywriting (EN/BM), Social media management, Canva, Microsoft Office, Press releases, Event coordination, Meta Business Suite',
soft:'Communication, Teamwork, Time management, Problem solving, Attention to detail',
langs:'Bahasa Melayu (fluent), English (fluent), Iban (conversational)',
edu:[{level:"Bachelor's Degree",inst:'Universiti Contoh',field:'Mass Communication',year:'2023',grade:'CGPA 3.45'},{level:'Diploma',inst:'Politeknik Contoh',field:'Public Relations',year:'2020',grade:'CGPA 3.60'},{level:'SPM',inst:'SMK Contoh, Kuching',field:'',year:'2017',grade:'6A 3B'}],
exp:[{title:'Communication Intern',company:'Contoh Media Sdn Bhd',place:'Kuching',from:'Mar 2023',to:'Aug 2023',bul:'Wrote 24 social media posts a month, growing followers by 18% in 6 months\nDrafted 5 press releases that were picked up by local media\nCoordinated logistics for 3 community events with 200+ attendees'}],
certs:'Google Digital Marketing Fundamentals (2023)',cocu:'Secretary, Media Club (2021–2022)',refs:'Available on request'};
const EMPTY_PROFILE={name:'',head:'',phone:'',email:'',town:'',origin:'swk',link:'',notice:'',summary:'',hard:'',soft:'',langs:'',edu:[{level:'SPM',inst:'',field:'',year:'',grade:''}],exp:[{title:'',company:'',place:'',from:'',to:'',bul:''}],certs:'',cocu:'',refs:''};
let P=store.get('profile',null);
if(!P){P=ACTIVE==='demo'?JSON.parse(JSON.stringify(DEMO_PROFILE)):JSON.parse(JSON.stringify(EMPTY_PROFILE));store.set('profile',P)}
const saveP=()=>store.set('profile',P);
const isDemo=()=>ACTIVE==='demo';
const list=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean);
const lines=s=>String(s||'').split('\n').map(x=>x.replace(/^[-•*\s]+/,'').trim()).filter(Boolean);

/* ---------- main navigation ---------- */
const SECTS=['home','profile','docs','jobs','law','interview'];
let curSect='home';
function showSect(id,sub){
 if(!SECTS.includes(id))id='home';curSect=id;$('#openSetup').hidden=id!=='interview';
 SECTS.forEach(x=>{$('#s-'+x).hidden=x!==id;const b=$('#n-'+x);b.setAttribute('aria-current',x===id?'page':'false')});
 if(id==='interview')show(sub&&TABS.includes(sub)?sub:(TABS.find(x=>!$('#m-'+x).hidden)||'company'));
 else{try{history.replaceState(null,'','#'+id)}catch(e){}}
 const r={home:renderHome,profile:renderProfile,docs:renderDocs,jobs:renderJobs,law:renderLaw}[id];if(r)r();
}
function route(h){h=(h||'').replace('#','');if(TABS.includes(h))showSect('interview',h);else showSect(h||'home')}
SECTS.forEach(x=>$('#n-'+x).onclick=()=>{showSect(x);window.scrollTo({top:0})});
document.addEventListener('click',e=>{const g=e.target.closest('[data-sect]');if(g){e.preventDefault();route(g.dataset.sect);window.scrollTo({top:0})}});

/* ---------- candidate switcher ---------- */
function renderSwitcher(){
 const sel=$('#cand');sel.innerHTML=PROFILES.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')+`<option value="__new">${t('newCand')}</option>`;sel.value=ACTIVE;
}
$('#cand').addEventListener('change',e=>{const v=e.target.value;if(v==='__new'){const id='c'+Date.now().toString(36);PROFILES.push({id,name:(lang==='ms'?'Calon ':'Candidate ')+PROFILES.length});G.set('profiles',PROFILES);G.set('active',id);location.hash='#profile';location.reload();return}G.set('active',v);location.reload()});
const syncName=()=>{const me=PROFILES.find(p=>p.id===ACTIVE);if(me&&P.name&&me.name!==P.name&&!isDemo()){me.name=P.name;G.set('profiles',PROFILES);renderSwitcher()}};

/* ---------- home ---------- */
function completeness(){const f=['name','head','phone','email','town','summary','hard','soft','langs'];let n=f.filter(k=>String(P[k]||'').trim()).length;if(P.edu.some(e=>e.inst))n++;if(P.exp.some(e=>e.title))n++;return Math.round(n/(f.length+2)*100)}
function renderHome(){
 const apps=store.get('apps',[]);const by=k=>apps.filter(a=>a.status===k).length;
 const cards=[['profile','👤',t('go_profile'),t('go_profile_d')],['docs','📄',t('go_docs'),t('go_docs_d')],['jobs','🔎',t('go_jobs'),t('go_jobs_d')],['law','⚖️',t('go_law'),t('go_law_d')],['company','🎯',t('go_int'),t('go_int_d')]];
 $('#homeBody').innerHTML=`<h1 class="h1">${t('h_title')}</h1><p class="sub">${t('h_sub')}</p>
 ${isDemo()?`<div class="note warn"><span aria-hidden="true">⚠️</span><span>${t('sampleP')}</span></div>`:''}
 <div class="stats">
  <div class="stat"><span>${t('h_for')}</span><b>${esc(P.name||'—')}</b><small>${esc(P.head||'')}</small></div>
  <div class="stat"><span>${t('h_kw')}</span><b>${completeness()}%</b><div class="meter"><i style="width:${completeness()}%"></i></div></div>
  <div class="stat"><span>${t('h_apps')}</span><b>${apps.length}</b><small>${['applied','interview','offer'].map(k=>T[lang].st[k]+' '+by(k)).join(' · ')}</small></div>
  <div class="stat"><span>${t('h_int')}</span><b>${readiness()}%</b><div class="meter"><i style="width:${readiness()}%"></i></div></div>
 </div>
 <div class="go">${cards.map(([s,ic,h,d],i)=>`<a href="#${s}" class="gocard" data-sect="${s}"><span class="gi">${i+1}</span><span><b>${ic} ${h}</b><small>${d}</small></span></a>`).join('')}</div>`;
}

/* ---------- profile editor ---------- */
const fld=(k,label,type)=>`<label class="field"><span>${label}</span>${type==='ta'?`<textarea data-pk="${k}" rows="3">${esc(P[k])}</textarea>`:`<input data-pk="${k}" value="${esc(P[k])}" ${type?`type="${type}"`:''}>`}</label>`;
function rep(kind){
 const rows=P[kind];
 const cols=kind==='edu'?[['level','e_level'],['inst','e_inst'],['field','e_field'],['year','e_year'],['grade','e_grade']]:[['title','x_title'],['company','x_comp'],['place','x_place'],['from','x_from'],['to','x_to']];
 return rows.map((r,i)=>`<div class="reprow"><div class="repgrid">${cols.map(([k,l])=>`<label class="field"><span>${t(l)}</span><input data-rk="${kind}" data-ri="${i}" data-rf="${k}" value="${esc(r[k])}"></label>`).join('')}</div>${kind==='exp'?`<label class="field"><span>${t('x_bul')}</span><textarea data-rk="exp" data-ri="${i}" data-rf="bul" rows="4">${esc(r.bul)}</textarea></label>`:''}<button type="button" class="btn sm" data-rm="${kind}" data-ri="${i}">✕ ${t('remove')}</button></div>`).join('')+`<button type="button" class="btn" data-addrow="${kind}">${t('add')}</button>`;
}
let delArm=false;
function renderProfile(){
 $('#profileBody').innerHTML=`<h2 class="h2">${t('p_h')}: ${esc(P.name||'—')}</h2><p class="sub">${t('p_sub')}</p>
 ${isDemo()?`<div class="note warn"><span aria-hidden="true">⚠️</span><span>${t('sampleP')}</span></div>`:''}
 <div class="note"><span aria-hidden="true">🔒</span><span>${t('pdpa')}</span></div>
 <div class="card pcard"><h3>🪪 ${t('p_basic')}</h3><div class="pgrid">${fld('name',t('p_name'))}${fld('head',t('p_head'))}${fld('phone',t('p_phone'),'tel')}${fld('email',t('p_email'),'email')}${fld('town',t('p_town'))}
 <label class="field"><span>${t('p_origin')}</span><select data-pk="origin"><option value="swk">${t('o_swk')}</option><option value="my">${t('o_my')}</option><option value="fr">${t('o_fr')}</option></select></label>
 ${fld('link',t('p_link'),'url')}${fld('notice',t('p_notice'))}</div>${fld('summary',t('p_sum'),'ta')}</div>
 <div class="card pcard"><h3>🛠️ ${t('p_skills')}</h3>${fld('hard',t('p_hard'),'ta')}${fld('soft',t('p_soft'),'ta')}${fld('langs',t('p_langs'))}</div>
 <div class="card pcard"><h3>🎓 ${t('p_edu')}</h3>${rep('edu')}</div>
 <div class="card pcard"><h3>💼 ${t('p_exp')}</h3>${rep('exp')}</div>
 <div class="card pcard"><h3>➕ ${t('p_extra')}</h3>${fld('certs',t('p_certs'),'ta')}${fld('cocu',t('p_cocu'),'ta')}${fld('refs',t('p_refs'))}</div>
 ${PROFILES.length>1?`<button type="button" class="btn danger" id="delCand">🗑️ ${t('del')}</button>`:''}`;
 const b=$('#profileBody');b.querySelector('[data-pk=origin]').value=P.origin||'swk';
 b.querySelectorAll('[data-pk]').forEach(el=>el.addEventListener('input',()=>{P[el.dataset.pk]=el.value;saveP();if(el.dataset.pk==='name')syncName()}));
 b.querySelectorAll('[data-rk]').forEach(el=>el.addEventListener('input',()=>{P[el.dataset.rk][+el.dataset.ri][el.dataset.rf]=el.value;saveP()}));
 b.querySelectorAll('[data-addrow]').forEach(el=>el.onclick=()=>{const k=el.dataset.addrow;P[k].push(JSON.parse(JSON.stringify(EMPTY_PROFILE[k][0])));if(k==='edu')P.edu[P.edu.length-1].level='';saveP();renderProfile()});
 b.querySelectorAll('[data-rm]').forEach(el=>el.onclick=()=>{P[el.dataset.rm].splice(+el.dataset.ri,1);saveP();renderProfile()});
 const d=$('#delCand');if(d)d.onclick=()=>{if(!delArm){delArm=true;d.textContent='⚠️ '+t('delSure');setTimeout(()=>{delArm=false;if(d.isConnected)d.textContent='🗑️ '+t('del')},4000);return}
  try{Object.keys(localStorage).filter(k=>k.startsWith(NS)).forEach(k=>localStorage.removeItem(k))}catch(e){}
  PROFILES=PROFILES.filter(p=>p.id!==ACTIVE);G.set('profiles',PROFILES);G.set('active',PROFILES[0].id);location.hash='#home';location.reload()};
}

/* ---------- documents ---------- */
let docTab='res';
const H=(lbl,body)=>body?`<h4 class="dh">${lbl}</h4>${body}`:'';
function resumeHTML(){
 const contact=[P.phone,P.email,P.town,P.link].filter(Boolean).map(esc).join(' | ');
 const exp=P.exp.filter(x=>x.title||x.company).map(x=>`<div class="di"><div class="drow"><b>${esc(x.title)}</b><span>${esc([x.from,x.to].filter(Boolean).join(' – '))}</span></div><div>${esc([x.company,x.place].filter(Boolean).join(', '))}</div>${lines(x.bul).length?`<ul>${lines(x.bul).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}</div>`).join('');
 const edu=P.edu.filter(x=>x.inst||x.level).map(x=>`<div class="di"><div class="drow"><b>${esc([x.level,x.field].filter(Boolean).join(', '))}</b><span>${esc(x.year)}</span></div><div>${esc([x.inst,x.grade].filter(Boolean).join(' · '))}</div></div>`).join('');
 const sk=[...list(P.hard),...list(P.soft)];
 return `<div class="doc" id="docOut"><h3 class="dn">${esc(P.name||'—')}</h3><div class="dt">${esc(P.head)}</div><div class="dc">${contact}</div>
 ${H(t('r_sum'),P.summary?`<p>${esc(P.summary)}</p>`:'')}${H(t('r_skills'),sk.length?`<p>${sk.map(esc).join(' · ')}</p>`:'')}${H(t('r_exp'),exp)}${H(t('r_edu'),edu)}${H(t('r_certs'),P.certs?`<p>${esc(P.certs)}</p>`:'')}${H(t('r_langs'),P.langs?`<p>${esc(P.langs)}</p>`:'')}</div>`;
}
function cvHTML(){
 const edu=P.edu.filter(x=>x.inst||x.level);
 return `<div class="doc" id="docOut"><h3 class="dn">CURRICULUM VITAE</h3><table class="dtab"><tbody>
 <tr><th>${t('p_name')}</th><td>${esc(P.name)}</td></tr><tr><th>${t('p_phone')}</th><td>${esc(P.phone)}</td></tr><tr><th>${t('p_email')}</th><td>${esc(P.email)}</td></tr><tr><th>${t('p_town')}</th><td>${esc(P.town)}</td></tr><tr><th>${t('r_langs')}</th><td>${esc(P.langs)}</td></tr></tbody></table>
 ${H(t('r_edu'),edu.length?`<div class="scroll"><table class="dtab"><thead><tr><th>${t('e_level')}</th><th>${t('e_inst')}</th><th>${t('e_field')}</th><th>${t('e_year')}</th><th>${t('e_grade')}</th></tr></thead><tbody>${edu.map(x=>`<tr><td>${esc(x.level)}</td><td>${esc(x.inst)}</td><td>${esc(x.field)}</td><td>${esc(x.year)}</td><td>${esc(x.grade)}</td></tr>`).join('')}</tbody></table></div>`:'')}
 ${H(t('r_exp'),P.exp.filter(x=>x.title).map(x=>`<div class="di"><div class="drow"><b>${esc(x.title)}, ${esc(x.company)}</b><span>${esc([x.from,x.to].filter(Boolean).join(' – '))}</span></div>${lines(x.bul).length?`<ul>${lines(x.bul).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}</div>`).join(''))}
 ${H(t('r_certs'),P.certs?`<p>${esc(P.certs)}</p>`:'')}${H(t('r_cocu'),P.cocu?`<p>${esc(P.cocu)}</p>`:'')}${H(t('r_skills'),[...list(P.hard),...list(P.soft)].map(esc).join(' · '))}${H(t('r_refs'),P.refs?`<p>${esc(P.refs)}</p>`:'')}</div>`;
}
const docText=()=>{const el=$('#docOut');return el?el.innerText.replace(/\n{3,}/g,'\n\n'):''};
let CL=store.get('cl',{company:'',role:'',to:'',where:'',why:'',win:''});
function coverLetter(){
 const c=CL,co=c.company||S.company||'[Company]',ro=c.role||P.head||'[Job title]',to=c.to||(lang==='ms'?'Pengurus Pengambilan':'Hiring Manager'),wh=c.where||'JobStreet',why=c.why||(lang==='ms'?'[sebab sebenar anda]':'[your real reason]');
 const win=c.win||(P.exp[0]&&lines(P.exp[0].bul)[0])||'[achievement]';
 const sk=list(P.hard).slice(0,3).join(', ');
 const today=new Date().toLocaleDateString(lang==='ms'?'ms-MY':'en-MY',{day:'numeric',month:'long',year:'numeric'});
 const body=lang==='ms'?
 [`${today}`,``,`Kepada ${to},`,`${co}`,``,`Tuan/Puan,`,``,`PERMOHONAN JAWATAN ${ro.toUpperCase()}`,``,`Saya ingin memohon jawatan ${ro} di ${co} seperti yang diiklankan di ${wh}.`,``,`Saya mempunyai pengalaman dan kemahiran dalam ${sk||'[kemahiran utama]'}. Antara pencapaian saya: ${win.charAt(0).toLowerCase()+win.slice(1)}.`,``,`Saya tertarik dengan ${co} kerana ${why}. Saya yakin saya boleh menyumbang kepada pasukan anda dari hari pertama.`,``,`Bersama-sama ini saya lampirkan resume saya untuk pertimbangan tuan/puan. Saya sedia hadir temuduga pada bila-bila masa yang sesuai.`,``,`Sekian, terima kasih.`,``,`Yang benar,`,``,`${P.name||'[Nama]'}`,`${[P.phone,P.email].filter(Boolean).join(' | ')}`]
 :[`${today}`,``,`${to}`,`${co}`,``,`Dear ${to},`,``,`Application for ${ro}`,``,`I am writing to apply for the ${ro} role at ${co}, which I saw on ${wh}.`,``,`I bring skills in ${sk||'[key skills]'}. One result I am proud of: ${win.charAt(0).toLowerCase()+win.slice(1)}.`,``,`I am drawn to ${co} because ${why}. I am confident I can contribute to your team from day one.`,``,`My resume is attached. I would welcome the chance to discuss how I can help, and I am available for an interview at your convenience.`,``,`Thank you for your time and consideration.`,``,`Yours sincerely,`,``,`${P.name||'[Name]'}`,`${[P.phone,P.email].filter(Boolean).join(' | ')}`];
 return `<div class="doc letter" id="docOut">${body.map(l=>l?`<p>${esc(l)}</p>`:'<p class="gap"></p>').join('')}</div>`;
}
const CERT={
spa:[Q('Copy of MyKad (front and back)','Salinan MyKad (depan dan belakang)'),Q('SPM certificate (and SPM BM credit if required)','Sijil SPM (dan kredit BM SPM jika diperlukan)'),Q('STPM / Diploma / Degree scroll and full transcript','Skrol dan transkrip penuh STPM / Diploma / Ijazah'),Q('MQA or JPA (eSisraf) recognition for private / overseas qualifications','Pengiktirafan MQA atau JPA (eSisraf) untuk kelayakan swasta / luar negara'),Q('Birth certificate (if requested)','Sijil kelahiran (jika diminta)'),Q('Recent passport-size photo','Gambar berukuran pasport terkini'),Q('Professional body registration (BEM, MIA, MBOT, MMC…) if the post requires it','Pendaftaran badan profesional (BEM, MIA, MBOT, MMC…) jika jawatan memerlukan'),Q('Co-curricular / service certificates','Sijil kokurikulum / perkhidmatan'),Q('Bring originals to the interview as well','Bawa juga dokumen asal ke temuduga')],
ers:[Q('Copy of MyKad (front and back)','Salinan MyKad (depan dan belakang)'),Q('SPM certificate and result slip','Sijil dan slip keputusan SPM'),Q('Highest qualification: scroll and transcript','Kelayakan tertinggi: skrol dan transkrip'),Q('Accreditation proof for private / overseas qualifications (MQA / JPA)','Bukti akreditasi kelayakan swasta / luar negara (MQA / JPA)'),Q('Sarawak birth certificate or proof of Sarawak status if the post requires it','Sijil kelahiran Sarawak atau bukti status Sarawak jika jawatan memerlukan'),Q('Recent passport-size photo','Gambar berukuran pasport terkini'),Q('Service / experience letters','Surat pengesahan perkhidmatan / pengalaman'),Q('Exactly the documents listed in the call letter, in that order','Tepat dokumen yang disenaraikan dalam surat panggilan, mengikut susunan'),Q('Bring originals to the interview as well','Bawa juga dokumen asal ke temuduga')],
pvt:[Q('Resume (PDF) and cover letter','Resume (PDF) dan surat iringan'),Q('Highest qualification: scroll and transcript (plain copies are usually fine)','Kelayakan tertinggi: skrol dan transkrip (salinan biasa biasanya memadai)'),Q('Professional certificates and licences','Sijil profesional dan lesen'),Q('Last 3 payslips or offer letter (only if asked, for salary checks)','3 slip gaji terakhir atau surat tawaran (hanya jika diminta)'),Q('Release / service letter from last employer','Surat pelepasan / pengesahan majikan terakhir'),Q('IC copy only when HR asks, through their official channel','Salinan IC hanya apabila HR minta, melalui saluran rasmi')]};
let certMode='ers';
const STOP=new Set(('a an the and or of to in for with on at by from as is are be will you your we our this that it its their they who have has must able ability work working job role candidate candidates experience years year skills skill knowledge strong good excellent including include such other etc per all any can may also well within based new more least one two three using use used about into apply applicants applicant required requirement requirements preferred minimum degree diploma position company team responsible responsibilities duties shall should would than over under across ensure provide provides support need needs looking join hiring seeking '+
 'dan atau yang untuk dengan di ke dari ini itu akan anda kami serta adalah mempunyai boleh calon pengalaman tahun kemahiran bagi oleh pada dalam tidak juga lebih sekurang kurangnya jawatan syarikat tugas').split(/\s+/));
function jdKeywords(text){const m={};(String(text).toLowerCase().match(/[a-z][a-z0-9+#.\-]{2,}/g)||[]).map(w=>w.replace(/[.\-]+$/,'')).filter(w=>w.length>2&&!STOP.has(w)).forEach(w=>m[w]=(m[w]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,25).map(x=>x[0])}
function profileText(){return [P.head,P.summary,P.hard,P.soft,P.langs,P.certs,P.cocu,...P.exp.map(x=>[x.title,x.company,x.bul].join(' ')),...P.edu.map(x=>[x.level,x.field].join(' '))].join(' ').toLowerCase()}
function matchJD(text){const kw=jdKeywords(text);if(!kw.length)return null;const pt=profileText();const have=kw.filter(w=>pt.includes(w)),miss=kw.filter(w=>!pt.includes(w));return {score:Math.round(have.length/kw.length*100),have,miss}}
let atsText=store.get('atsText','');
function renderDocs(){
 const tabs=[['res','d_res'],['cv','d_cv'],['cl','d_cl'],['cert','d_cert'],['ats','d_ats']];
 let body='';
 if(docTab==='res')body=`<div class="note"><span aria-hidden="true">💡</span><span>${t('ats_tips')}</span></div>${resumeHTML()}`;
 if(docTab==='cv')body=`<div class="note"><span aria-hidden="true">🏛️</span><span>${t('cv_note')}</span></div>${cvHTML()}`;
 if(docTab==='cl')body=`<div class="card"><div class="pgrid">${[['company','cl_company'],['role','cl_role'],['to','cl_to'],['where','cl_where']].map(([k,l])=>`<label class="field"><span>${t(l)}</span><input data-cl="${k}" value="${esc(CL[k])}"></label>`).join('')}</div>${[['why','cl_why'],['win','cl_win']].map(([k,l])=>`<label class="field"><span>${t(l)}</span><input data-cl="${k}" value="${esc(CL[k])}"></label>`).join('')}</div><div id="clOut">${coverLetter()}</div>`;
 if(docTab==='cert'){const c=store.get('certchk',{});body=`<div class="toolbar">${[['spa','cert_spa'],['ers','cert_ers'],['pvt','cert_pvt']].map(([k,l])=>`<button type="button" class="chip" data-cm="${k}" aria-pressed="${certMode===k}">${t(l)}</button>`).join('')}</div>
  <div class="cards"><div class="card phase">${CERT[certMode].map((x,i)=>{const k=certMode+i;return `<button type="button" class="chk" role="checkbox" aria-checked="${!!c[k]}" data-ck="${k}"><span class="box" aria-hidden="true">${c[k]?'✓':''}</span><span>${L(x)}</span></button>`}).join('')}</div>
  <div><div class="card" style="margin-bottom:14px"><h3>✍️ ${t('cert_who')}</h3><p style="margin:0">${t('cert_who_b')}</p></div><div class="card"><h3>🎓 MQA / JPA</h3><p style="margin:0 0 8px">${t('cert_mqa')}</p><div class="links"><a href="https://www.mqa.gov.my" target="_blank" rel="noopener">MQA ↗</a><a href="https://www.jpa.gov.my" target="_blank" rel="noopener">JPA ↗</a></div></div></div></div>`}
 if(docTab==='ats'){const r=matchJD(atsText);body=`<div class="card"><h3>🎯 ${t('ats_h')}</h3><label class="field"><span>${t('ats_paste')}</span><textarea id="atsIn" rows="7">${esc(atsText)}</textarea></label><button type="button" class="btn primary" id="atsGo">${t('ats_run')}</button>
  ${r?`<div class="atsres"><div class="score">${r.score}%</div><div>${t('ats_score')}</div><div class="meter" style="margin:8px 0"><i style="width:${r.score}%"></i></div><p><b>✅ ${t('ats_have')}:</b> ${r.have.map(w=>`<span class="kw ok">${esc(w)}</span>`).join(' ')||'—'}</p><p><b>➕ ${t('ats_miss')}:</b> ${r.miss.map(w=>`<span class="kw">${esc(w)}</span>`).join(' ')||'—'}</p><p class="src">${t('ats_note')}</p></div>`:''}</div>`}
 const printable=['res','cv','cl'].includes(docTab);
 $('#docsBody').innerHTML=`<h2 class="h2">${t('d_h')}</h2><p class="sub">${t('d_sub')}</p>${isDemo()?`<div class="note warn"><span aria-hidden="true">⚠️</span><span>${t('sampleP')}</span></div>`:''}
 <div class="toolbar" role="tablist">${tabs.map(([k,l])=>`<button type="button" class="chip" role="tab" data-dt="${k}" aria-pressed="${docTab===k}">${t(l)}</button>`).join('')}</div>
 ${printable?`<div class="toolbar"><button type="button" class="btn dark" id="docPrint">🖨️ ${t('printDoc')}</button><button type="button" class="btn" id="docCopy">📋 ${t('copyTxt')}</button></div>`:''}${body}`;
 const b=$('#docsBody');
 b.querySelectorAll('[data-dt]').forEach(el=>el.onclick=()=>{docTab=el.dataset.dt;renderDocs()});
 b.querySelectorAll('[data-cm]').forEach(el=>el.onclick=()=>{certMode=el.dataset.cm;renderDocs()});
 b.querySelectorAll('[data-ck]').forEach(el=>el.onclick=()=>{const c=store.get('certchk',{});c[el.dataset.ck]=!c[el.dataset.ck];store.set('certchk',c);renderDocs()});
 b.querySelectorAll('[data-cl]').forEach(el=>el.addEventListener('input',()=>{CL[el.dataset.cl]=el.value;store.set('cl',CL);$('#clOut').innerHTML=coverLetter()}));
 const ag=$('#atsGo');if(ag)ag.onclick=()=>{atsText=$('#atsIn').value;store.set('atsText',atsText);renderDocs()};
 const dp=$('#docPrint');if(dp)dp.onclick=()=>printHTML($('#docOut').outerHTML);
 const dc=$('#docCopy');if(dc)dc.onclick=()=>copy(docText());
}

/* ---------- printing (shared) ---------- */
let printMode='interview';
function printHTML(html){printMode='doc';$('#printSheet').innerHTML=html;toast(t('printHint'));setTimeout(()=>{try{window.print()}catch(e){}},300);setTimeout(()=>printMode='interview',4000)}

/* ---------- jobs ---------- */
const AREAS=['Kuching','Pending, Kuching','Demak Laut, Kuching','Samajaya, Kuching','Tabuan Jaya, Kuching','Petra Jaya, Kuching','Batu Kawa, Kuching','Matang, Kuching','Kota Samarahan','Sarawak','Remote'];
let JQ=store.get('jq',{kw:'',area:'Kuching'});
function portals(kw,area){
 const k=encodeURIComponent(kw),a=encodeURIComponent(area==='Remote'?'Malaysia':area),slug=s=>s.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const jsLoc=area==='Remote'?'':'/in-'+(area.includes('Samarahan')?'Kota-Samarahan':area==='Sarawak'?'Sarawak':'Kuching-Sarawak');
 return {main:[['LinkedIn','https://www.linkedin.com/jobs/search/?keywords='+k+'&location='+a+(area==='Remote'?'&f_WT=2':''),1],['Indeed Malaysia','https://malaysia.indeed.com/jobs?q='+k+'&l='+(area==='Remote'?'remote':a),1],['JobStreet','https://my.jobstreet.com/'+(slug(kw)||'all')+'-jobs'+jsLoc,1],['Jora','https://my.jora.com/j?q='+k+'&l='+a,1],['Glassdoor','https://www.glassdoor.com/Job/jobs.htm?sc.keyword='+k,1],['Hiredly','https://my.hiredly.com/jobs',0],['MauKerja','https://www.maukerja.my',0],['RiceBowl','https://www.ricebowl.my',0],['FastJobs','https://www.fastjobs.my',0],['MYFutureJobs','https://myfuturejobs.gov.my',0],['Foundit','https://www.foundit.my',0]],
 glc:[['e-Recruitment Sarawak','https://erecruitment.sarawak.gov.my',0],['SPA Malaysia','https://www.spa.gov.my',0],['Sarawak Energy','https://www.sarawakenergy.com',0],['SEDC','https://www.sedc.com.my',0],['PETROS','https://www.petroleumsarawak.com',0],['SAINS','https://www.sains.com.my',0]]};
}
let APPS=store.get('apps',[]);let openApp=null;
const saveApps=()=>store.set('apps',APPS);
function coverNote(a){const sk=list(P.hard).slice(0,3).join(', ');const win=(P.exp[0]&&lines(P.exp[0].bul)[0])||'';
 return lang==='ms'?`Salam sejahtera. Saya ${P.name||'[Nama]'}, berminat dengan jawatan ${a.title} di ${a.company}. Saya membawa kemahiran ${sk||'[kemahiran]'}${win?', dan pernah '+win.charAt(0).toLowerCase()+win.slice(1):''}. Resume saya dilampirkan, dan saya sedia untuk temuduga di ${a.loc||'Kuching'} atau secara dalam talian. Terima kasih.`
 :`Hello, I'm ${P.name||'[Name]'} and I'd like to apply for the ${a.title} role at ${a.company}. I bring skills in ${sk||'[skills]'}${win?', and in my last role I '+win.charAt(0).toLowerCase()+win.slice(1):''}. My resume is attached, and I'm available to interview in ${a.loc||'Kuching'} or online. Thank you for considering me.`}
function screening(a){return [[t('sc_sal'),t('sc_sal_a')],[t('sc_notice'),P.notice||'[ ]'],[t('sc_why'),lang==='ms'?`Jawatan ${a.title} ini sepadan dengan kemahiran saya dalam ${list(P.hard).slice(0,2).join(' dan ')||'[kemahiran]'}, dan saya mahu berkembang bersama ${a.company}.`:`The ${a.title} role matches my skills in ${list(P.hard).slice(0,2).join(' and ')||'[skills]'}, and I want to grow with ${a.company}.`],[t('sc_avail'),t('sc_avail_a')]]}
function renderJobs(){
 const pr=portals(JQ.kw||P.head||'',JQ.area);
 const link=([n,u,s])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗${s?'':`<small>${t('j_home')}</small>`}</a>`;
 const st=T[lang].st;
 $('#jobsBody').innerHTML=`<h2 class="h2">${t('j_h')}</h2><p class="sub">${t('j_sub')}</p>
 ${P.origin&&P.origin!=='swk'?`<div class="note warn"><span aria-hidden="true">🛂</span><span>${t('imm')}</span></div>`:''}
 <div class="card"><div class="pgrid"><label class="field"><span>${t('j_kw')}</span><input id="jKw" value="${esc(JQ.kw||P.head||'')}"></label><label class="field"><span>${t('j_area')}</span><select id="jArea">${AREAS.map(a=>`<option${a===JQ.area?' selected':''}>${a}</option>`).join('')}</select></label></div>
 <h3 style="margin-top:8px">🔎 ${t('j_go')}</h3><div class="links">${pr.main.map(link).join('')}</div><h3 style="margin-top:14px">🏛️ ${t('j_glc')}</h3><div class="links">${pr.glc.map(link).join('')}</div></div>
 <h2 class="h2" style="margin-top:28px">${t('t_h')}</h2><p class="sub">${t('t_sub')}</p>
 <form class="card" id="appForm"><div class="pgrid">
 <label class="field"><span>${t('t_title')}</span><input id="aT" required maxlength="80"></label><label class="field"><span>${t('t_comp')}</span><input id="aC" required maxlength="80"></label>
 <label class="field"><span>${t('t_loc')}</span><input id="aL" value="Kuching" maxlength="60"></label><label class="field"><span>${t('t_plat')}</span><input id="aP" list="platList" maxlength="40"><datalist id="platList">${pr.main.concat(pr.glc).map(p=>`<option value="${p[0]}">`).join('')}</datalist></label></div>
 <label class="field"><span>${t('t_url')}</span><input id="aU" type="url" placeholder="https://"></label><label class="field"><span>${t('t_jd')}</span><textarea id="aJ" rows="4"></textarea></label>
 <button type="submit" class="btn primary">${t('t_save')}</button></form>
 <div class="apps">${APPS.length?APPS.map((a,i)=>{const m=a.jd?matchJD(a.jd):null;const open=openApp===a.id;return `<div class="card app">
  <div class="apphead"><div><b>${esc(a.title)}</b><div class="src">${esc([a.company,a.loc,a.plat].filter(Boolean).join(' · '))}</div></div>
  <div class="badge ${m?(m.score>=60?'hi':m.score>=35?'mid':'lo'):''}">${m?m.score+'% '+t('t_match'):t('t_noscore')}</div></div>
  <div class="approw"><select data-as="${i}" aria-label="${t('t_status')}">${Object.keys(st).map(k=>`<option value="${k}"${a.status===k?' selected':''}>${st[k]}</option>`).join('')}</select>
  ${a.url&&/^https?:/i.test(a.url)?`<a class="btn sm" href="${esc(a.url)}" target="_blank" rel="noopener">${t('t_open')} ↗</a>`:''}
  <button type="button" class="btn sm" data-ao="${i}" aria-expanded="${open}">${open?'▲':'▼'} ${t('t_note')}</button>
  <button type="button" class="btn sm" data-ap="${i}">🎯 ${t('t_prep')}</button>
  <button type="button" class="btn sm" data-ad="${i}" aria-label="${t('remove')}">✕</button></div>
  ${open?`<div class="appmore"><h4>✉️ ${t('t_note')}</h4><div class="ans" id="cn${i}">${esc(coverNote(a))}</div><button type="button" class="btn sm" data-cp="cn${i}">📋 ${t('t_copy')}</button>
  <h4>📝 ${t('t_screen')}</h4>${screening(a).map(([q,ans],j)=>`<div class="qa2"><b>${esc(q)}</b><div class="ans" id="sa${i}_${j}">${esc(ans)}</div><button type="button" class="btn sm" data-cp="sa${i}_${j}">📋 ${t('t_copy')}</button></div>`).join('')}
  ${m?`<p><b>➕ ${t('ats_miss')}:</b> ${m.miss.slice(0,12).map(w=>`<span class="kw">${esc(w)}</span>`).join(' ')}</p>`:''}</div>`:''}</div>`}).join(''):`<p class="sub">${t('t_none')}</p>`}</div>`;
 const b=$('#jobsBody');
 const upd=()=>{JQ={kw:$('#jKw').value,area:$('#jArea').value};store.set('jq',JQ);const p=portals(JQ.kw,JQ.area);const as=b.querySelectorAll('.links')[0].querySelectorAll('a');p.main.forEach((x,i)=>as[i].href=x[1])};
 $('#jKw').addEventListener('input',upd);$('#jArea').addEventListener('change',upd);
 $('#appForm').addEventListener('submit',e=>{e.preventDefault();APPS.unshift({id:'a'+Date.now().toString(36),title:$('#aT').value.trim(),company:$('#aC').value.trim(),loc:$('#aL').value.trim(),plat:$('#aP').value.trim(),url:$('#aU').value.trim(),jd:$('#aJ').value,status:'saved',date:new Date().toISOString().slice(0,10)});saveApps();openApp=APPS[0].id;renderJobs()});
 b.querySelectorAll('[data-as]').forEach(el=>el.onchange=()=>{APPS[+el.dataset.as].status=el.value;saveApps()});
 b.querySelectorAll('[data-ao]').forEach(el=>el.onclick=()=>{const a=APPS[+el.dataset.ao];openApp=openApp===a.id?null:a.id;renderJobs()});
 b.querySelectorAll('[data-ad]').forEach(el=>el.onclick=()=>{APPS.splice(+el.dataset.ad,1);saveApps();renderJobs()});
 b.querySelectorAll('[data-cp]').forEach(el=>el.onclick=()=>copy($('#'+el.dataset.cp).textContent));
 b.querySelectorAll('[data-ap]').forEach(el=>el.onclick=()=>{const a=APPS[+el.dataset.ap];S=Object.assign({},S,{role:a.title,company:a.company,location:a.loc||S.location,demo:false});store.set('cfg',S);if(a.status==='saved'||a.status==='applied'){a.status='interview';saveApps()}resetOrder(false);renderAll();showSect('interview','company');window.scrollTo({top:0})});
}

/* ---------- HR & law ---------- */
let lawView=store.get('lawView','emp');
const SRC={dd:['DayakDaily, 12 Dec 2024','https://dayakdaily.com/sarawak-labour-ordinance-amended-after-20-year-wait-maternity-leave-increase-45-hours-workweek-for-all-employees'],mm:['Malay Mail, 2 May 2025','https://www.malaymail.com/news/malaysia/2025/05/02/after-more-than-20-years-sarawak-labour-law-finally-updated-aligning-rights-with-peninsular-malaysia/175258'],mw:['P.U.(A) 376/2024','https://gajiminimum.mohr.gov.my/wp-content/uploads/PUA%20376.pdf'],epf:['KWSP','https://www.kwsp.gov.my'],sos:['PERKESO','https://www.perkeso.gov.my'],ir:['Jabatan Perhubungan Perusahaan (JPP)','https://jpp.mohr.gov.my'],pdp:['Jabatan Perlindungan Data Peribadi','https://www.pdp.gov.my'],lhdn:['LHDN','https://www.hasil.gov.my']};
const LAW=[
{ic:'🗺️',t:Q('Which law covers your job?','Undang-undang mana yang meliputi kerja anda?'),b:Q('Working in Sarawak? Your basic rights come from the Labour Ordinance (Sarawak) Cap. 76. The Employment Act 1955 is for Peninsular Malaysia (and Labuan); Sabah has its own Labour Ordinance. EPF, SOCSO, EIS, income tax, minimum wage, unfair dismissal and personal data rules are federal and apply everywhere.','Bekerja di Sarawak? Hak asas anda datang daripada Ordinan Buruh (Sarawak) Bab 76. Akta Kerja 1955 adalah untuk Semenanjung Malaysia (dan Labuan); Sabah ada Ordinan Buruhnya sendiri. Peraturan KWSP, PERKESO, SIP, cukai pendapatan, gaji minimum, buang kerja tidak adil dan data peribadi adalah persekutuan dan terpakai di mana-mana.'),e:Q('Check which state your contract names as your place of work.','Semak negeri yang dinyatakan sebagai tempat kerja dalam kontrak anda.'),r:Q('Write the governing law (Labour Ordinance (Sarawak) Cap. 76) into Sarawak contracts and offer letters.','Nyatakan undang-undang yang terpakai (Ordinan Buruh (Sarawak) Bab 76) dalam kontrak dan surat tawaran di Sarawak.'),s:['dd','mm']},
{ic:'🆕',t:Q('2025 changes to the Sarawak Labour Ordinance','Pindaan 2025 kepada Ordinan Buruh Sarawak'),b:Q('News reports say the amended Ordinance came into force in May 2025. Main changes: it now covers all employees whatever their salary (before, mainly those earning RM2,500 or less); maximum working week cut from 48 to 45 hours; maternity leave raised from 60 to 98 days; 7 days of paternity leave for fathers; the right to ask for flexible working (hours, place, method); new rules on discrimination and on workers’ housing.','Laporan berita menyatakan Ordinan yang dipinda berkuat kuasa pada Mei 2025. Perubahan utama: kini meliputi semua pekerja tanpa mengira gaji (sebelum ini terutamanya yang bergaji RM2,500 ke bawah); waktu kerja maksimum seminggu dikurangkan dari 48 ke 45 jam; cuti bersalin dinaikkan dari 60 ke 98 hari; 7 hari cuti paterniti untuk bapa; hak memohon kerja fleksibel (waktu, tempat, cara); peraturan baharu tentang diskriminasi dan penginapan pekerja.'),e:Q('Pregnant or becoming a father? Tell HR early in writing and keep a copy.','Hamil atau bakal bapa? Maklumkan HR awal secara bertulis dan simpan salinan.'),r:Q('Update leave policies, rosters and contracts. Have a written process for flexible-working requests and answer each one fairly.','Kemas kini polisi cuti, jadual kerja dan kontrak. Sediakan proses bertulis untuk permohonan kerja fleksibel dan jawab setiap satu dengan adil.'),s:['dd','mm']},
{ic:'💵',t:Q('Minimum wage','Gaji minimum'),b:Q('RM1,700 a month under the Minimum Wages Order 2024, which applies in Sarawak too.','RM1,700 sebulan di bawah Perintah Gaji Minimum 2024, yang terpakai juga di Sarawak.'),e:Q('Paid less than this for full-time work? You can complain to the Labour Department.','Dibayar kurang daripada ini untuk kerja sepenuh masa? Anda boleh mengadu kepada Jabatan Tenaga Kerja.'),r:Q('Check every full-time salary against RM1,700 before issuing offers.','Semak setiap gaji sepenuh masa dengan RM1,700 sebelum mengeluarkan tawaran.'),s:['mw']},
{ic:'🏦',t:Q('EPF (KWSP)','KWSP (EPF)'),b:Q('Retirement savings. You put in 11% of your wages; your employer adds 13% if you earn RM5,000 or less a month, or 12% if you earn more.','Simpanan persaraan. Anda mencarum 11% daripada gaji; majikan menambah 13% jika gaji anda RM5,000 ke bawah sebulan, atau 12% jika lebih.'),e:Q('Check your KWSP app every month to make sure both shares went in.','Semak aplikasi KWSP setiap bulan untuk pastikan kedua-dua caruman masuk.'),r:Q('Register new staff and pay contributions on time every month.','Daftar staf baharu dan bayar caruman tepat pada masa setiap bulan.'),s:['epf']},
{ic:'🛡️',t:Q('SOCSO (PERKESO) and EIS (SIP)','PERKESO (SOCSO) dan SIP (EIS)'),b:Q('SOCSO protects you if you are injured or disabled through work. EIS helps if you lose your job: it can pay job-search allowance and training. Both are run by PERKESO and taken from your pay each month, with an employer share.','PERKESO melindungi anda jika cedera atau hilang upaya kerana kerja. SIP membantu jika anda hilang pekerjaan: ia boleh membayar elaun mencari kerja dan latihan. Kedua-duanya diuruskan PERKESO dan dipotong daripada gaji setiap bulan, dengan bahagian majikan.'),e:Q('Lost your job? Apply for EIS help through PERKESO and register on MYFutureJobs.','Hilang kerja? Mohon bantuan SIP melalui PERKESO dan daftar di MYFutureJobs.'),r:Q('Register every employee with PERKESO and use its contribution tables.','Daftarkan setiap pekerja dengan PERKESO dan guna jadual caruman rasminya.'),s:['sos']},
{ic:'🧾',t:Q('Income tax (LHDN)','Cukai pendapatan (LHDN)'),b:Q('Your employer takes monthly tax (PCB/MTD) from your pay and gives you a Form EA each year showing what you earned. You file your own tax return online through MyTax.','Majikan memotong cukai bulanan (PCB/MTD) daripada gaji dan memberi Borang EA setiap tahun yang menunjukkan pendapatan anda. Anda mengisi borang cukai sendiri secara dalam talian melalui MyTax.'),e:Q('Keep your Form EA and receipts for reliefs (books, medical, insurance).','Simpan Borang EA dan resit untuk pelepasan (buku, perubatan, insurans).'),r:Q('Deduct PCB correctly, pay it to LHDN monthly, and issue Form EA every year.','Potong PCB dengan betul, bayar kepada LHDN setiap bulan, dan keluarkan Borang EA setiap tahun.'),s:['lhdn']},
{ic:'⚖️',t:Q('Unfair dismissal','Buang kerja tidak adil'),b:Q('If you think you were dismissed without a fair reason (or forced to resign), you can file a representation with the Department of Industrial Relations under Section 20 of the Industrial Relations Act 1967, within 60 days of the dismissal.','Jika anda rasa dibuang kerja tanpa sebab yang adil (atau dipaksa berhenti), anda boleh memfailkan representasi kepada Jabatan Perhubungan Perusahaan di bawah Seksyen 20 Akta Perhubungan Perusahaan 1967, dalam tempoh 60 hari dari tarikh dibuang kerja.'),e:Q('Keep letters, messages and payslips. Do not miss the 60-day window.','Simpan surat, mesej dan slip gaji. Jangan terlepas tempoh 60 hari.'),r:Q('Before dismissing for misconduct, give written charges, a fair chance to answer (domestic inquiry), and keep records.','Sebelum membuang kerja kerana salah laku, beri pertuduhan bertulis, peluang adil untuk menjawab (siasatan dalaman), dan simpan rekod.'),s:['ir']},
{ic:'🔒',t:Q('Your personal data','Data peribadi anda'),b:Q('The Personal Data Protection Act 2010 says companies must protect the CVs, IC copies and records they collect, use them only for the stated purpose, and keep them safe.','Akta Perlindungan Data Peribadi 2010 menetapkan syarikat mesti melindungi CV, salinan IC dan rekod yang dikumpul, menggunakannya hanya untuk tujuan yang dinyatakan, dan menyimpannya dengan selamat.'),e:Q('Be careful sending IC copies over personal WhatsApp. Use the company’s official channel.','Berhati-hati menghantar salinan IC melalui WhatsApp peribadi. Guna saluran rasmi syarikat.'),r:Q('Collect only what you need, limit who can see it, and do not keep rejected candidates’ data longer than needed.','Kumpul yang perlu sahaja, hadkan siapa boleh melihatnya, dan jangan simpan data calon yang ditolak lebih lama daripada perlu.'),s:['pdp']},
{ic:'📄',t:Q('What a good offer letter includes','Apa yang perlu ada dalam surat tawaran'),b:Q('Job title, start date, place of work, basic salary and allowances, probation period, working hours and rest days, leave, benefits, notice period, EPF / SOCSO / EIS, and the governing law.','Jawatan, tarikh mula, tempat kerja, gaji pokok dan elaun, tempoh percubaan, waktu kerja dan hari rehat, cuti, faedah, tempoh notis, KWSP / PERKESO / SIP, dan undang-undang yang terpakai.'),e:Q('Read it fully before signing. Ask about anything unclear, in writing.','Baca sepenuhnya sebelum menandatangani. Tanya apa-apa yang tidak jelas, secara bertulis.'),r:Q('Use one template, keep a signed copy, and make sure the terms are no worse than the law.','Guna satu templat, simpan salinan bertandatangan, dan pastikan syarat tidak kurang daripada undang-undang.'),s:['dd','mw']}
];
function renderLaw(){
 $('#lawBody').innerHTML=`<h2 class="h2">${t('l_h')}</h2><p class="sub">${t('l_sub')}</p>
 <div class="toolbar"><button type="button" class="chip" data-lv="emp" aria-pressed="${lawView==='emp'}">👤 ${t('l_emp')}</button><button type="button" class="chip" data-lv="er" aria-pressed="${lawView==='er'}">🏢 ${t('l_er')}</button></div>
 <div class="cards">${LAW.map(x=>`<div class="card"><h3>${x.ic} ${L(x.t)}</h3><p style="margin:0 0 10px">${L(x.b)}</p><div class="tip ${lawView}"><b>${lawView==='emp'?'👤':'🏢'}</b> ${L(lawView==='emp'?x.e:x.r)}</div><p class="src">${t('l_src')}: ${x.s.map(k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join(' · ')}</p></div>`).join('')}</div>
 <div class="note warn" style="margin-top:16px"><span aria-hidden="true">⚠️</span><span>${t('l_disc')}</span></div>`;
 $('#lawBody').querySelectorAll('[data-lv]').forEach(el=>el.onclick=()=>{lawView=el.dataset.lv;store.set('lawView',lawView);renderLaw()});
}
function renderSuite(){renderSwitcher();if(curSect!=='interview'){const r={home:renderHome,profile:renderProfile,docs:renderDocs,jobs:renderJobs,law:renderLaw}[curSect];if(r)r()}}
