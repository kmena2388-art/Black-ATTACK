const icons = {
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 leaf:'<path d="M20 3C9 3 3 8 5 16c6 5 15 1 15-13Z"/><path d="M3 21 15 9"/>',
 home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',
 room:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
 chat:'<path d="M21 11a8 8 0 0 1-8 8H8l-5 3V11a9 9 0 0 1 18 0Z"/>',
 file:'<path d="M6 2h8l5 5v15H6Z"/><path d="M14 2v6h5M9 13h7M9 17h7"/>',
 shield:'<path d="m12 2 9 4v6c0 5-5 9-9 10-4-1-9-5-9-10V6Z"/><path d="m8 12 3 3 5-6"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="2"/><path d="m3 17 6-5 4 3 4-6 4 5"/>',
 prompt:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 idea:'<path d="M9 18h6M9 21h6M8 14c-6-6 0-12 4-12s10 6 4 12l-1 2H9Z"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6M18 14a6 6 0 0 1 4 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||icons.spark)+'</svg>';
const words = {
 en:{dashboard:'Dashboard',classrooms:'Classrooms',messages:'Direct Messages',submissions:'Submissions',admin:'Admin Panel',photos:'Photos',prompts:'Prompts',ideas:'Ideas',chat:'AI Chat',workspace:'AI Workspace',navigation:'Navigation',welcome:'Welcome back',overview:'Your nursery at a glance',hero:'A thoughtful space for little learners.',herotext:'Manage classrooms, staff conversations and daily submissions in one workspace.',rooms:'Classrooms',staff:'Staff members',pending:'Pending reviews',threads:'Conversations',quick:'AI Workspace',quicktext:'Tools for planning and creativity',activity:'Recent submissions',roomlist:'Classroom overview',view:'View all',photoDesc:'Create classroom visuals',promptDesc:'Reusable teaching prompts',ideaDesc:'Age-adapted activity ideas',chatDesc:'Your planning assistant',login:'Workspace login',logintext:'Enter the local demonstration workspace.',name:'Display name',role:'Role',teacher:'Teacher',adminRole:'Admin',enter:'Enter demo workspace',demo:'Demo mode · No real accounts or authentication',signature:'Made by Karas Mina Soliman',roomdesc:'Classroom rosters and shared activity.',roster:'Roster',files:'Shared files',logs:'Activity',send:'Send',message:'Message',to:'Conversation with',submit:'Submit a deliverable',title:'Title',description:'Description',file:'Attachment',status:'Status',review:'Mark reviewed',approve:'Approve',reject:'Reject',expense:'Expense review',admintext:'Review demo submissions and onboarding requests.',onboard:'Onboarding queue',noPending:'No items waiting.',twofa:'Admin 2FA',twofaText:'Two-factor authentication is unavailable in this local demo.',invite:'Create demo invitation',person:'Staff name',approveUser:'Approve staff',rejectUser:'Reject staff',generate:'Generate',age:'Age group',topic:'Topic',result:'Result',prompt:'Prompt',use:'Use template',logout:'Exit demo',language:'العربية',theme:'Toggle theme',menu:'Open navigation',profile:'Profile',picture:'Profile picture',save:'Save profile',reviewed:'Reviewed',approved:'Approved',rejected:'Rejected',pendingStatus:'Pending',expenseWord:'Expense request',select:'Select file',photoNotice:'Use fictional, non-identifying descriptions. Image generation is not connected in this demo.',noFiles:'No shared files yet.',local:'Changes are stored in this browser only.',assistant:'Ask about classroom planning',sendPrompt:'Write your question',saved:'Saved',template:'Plan a sensory activity',empty:'Nothing here yet.',request:'Request access',inviteName:'Invitation name',create:'Create',download:'Download',demoCode:'Demo invitation created',all:'All submissions'},
 ar:{dashboard:'لوحة المعلومات',classrooms:'الفصول',messages:'الرسائل المباشرة',submissions:'التسليمات',admin:'لوحة الإدارة',photos:'الصور',prompts:'القوالب',ideas:'الأفكار',chat:'محادثة الذكاء',workspace:'مساحة الذكاء الاصطناعي',navigation:'التنقل',welcome:'مرحباً بعودتك',overview:'نظرة عامة على الحضانة',hero:'مساحة مميزة لصغار المتعلمين.',herotext:'أدر الفصول ومحادثات الموظفين والتسليمات اليومية من مكان واحد.',rooms:'الفصول',staff:'الموظفون',pending:'مراجعات معلقة',threads:'المحادثات',quick:'مساحة الذكاء الاصطناعي',quicktext:'أدوات للتخطيط والإبداع',activity:'أحدث التسليمات',roomlist:'نظرة على الفصول',view:'عرض الكل',photoDesc:'إنشاء صور تعليمية',promptDesc:'قوالب تعليمية قابلة لإعادة الاستخدام',ideaDesc:'أنشطة مناسبة للعمر',chatDesc:'مساعد التخطيط',login:'تسجيل الدخول',logintext:'ادخل إلى مساحة العرض المحلية.',name:'الاسم المعروض',role:'الدور',teacher:'معلم',adminRole:'مدير',enter:'دخول العرض',demo:'وضع العرض · لا توجد حسابات حقيقية',signature:'Made by Karas Mina Soliman',roomdesc:'قوائم الفصول والأنشطة المشتركة.',roster:'الطلاب',files:'الملفات المشتركة',logs:'النشاط',send:'إرسال',message:'الرسالة',to:'محادثة مع',submit:'تسليم عمل',title:'العنوان',description:'الوصف',file:'مرفق',status:'الحالة',review:'تمت المراجعة',approve:'موافقة',reject:'رفض',expense:'مراجعة المصروفات',admintext:'مراجعة التسليمات وطلبات الانضمام التجريبية.',onboard:'طلبات الانضمام',noPending:'لا توجد عناصر معلقة.',twofa:'التحقق بخطوتين',twofaText:'التحقق بخطوتين غير متاح في هذا العرض المحلي.',invite:'إنشاء دعوة تجريبية',person:'اسم الموظف',approveUser:'قبول الموظف',rejectUser:'رفض الموظف',generate:'إنشاء',age:'الفئة العمرية',topic:'الموضوع',result:'النتيجة',prompt:'القالب',use:'استخدام القالب',logout:'الخروج من العرض',language:'English',theme:'تغيير المظهر',menu:'فتح القائمة',profile:'الملف الشخصي',picture:'الصورة الشخصية',save:'حفظ الملف',reviewed:'تمت المراجعة',approved:'مقبول',rejected:'مرفوض',pendingStatus:'معلق',expenseWord:'طلب مصروفات',select:'اختيار ملف',photoNotice:'استخدم أوصافاً خيالية دون بيانات شخصية. توليد الصور غير متصل في العرض.',noFiles:'لا توجد ملفات مشتركة بعد.',local:'تُحفظ التغييرات في هذا المتصفح فقط.',assistant:'اسأل عن تخطيط الأنشطة',sendPrompt:'اكتب سؤالك',saved:'تم الحفظ',template:'خطط لنشاط حسي',empty:'لا توجد عناصر بعد.',request:'طلب الانضمام',inviteName:'اسم المدعو',create:'إنشاء',download:'تنزيل',demoCode:'تم إنشاء دعوة تجريبية',all:'كل التسليمات'}
};
const initial = () => ({
 rooms:[{name:'Sunflower Room',ar:'غرفة دوار الشمس',age:'3–4',roster:['Child A','Child B','Child C']},{name:'Rainbow Room',ar:'غرفة قوس قزح',age:'4–5',roster:['Child D','Child E']},{name:'Little Stars',ar:'النجوم الصغيرة',age:'2–3',roster:['Child F','Child G']}],
 staff:['Maya','Omar','Lina'], submissions:[{id:1,title:'Nature activity plan',description:'Outdoor learning plan',owner:'Maya',status:'pendingStatus'},{id:2,title:'Weekly classroom update',description:'Weekly summary',owner:'Lina',status:'reviewed'}],
 messages:{Maya:[],Omar:[],Lina:[]}, applicants:[], profile:{name:'Karas',role:'adminRole',picture:''}, events:[]
});
let data; try {data=JSON.parse(localStorage.getItem('kidogogy-data'))||initial()} catch {data=initial()}
let lang=localStorage.getItem('kidogogy-lang')||'en', dark=localStorage.getItem('kidogogy-theme')==='dark', logged=false, page='dashboard', drawer=false, selectedRoom=0, selectedChat='Maya', aiResult='', toastTimer;
const t=k=>words[lang][k]||k;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>localStorage.setItem('kidogogy-data',JSON.stringify(data));
const event=s=>{data.events.unshift({text:s,time:new Date().toLocaleString()});data.events=data.events.slice(0,100);save()};
const brand=()=>'<div class="brand"><span class="mark">'+icon('leaf')+'</span>Kidogogy</div>';
const avatar=(name,pic='')=>'<span class="avatar">'+(pic?'<img alt="" src="'+esc(pic)+'">':esc(name.slice(0,1).toUpperCase()))+'</span>';
const navItems=[['dashboard','home'],['classrooms','room'],['messages','chat'],['submissions','file'],['admin','shield']];
const aiItems=[['photos','photo'],['prompts','prompt'],['ideas','idea'],['chat','spark']];
function nav(){
 const item=([k,i])=>'<button class="navitem '+(page===k?'active':'')+'" data-go="'+k+'">'+icon(i)+esc(t(k))+'</button>';
 return '<div class="navlabel">'+t('navigation')+'</div>'+navItems.filter(([k])=>k!=='admin'||data.profile.role==='adminRole').map(item).join('')+'<div class="navlabel">'+t('workspace')+'</div>'+aiItems.map(item).join('');
}
function toast(s){document.querySelector('.toast')?.remove();let el=document.createElement('div');el.className='toast';el.textContent=s;document.body.append(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2500)}
function btn(label,action,cls='button'){return '<button class="'+cls+'" data-action="'+action+'">'+esc(label)+'</button>'}
function head(title,sub=''){return '<div class="pagehead"><div class="eyebrow">Kidogogy</div><h1>'+esc(t(title))+'</h1><p class="muted">'+esc(sub)+'</p></div>'}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.classList.toggle('dark',dark);
 let root=document.getElementById('app');
 if(!logged){root.innerHTML='<div class="loginwrap"><div class="loginlayout"><section class="loginintro">'+brand()+'<div class="introcopy"><div class="eyebrow">'+t('overview')+'</div><h1>'+t('hero')+'</h1><p>'+t('herotext')+'</p></div>'+gardenArt+'</section><section class="card logincard"><div class="eyebrow">'+t('demo')+'</div><h2>'+t('login')+'</h2><p class="muted">'+t('logintext')+'</p><form id="login" class="form" style="margin-top:20px"><label class="field">'+t('name')+'<input name="name" required maxlength="60" value="'+esc(data.profile.name)+'"></label><label class="field">'+t('role')+'<select name="role"><option value="adminRole">'+t('adminRole')+'</option><option value="teacher">'+t('teacher')+'</option></select></label><button class="button">'+t('enter')+'</button></form><div class="loginfoot">'+btn(t('language'),'lang','linkbtn')+' · '+btn(t('theme'),'theme','linkbtn')+'</div></section></div><div class="loginsign">'+t('signature')+'</div></div>';return}
 root.innerHTML='<div class="shell"><header class="top"><button class="iconbtn" data-action="menu" aria-label="'+t('menu')+'">'+icon('menu')+'</button>'+brand()+'<div class="topend"><button class="iconbtn" data-action="lang" aria-label="'+t('language')+'">'+(lang==='en'?'ع':'EN')+'</button><button class="iconbtn" data-action="theme" aria-label="'+t('theme')+'">'+icon('sun')+'</button><button data-go="profile" aria-label="'+t('profile')+'">'+avatar(data.profile.name,data.profile.picture)+'</button></div></header><div class="layout"><aside class="rail">'+nav()+'<div class="railfoot">'+t('demo')+'<br>'+t('signature')+'</div></aside><main id="main">'+content()+'<footer>'+t('signature')+' · '+t('local')+'</footer></main></div></div>'+(drawer?'<div class="drawerlayer" data-action="backdrop"><aside class="drawer" role="dialog" aria-modal="true"><div class="row">'+brand()+'<span class="grow"></span><button class="iconbtn" data-action="close" aria-label="Close">'+icon('close')+'</button></div>'+nav()+'<div class="railfoot">'+btn(t('profile'),'profile','linkbtn')+' · '+btn(t('logout'),'logout','linkbtn')+'</div></aside></div>':'');
}
const gardenArt='<svg class="gardenart" viewBox="0 0 440 255" aria-hidden="true"><g stroke="none"><circle cx="347" cy="46" r="29" fill="#d9ee91"/><path d="M0 210 Q80 85 185 162 Q276 76 440 140 V255 H0Z" fill="#4c9a77"/><path d="M0 231 Q110 143 224 200 Q345 130 440 179 V255 H0Z" fill="#80b77d"/><path d="M0 249 Q120 185 255 227 Q342 178 440 199 V255 H0Z" fill="#add18e"/><path d="M210 235 Q202 163 240 126 Q252 176 213 207 Q165 181 152 144 Q202 153 210 205Z" fill="#e1f19c"/></g></svg>';
const art='<svg class="heroart" viewBox="0 0 260 200" preserveAspectRatio="xMidYMid slice"><g stroke="none"><circle cx="205" cy="38" r="24" fill="#d7ed88"/><path d="M25 200 Q75 95 125 137 Q175 60 260 109V200Z" fill="#65aa84"/><path d="M80 200 Q130 118 200 160 Q235 122 260 133V200Z" fill="#a1cb84"/><path d="M160 200 Q154 135 191 111 Q198 155 160 176 Q121 154 116 121 Q154 130 160 170Z" fill="#e3f49d"/></g></svg>';
function roomName(r){return lang==='ar'?r.ar:r.name}
function subRow(s,actions=false){return '<div class="row"><span class="staticon">'+icon('file')+'</span><div class="grow"><h3>'+esc(s.title)+'</h3><p class="muted">'+esc(s.owner)+' · '+esc(s.description)+'</p>'+(s.expense?'<span class="tag">'+t('expenseWord')+'</span>':'')+(s.attachment?'<div class="filelist">'+esc(s.attachment.name)+' '+btn(t('download'),'download:'+s.id,'linkbtn')+'</div>':'')+'</div><span class="tag">'+t(s.status)+'</span></div>'+(actions?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">'+btn(t('review'),'status:'+s.id+':reviewed','button secondary')+btn(t('approve'),'status:'+s.id+':approved')+btn(t('reject'),'status:'+s.id+':rejected','button secondary')+'</div>':'')}
function dashboard(){
 const stats=[['room','rooms',data.rooms.length],['people','staff',data.staff.length],['clock','pending',data.submissions.filter(s=>s.status==='pendingStatus').length],['chat','threads',Object.keys(data.messages).length]];
 return '<section class="hero">'+art+'<div class="herotext"><div class="eyebrow">'+t('welcome')+' · '+esc(data.profile.name)+'</div><h1>'+t('hero')+'</h1><p class="muted">'+t('herotext')+'</p></div></section><div class="grid stats">'+stats.map(([i,k,n])=>'<div class="card"><span class="staticon">'+icon(i)+'</span><div class="statnum">'+n+'</div><div class="statlabel">'+t(k)+'</div></div>').join('')+'</div><div class="sectionhead"><div><div class="eyebrow">'+t('quicktext')+'</div><h2>'+t('quick')+'</h2></div></div><div class="grid tiles">'+aiItems.map(([k,i])=>'<button class="card tile" data-go="'+k+'"><span class="tileicon">'+icon(i)+'</span><h3>'+t(k)+'</h3><p class="muted">'+t({photos:'photoDesc',prompts:'promptDesc',ideas:'ideaDesc',chat:'chatDesc'}[k])+'</p></button>').join('')+'</div><div class="sectionhead"><h2>'+t('overview')+'</h2></div><div class="grid lower"><section class="card"><div class="sectionhead" style="margin:0 0 6px"><h3>'+t('roomlist')+'</h3><button class="linkbtn" data-go="classrooms">'+t('view')+'</button></div>'+data.rooms.map((r,i)=>'<button class="row" style="width:100%;text-align:start" data-room="'+i+'"><span class="staticon">'+icon('room')+'</span><div class="grow"><h3>'+esc(roomName(r))+'</h3><p class="muted">'+t('age')+' '+r.age+'</p></div>'+icon('arrow')+'</button>').join('')+'</section><section class="card"><div class="sectionhead" style="margin:0 0 6px"><h3>'+t('activity')+'</h3><button class="linkbtn" data-go="submissions">'+t('view')+'</button></div>'+data.submissions.slice(0,3).map(s=>subRow(s)).join('')+'</section></div>';
}
function content(){
 if(page==='dashboard')return dashboard();
 if(page==='classrooms'){
  let r=data.rooms[selectedRoom], shared=data.submissions.filter(s=>s.room===selectedRoom);
  return head('classrooms',t('roomdesc'))+'<div class="grid split"><div class="card">'+data.rooms.map((x,i)=>'<button class="navitem '+(i===selectedRoom?'active':'')+'" data-room="'+i+'">'+icon('room')+esc(roomName(x))+'</button>').join('')+'</div><section class="card"><h2>'+esc(roomName(r))+'</h2><p class="muted">'+t('age')+' '+r.age+'</p><h3 style="margin-top:18px">'+t('roster')+'</h3>'+r.roster.map(n=>'<div class="row">'+avatar(n)+'<span>'+esc(n)+'</span></div>').join('')+'<h3 style="margin-top:18px">'+t('files')+'</h3>'+(shared.map(s=>subRow(s)).join('')||'<p class="muted">'+t('noFiles')+'</p>')+'<h3 style="margin-top:18px">'+t('logs')+'</h3>'+(shared.map(s=>'<div class="row">'+esc(s.title)+' · '+t(s.status)+'</div>').join('')||'<p class="muted">'+t('empty')+'</p>')+'</section></div>';
 }
 if(page==='messages'){
  let msgs=data.messages[selectedChat]||[];
  return head('messages',t('local'))+'<div class="grid split"><section class="card">'+Object.keys(data.messages).map(n=>'<button class="navitem '+(n===selectedChat?'active':'')+'" data-chat="'+esc(n)+'">'+avatar(n)+esc(n)+'</button>').join('')+'</section><section class="card"><div class="row">'+avatar(selectedChat)+'<h3>'+esc(selectedChat)+'</h3></div>'+
   msgs.map((m,i)=>'<div class="message mine">'+esc(m.text)+(m.expense?'<div>'+t('expenseWord')+'</div>':'')+(m.attachment?'<div>'+esc(m.attachment.name)+' <button class="linkbtn" data-message-file="'+i+'">'+t('download')+'</button></div>':'')+'</div>').join('')+
   '<form id="message" class="form"><label class="field">'+t('message')+'<textarea name="text" required maxlength="2000"></textarea></label><label class="field">'+t('file')+'<input type="file" name="file"></label><button class="button">'+t('send')+'</button></form></section></div>';
 }
 if(page==='submissions')return head('submissions',t('local'))+'<div class="grid split"><section class="card"><h2>'+t('submit')+'</h2><form id="submission" class="form"><label class="field">'+t('title')+'<input name="title" required maxlength="100"></label><label class="field">'+t('description')+'<textarea name="description" required maxlength="2000"></textarea></label><label class="field">'+t('classrooms')+'<select name="room"><option value="">—</option>'+data.rooms.map((r,i)=>'<option value="'+i+'">'+esc(roomName(r))+'</option>').join('')+'</select></label><label class="field">'+t('file')+'<input type="file" name="file"></label><button class="button">'+t('submit')+'</button></form></section><section class="card"><h2>'+t('all')+'</h2>'+data.submissions.map(s=>subRow(s)).join('')+'</section></div>';
 if(page==='admin'&&data.profile.role==='adminRole')return head('admin',t('admintext'))+'<div class="grid split"><section class="card"><h2>'+t('onboard')+'</h2><form id="invite" class="form"><label class="field">'+t('person')+'<input name="person" required maxlength="60"></label><button class="button">'+t('invite')+'</button></form>'+ (data.applicants.length?data.applicants.map((a,i)=>'<div class="row"><span class="grow">'+esc(a.name)+' · '+t(a.status)+'</span>'+(a.status==='pendingStatus'?btn(t('approveUser'),'app:'+i+':approved')+btn(t('rejectUser'),'app:'+i+':rejected','button secondary'):'')+'</div>').join(''):'<p class="muted">'+t('noPending')+'</p>')+'</section><section class="card"><h2>'+t('twofa')+'</h2><p class="notice">'+t('twofaText')+'</p></section></div><div class="sectionhead"><h2>'+t('expense')+'</h2></div><section class="card">'+(data.submissions.filter(s=>s.expense).map(s=>subRow(s,true)).join('')||t('noPending'))+'</section><div class="sectionhead"><h2>'+t('all')+'</h2></div><section class="card">'+data.submissions.map(s=>subRow(s,true)).join('')+'</section><div class="sectionhead"><h2>'+t('logs')+'</h2></div><section class="card">'+(data.events.map(e=>'<div class="row">'+esc(e.text)+' · '+esc(e.time)+'</div>').join('')||t('empty'))+'</section>';
 if(page==='profile')return head('profile')+'<section class="card"><form id="profile" class="form"><label class="field">'+t('name')+'<input name="name" required maxlength="60" value="'+esc(data.profile.name)+'"></label><label class="field">'+t('picture')+'<input type="file" name="picture" accept="image/*"></label><button class="button">'+t('save')+'</button></form><div class="sectionhead">'+btn(t('logout'),'logout','button secondary')+'</div></section>';
 if(aiItems.some(([k])=>k===page))return head(page,t({photos:'photoDesc',prompts:'promptDesc',ideas:'ideaDesc',chat:'chatDesc'}[page]))+'<section class="card"><p class="notice">'+(page==='photos'?t('photoNotice'):t('demo'))+'</p><form id="ai" class="form" style="margin-top:16px"><label class="field">'+t('age')+'<select name="age"><option>2–3</option><option>3–4</option><option>4–5</option><option>5–6</option></select></label><label class="field">'+t(page==='chat'?'assistant':'topic')+'<textarea name="topic" required maxlength="500" placeholder="'+esc(t(page==='chat'?'sendPrompt':'template'))+'"></textarea></label><button class="button">'+t('generate')+'</button></form>'+(aiResult?'<div class="sectionhead"><h3>'+t('result')+'</h3></div><div class="message">'+esc(aiResult)+'</div>':'')+'</section>';
 return dashboard();
}
function navigate(p){
 if(p==='admin'&&data.profile.role!=='adminRole')return;
 page=p;drawer=false;aiResult='';location.hash=p;render();window.scrollTo(0,0);
}
function expense(text){return /\b(expense|purchase|reimburse|buy|budget|cost|receipt)\b|مصاريف|شراء|ميزانية|تكلفة|فاتورة/i.test(text)}
function makeIdea(kind,topic,age,language){
 if(language==='ar'){
  if(kind==='photos')return 'وصف بصري مقترح: رسوم تعليمية خيالية عن '+topic+'، مناسبة لعمر '+age+'، بألوان هادئة وأشكال بسيطة، دون أشخاص يمكن التعرف عليهم.';
  if(kind==='prompts')return 'قالب مقترح: صمم نشاطاً عن '+topic+' للأطفال بعمر '+age+'. اذكر الهدف والمواد والخطوات وطريقة التقييم.';
  return 'خطة مقترحة لعمر '+age+' حول '+topic+'\n١. تمهيد قصير باستخدام صور أو أشياء آمنة.\n٢. نشاط جماعي للاستكشاف والفرز.\n٣. مشاركة ما تعلمه الأطفال.\nالهدف: تشجيع الفضول والتواصل.';
 }
 if(kind==='photos')return 'Visual brief: fictional educational illustration about '+topic+', suitable for ages '+age+'. Use gentle colors and simple shapes. Avoid identifiable people.';
 if(kind==='prompts')return 'Template: Design an activity about '+topic+' for ages '+age+'. Include a learning goal, materials, steps and a simple observation checklist.';
 return 'Planning outline for ages '+age+' · '+topic+'\n1. Introduce the theme with safe objects or pictures.\n2. Invite children to explore and sort materials together.\n3. Ask children to share what they noticed.\nGoal: encourage curiosity and communication.';
}
async function readFile(file){
 if(!file||!file.size)return null;
 if(file.size>1024*1024)throw new Error(lang==='ar'?'الحد الأقصى ١ ميغابايت':'Demo file limit is 1 MB.');
 return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve({name:file.name,data:r.result});r.onerror=reject;r.readAsDataURL(file)});
}
document.addEventListener('click',e=>{
 let mf=e.target.closest('[data-message-file]');if(mf){let f=data.messages[selectedChat]?.[Number(mf.dataset.messageFile)]?.attachment;if(f){let link=document.createElement('a');link.href=f.data;link.download=f.name;link.click()}return}
 let go=e.target.closest('[data-go]');if(go){navigate(go.dataset.go);return}
 let room=e.target.closest('[data-room]');if(room){selectedRoom=Number(room.dataset.room);navigate('classrooms');return}
 let chat=e.target.closest('[data-chat]');if(chat){selectedChat=chat.dataset.chat;render();return}
 let el=e.target.closest('[data-action]');if(!el)return;
 let a=el.dataset.action;
 if(a==='backdrop'&&e.target!==el)return;
 if(a==='menu'){drawer=true;render();document.querySelector('.drawer button')?.focus();return}
 if(a==='close'||a==='backdrop'){drawer=false;render();document.querySelector('[data-action="menu"]')?.focus();return}
 if(a==='lang'){lang=lang==='en'?'ar':'en';localStorage.setItem('kidogogy-lang',lang);render();return}
 if(a==='theme'){dark=!dark;localStorage.setItem('kidogogy-theme',dark?'dark':'light');render();return}
 if(a==='logout'){logged=false;drawer=false;page='dashboard';location.hash='';render();return}
 if(a==='profile'){navigate('profile');return}
 let [type,id,value]=a.split(':');
 if(type==='status'&&data.profile.role==='adminRole'){let s=data.submissions.find(x=>x.id===Number(id));if(s){s.status=value;event(s.title+' · '+t(value));render()}return}
 if(type==='app'&&data.profile.role==='adminRole'){let x=data.applicants[Number(id)];if(x){x.status=value;if(value==='approved'&&!data.staff.includes(x.name)){data.staff.push(x.name);data.messages[x.name]=[]}event(x.name+' · '+t(value));render()}return}
 if(type==='download'){let f=data.submissions.find(x=>x.id===Number(id))?.attachment;if(f){let link=document.createElement('a');link.href=f.data;link.download=f.name;link.click()}return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer){drawer=false;render();document.querySelector('[data-action="menu"]')?.focus()}});
document.addEventListener('submit',async e=>{
 e.preventDefault();let form=e.target;let f=new FormData(form);
 try{
 if(form.id==='login'){data.profile.name=String(f.get('name')).trim()||'Staff';data.profile.role=f.get('role');save();logged=true;let requested=location.hash.slice(1);page=[...navItems,...aiItems,['profile']].some(([k])=>k===requested)&&(requested!=='admin'||data.profile.role==='adminRole')?requested:'dashboard';location.hash=page;render();return}
  if(form.id==='message'){let text=String(f.get('text')).trim();if(!text)return;let attachment=await readFile(f.get('file'));let isExpense=expense(text);data.messages[selectedChat].push({text,expense:isExpense,attachment});if(isExpense)data.submissions.unshift({id:Date.now(),title:t('expenseWord'),description:text,owner:data.profile.name,status:'pendingStatus',expense:true});try{save()}catch{data.messages[selectedChat].pop();if(isExpense)data.submissions.shift();throw new Error('Browser storage is full. Try a smaller file.')}event(t('messages')+' · '+selectedChat);render();return}
  if(form.id==='submission'){let title=String(f.get('title')).trim(),description=String(f.get('description')).trim();if(!title||!description)return;let attachment=await readFile(f.get('file'));let room=f.get('room')===''?null:Number(f.get('room'));let s={id:Date.now(),title,description,room,owner:data.profile.name,status:'pendingStatus',expense:expense(title+' '+description),attachment};data.submissions.unshift(s);try{save()}catch{data.submissions.shift();throw new Error('Browser storage is full. Try a smaller file.')}event(title);render();return}
  if(form.id==='invite'&&data.profile.role==='adminRole'){let name=String(f.get('person')).trim();if(!name)return;data.applicants.push({name,status:'pendingStatus'});event(t('demoCode')+' · '+name);render();toast(t('demoCode'));return}
  if(form.id==='profile'){let pic=await readFile(f.get('picture'));data.profile.name=String(f.get('name')).trim()||data.profile.name;if(pic)data.profile.picture=pic.data;save();render();toast(t('saved'));return}
  if(form.id==='ai'){let topic=String(f.get('topic')).trim(),age=String(f.get('age'));if(!topic)return;
   aiResult=makeIdea(page,topic,age,lang);
   if(location.protocol==='http:'&&['localhost','127.0.0.1'].includes(location.hostname)){
    try{let res=await fetch('./api/compose',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:page,topic,age,language:lang})});if(res.ok){let json=await res.json();if(json.result)aiResult=json.result}}catch{}
   }
   render();return;
  }
 }catch(err){toast(err.message||'Could not save changes.')}
});
window.addEventListener('hashchange',()=>{let p=location.hash.slice(1);if(logged&&[...navItems,...aiItems,['profile']].some(([k])=>k===p)){if(p!=='admin'||data.profile.role==='adminRole'){page=p;drawer=false;aiResult='';render()}}});
render();
