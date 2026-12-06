const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const THEMES={
'Purple':{c:['#8B40F2','#4B65D4','#6BBBF6','#ADF1C6','#C1B3F1','#BC4AC6'],d:[0,5,2],l:[4,0,5]},
'Green':{c:['#5C1966','#021826','#01595A','#06F284','#9BFF6C','#EAF405'],d:[1,3,4],l:[4,2,0]},
'Blue':{c:['#276CE4','#ECE6DA','#1747BB','#D0C5F4','#1747BB'],d:[2,0,3],l:[3,2,0]},
'Pink':{c:['#E27396','#EB9AB2','#EFCFE3','#ECF2D8','#B3DEE2'],d:[0,1,4],l:[1,0,4]},
'Pink Lemonade':{c:['#D5306D','#FF92C1','#FBE0E0','#EEB17D','#EFD47A'],d:[0,1,4],l:[1,0,4]},
'Soft Purple':{c:['#EAF7EC','#E2D9D9','#DEAFC2','#D480BB','#A775C9'],d:[4,3,2],l:[2,4,3]},
'Bright':{c:['#FF3197','#FF99DF','#FFAC8F','#FEFDB2','#6CEBEF','#9BB7E8'],d:[0,4,3],l:[1,0,4]},
'Rosewood':{c:['#AA4761','#C58997','#9B86A7','#746885','#978E87','#372D35'],d:[5,0,2],l:[2,0,1]},
'Mango Tango':{c:['#F06B04','#F5CE02','#C0F126','#F5ECD2','#71DECC','#0099D6'],d:[5,0,1],l:[3,0,5]},
'Amaranth':{c:['#933B5B','#B5728A','#AABAAE','#E3D6BF','#9F9679'],d:[0,1,2],l:[3,0,2]},
'Cotton Candy':{c:['#F3A2BE','#FFD3DD','#F0F9F8','#C6E6E3','#81BFB7'],d:[4,0,3],l:[1,0,4]},
'Liberty Sky':{c:['#EEE2DF','#DEC1DB','#5B61B2','#2F80E4','#6DA0E1'],d:[2,3,1],l:[0,3,2]},
'Raspberry Citrus':{c:['#C02B53','#E16B83','#F4AF30','#BFB74C','#F5E9CF','#FFFCF5'],d:[0,2,1],l:[4,0,2]},
'Jellyfish':{c:['#E6BDF4','#E79BCF','#8B7EE4','#3974E1','#011A54'],d:[4,1,2],l:[0,2,1]},
'Gummy Worms':{c:['#FAA4B5','#F8B77C','#FFF183','#70C1E1','#82BA88'],d:[3,0,2],l:[2,0,3]},
'Tomato Jam':{c:['#F6FFEA','#FFDE96','#FA855A','#C93638','#62C4DA'],d:[3,2,4],l:[0,3,4]},
'Sugar Blossom':{c:['#F297A0','#F9D0CE','#B6BB79','#F3EBD8'],d:[2,0,1],l:[3,0,2]},
'Betta':{c:['#F3B9CB','#FFDCCB','#FDF0F9','#AFEBF3','#8ED5F3','#B5A2D4'],d:[5,0,4],l:[3,5,0]},
'Fern & Peach':{c:['#768E78','#C6C09C','#EBDEC0','#E79897','#FCAC83','#FCC88A'],d:[0,4,5],l:[2,3,4]},
'Dreamy Crimson':{c:['#805841','#DCF7F3','#FFFCDD','#FFD8D8','#F5A2A2'],d:[0,4,1],l:[2,4,0]}};
const MODES=[['AI CHAT','Свободный диалог с персонажем'],['AI RPG','Ролевая с ИИ-рассказчиком'],['MNO RPG','Ролевая с несколькими героями']];
const RATES=['Light','Normal','Spicy','NSFW'],LENS=['Короткие','Средние','Длинные'];
const SUG=['Аниме','Игры','Мистика','Фэнтези','Романтика','Драма','Юмор','slow burn'];
const heart=f=>`<svg viewBox="0 0 24 24"><path d="M12 21C5 15.5 2 12 2 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 10 2.5C22 12 19 15.5 12 21z" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
const rateHeart=r=>r==='Spicy'?heart(0):r==='NSFW'?heart(1):'';
const seed=[{id:'d1',name:'The Wanderer',description:'Незнакомец, который знает больше, чем говорит.',fandom:'Original',mode:'AI RPG',tags:['Мистика','slow burn'],lore:'Спокойный наблюдатель с загадочным прошлым.',scenario:'Поздний вечер. Он ждёт тебя на пустой станции.',greeting:'*Незнакомец поднимает взгляд от книги.* — Ты тоже ждёшь последний поезд?',rating:'Normal',length:'Средние',flirt:35,play:45,owner:'handy',public:true},{id:'d2',name:'Sunny Day',description:'Энергичный напарник для лёгких приключений.',fandom:'Original',mode:'AI CHAT',tags:['Игры','Юмор'],lore:'Оптимистичный и немного непоседливый.',scenario:'Вы решили прогуляться по городу.',greeting:'— Эй! Как насчёт небольшого приключения?',rating:'Light',length:'Короткие',flirt:60,play:90,owner:'handy',public:true},{id:'d3',name:'Velvet',description:'Загадочная хозяйка ночного клуба.',fandom:'Original',mode:'MNO RPG',tags:['Романтика','Драма'],lore:'Знает все секреты города.',scenario:'Клуб после полуночи.',greeting:'*Бархатный голос.* — Ты пришёл вовремя.',rating:'Spicy',length:'Средние',flirt:80,play:55,owner:'handy',public:true}];
const def={chars:seed,personas:[],chats:{},accounts:{},user:null,theme:'Purple',mode:'dark',deco:'stars',prefs:{spicy:false,nsfw:false,pub:true,prof:true}};
let S=Object.assign({},def,JSON.parse(localStorage.getItem('handyState')||'{}'));S.prefs=Object.assign({},def.prefs,S.prefs);S.deco=S.deco||S.decoration||'stars';
if(!THEMES[S.theme])S.theme='Purple';
S.chars.forEach(c=>{c.rating=c.rating||(RATES.includes(c.style)?c.style:'Normal');c.mode=(MODES.find(m=>m[0].replace(' ','').toLowerCase()===String(c.mode).replace(/\s/g,'').toLowerCase())||MODES[0])[0];c.owner=c.owner||'guest'});
Object.keys(S.chats).forEach(k=>{S.chats[k]=(S.chats[k]||[]).map(m=>m.r?m:{r:m.role==='user'?'u':'b',t:m.text||''})});
const save=()=>localStorage.setItem('handyState',JSON.stringify(S));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/\*(.+?)\*/g,'<em>$1</em>');
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2300)};
/* ---------- colors & themes ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v*(1-t)+y[i]*t))};
const lum=h=>{const [r,g,b]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const ink=h=>lum(h)>.42?'#1d1226':'#ffffff';
function setVars(){const T=THEMES[S.theme],[b,a,a2]=(S.mode==='dark'?T.d:T.l).map(i=>T.c[i]);let bg,card;
 if(S.mode==='dark'){bg=lum(b)<.04?b:mix(b,'#000000',.8);card=mix(bg,'#ffffff',.09)}else{bg=b;card=mix(b,'#ffffff',.6)}
 const tx=ink(bg),r=document.documentElement.style;
 Object.entries({bg,card,tx,ctx:ink(card),tx2:mix(tx,bg,.35),acc:a,'on-acc':ink(a),acc2:a2,'on-acc2':ink(a2),line:mix(ink(card),card,.8)}).forEach(([k,v])=>r.setProperty('--'+k,v));
 document.body.dataset.deco=S.deco;$('meta[name=theme-color]').content=bg;save()}
function applyTheme(origin){const run=()=>{setVars();renderSettings()};
 if(origin&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const t=document.startViewTransition(run),r=Math.hypot(Math.max(origin.x,innerWidth-origin.x),Math.max(origin.y,innerHeight-origin.y));
  t.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${origin.x}px ${origin.y}px)`,`circle(${r}px at ${origin.x}px ${origin.y}px)`]},{duration:1000,easing:'cubic-bezier(.25,.8,.25,1)',pseudoElement:'::view-transition-new(root)'}))}
 else if(origin){const old=getComputedStyle(document.body).backgroundColor;run();const e=document.createElement('i');e.style.cssText=`position:fixed;z-index:9999;pointer-events:none;border-radius:50%;left:${origin.x}px;top:${origin.y}px;width:10px;height:10px;background:${old};transform:translate(-50%,-50%) scale(1);transition:transform 1s,opacity 1s`;document.body.append(e);requestAnimationFrame(()=>{e.style.opacity=0;e.style.transform=`translate(-50%,-50%) scale(${innerWidth/3})`});setTimeout(()=>e.remove(),1100)}
 else run()}
function ambient(){const ch={stars:'✦',hearts:'♥',snow:'❄'}[S.deco];$('#ambient').innerHTML=Array.from({length:16},()=>`<span style="left:${Math.random()*100}%;font-size:${12+Math.random()*22}px;animation-duration:${12+Math.random()*16}s;animation-delay:-${Math.random()*20}s">${ch}</span>`).join('')}
/* ---------- helpers ---------- */
const me=()=>S.accounts[S.user]||{display:'Гость',bio:'Войди, чтобы сохранить профиль.',avatar:''};
const myId=()=>S.user||'guest';
const avStyle=(el,a,t)=>{el.style.backgroundImage=a?`url(${a})`:'';el.textContent=a?'':(t||'?')[0].toUpperCase()};
function readImg(f,cb){if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,320/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.85))};i.src=r.result};r.readAsDataURL(f)}
const visible=c=>(c.owner===myId()||(c.public!==false&&S.prefs.pub))&&(c.rating!=='Spicy'||S.prefs.spicy||c.owner===myId())&&(c.rating!=='NSFW'||S.prefs.nsfw||c.owner===myId());
const tile=c=>`<button class="tile" data-open="${esc(c.id)}"><div class="art" ${c.avatar?`style="background-image:url(${c.avatar})"`:''}>${c.avatar?'':esc(c.name[0])}</div><span class="mdl">${esc(c.mode)}</span>${c.rating==='Spicy'||c.rating==='NSFW'?`<span class="rt" title="${c.rating}">${rateHeart(c.rating)}</span>`:''}<div class="bd"><h3>${esc(c.name)}</h3><p>${esc(c.description||'')}</p><small>${(c.tags||[]).slice(0,3).map(t=>'#'+esc(t)).join(' ')}</small></div></button>`;
const bindOpen=()=>$$('[data-open]').forEach(b=>b.onclick=()=>openChat(b.dataset.open));
function seg(el,items,get,set,icon){el.innerHTML=items.map(i=>`<button data-v="${esc(Array.isArray(i)?i[0]:i)}" class="${get()===(Array.isArray(i)?i[0]:i)?'on':''}">${icon?icon(i):''}${esc(Array.isArray(i)?i[0]:i)}</button>`).join('');$$('#'+el.id+' button').forEach(b=>b.onclick=e=>{set(b.dataset.v,e);seg(el,items,get,set,icon)})}
function show(p){$$('.page').forEach(x=>x.classList.toggle('on',x.id==='p-'+p));$('#chat').classList.remove('open');drawer(false);scrollTo(0,0);if(p==='profile')renderProfile();if(p==='settings')renderSettings();if(p==='home')renderHome()}
/* ---------- home ---------- */
let fq='',ftags=new Set(),fmode=null;
function renderHome(){$('#modes').innerHTML=MODES.map(m=>`<button class="mode ${fmode===m[0]?'sel':''}" data-m="${m[0]}"><h3>${m[0]}</h3><p>${m[1]}</p></button>`).join('');
 $$('.mode').forEach(b=>b.onclick=()=>{fmode=fmode===b.dataset.m?null:b.dataset.m;renderHome()});
 const all=[...new Set([...SUG,...S.chars.flatMap(c=>c.tags||[])])];
 $('#tagPop').innerHTML=all.map(t=>`<button class="tg ${ftags.has(t)?'on':''}" data-t="${esc(t)}">${esc(t)}</button>`).join('');
 $$('#tagPop .tg').forEach(b=>b.onmousedown=e=>{e.preventDefault();ftags.has(b.dataset.t)?ftags.delete(b.dataset.t):ftags.add(b.dataset.t);renderHome()});
 $('#activeTags').innerHTML=[...ftags].map(t=>`<span class="tg on">#${esc(t)}</span>`).join('');
 const L=S.chars.filter(c=>visible(c)&&(!fmode||c.mode===fmode)&&[...ftags].every(t=>(c.tags||[]).some(x=>x.toLowerCase()===t.toLowerCase()))&&`${c.name} ${c.fandom} ${c.description} ${(c.tags||[]).join(' ')}`.toLowerCase().includes(fq));
 $('#resTitle').textContent=fmode||'Персонажи';$('#homeGrid').innerHTML=L.map(tile).join('')||'<div class="empty">Ничего не найдено. Измени запрос или теги.</div>';bindOpen()}
$('#q').oninput=e=>{fq=e.target.value.toLowerCase();renderHome()};
/* ---------- create ---------- */
let F;const resetF=()=>F={mode:'AI CHAT',tags:[],len:'Средние',rate:'Normal',av:'',flirt:50,play:50};resetF();
function hslider(id,l,r,key){$('#sliders').insertAdjacentHTML('beforeend',`<div class="hs"><div class="hs-l"><span>${l}</span><b id="${id}V">50%</b><span>${r}</span></div><div class="hs-t"><div class="hs-bar"><div class="hs-fill" id="${id}F"></div></div><input type="range" id="${id}" min="0" max="100" value="50"><div class="hs-h" id="${id}H">${heart(1)}</div></div></div>`);
 const i=$('#'+id),u=()=>{const p=i.value/100;F[key]=+i.value;$('#'+id+'V').textContent=i.value+'%';$('#'+id+'F').style.width=`calc(${p*100}% - ${p*30}px + 15px)`;const h=$('#'+id+'H');h.style.left=`calc(15px + ${p} * (100% - 30px))`;h.style.setProperty('--s',(.45+p*.95).toFixed(2));h.style.setProperty('--o',(.28+p*.72).toFixed(2));h.style.setProperty('--d',(1.5-p*.9).toFixed(2)+'s');h.style.setProperty('--ps',p>.3?'running':'paused')};i.oninput=u;u();i.u=u}
function createUI(){$('#sliders').innerHTML='';hslider('fl','Timid','Flirty','flirt');hslider('pl','Serious','Playful','play');
 seg($('#cMode'),MODES,()=>F.mode,v=>F.mode=v);seg($('#cLen'),LENS,()=>F.len,v=>F.len=v);seg($('#cRate'),RATES,()=>F.rate,v=>F.rate=v,r=>rateHeart(r)||'');
 const t=()=>{$('#cTags').innerHTML=F.tags.map((x,i)=>`<span>#${esc(x)}<b data-x="${i}">×</b></span>`).join('');$$('#cTags b').forEach(b=>b.onclick=()=>{F.tags.splice(+b.dataset.x,1);t()});$('#cSug').innerHTML=SUG.filter(x=>!F.tags.includes(x)).map(x=>`<button class="tg" data-s="${x}">+${x}</button>`).join('');$$('#cSug .tg').forEach(b=>b.onclick=()=>{F.tags.push(b.dataset.s);t()})};F.rt=t;t()}
$('#cTagIn').onkeydown=e=>{if(e.key==='Enter'||e.key===','){e.preventDefault();const v=e.target.value.trim().replace(/^#/,'');if(v&&!F.tags.includes(v))F.tags.push(v);e.target.value='';F.rt()}};
$('#cAv').onchange=e=>readImg(e.target.files[0],d=>{F.av=d;$('#cAvPrev').style.backgroundImage=`url(${d})`;$('#cAvPrev').textContent=''});
const ids=['cName','cPron','cAge','cFandom','cDesc','cLore','cLikes','cDislikes','cScen','cGreet'];
$('#saveChar').onclick=()=>{const n=$('#cName').value.trim();if(!n){toast('Введи имя персонажа');return}
 S.chars.unshift({id:'c'+Date.now(),name:n,pronouns:$('#cPron').value,age:$('#cAge').value,fandom:$('#cFandom').value||'Original',description:$('#cDesc').value,lore:$('#cLore').value,likesText:$('#cLikes').value,dislikes:$('#cDislikes').value,scenario:$('#cScen').value,greeting:$('#cGreet').value,mode:F.mode,tags:F.tags,length:F.len,rating:F.rate,flirt:F.flirt,play:F.play,public:$('#cPub').checked,avatar:F.av,owner:myId()});save();
 ids.forEach(i=>$('#'+i).value='');$('#cAvPrev').style.backgroundImage='';$('#cAvPrev').textContent='✦';resetF();createUI();toast('Персонаж сохранён');pTab='chars';show('profile')};
function parseImport(t){const g=(...k)=>{for(const x of k){const m=t.match(new RegExp('^\\s*'+x+'\\s*[:：-]\\s*(.+)$','im'));if(m)return m[1].trim()}return''},lines=t.split('\n').map(x=>x.trim()).filter(Boolean);
 return{name:g('name','имя')||(lines[0]||'').slice(0,45),pron:g('pronouns','местоимения'),age:g('age','возраст').replace(/\D/g,''),fandom:g('fandom','фандом'),likes:g('likes','любит'),dislikes:g('dislikes','не любит'),tags:g('tags','теги').split(/[,;]/).map(x=>x.trim().replace(/^#/,'')).filter(Boolean),desc:g('description','описание')||lines.find(x=>x.length>30)?.slice(0,160)||'',lore:g('lore','лор','история')||t.slice(0,2500)}}
async function doImport(){let t=$('#impText').value;for(const f of $('#impFile').files)t+='\n'+(await f.text()).replace(/<[^>]+>/g,' ');if(!t.trim()){toast('Добавь файл или текст');return}
 const p=parseImport(t);$('#cName').value=p.name;$('#cPron').value=p.pron;$('#cAge').value=p.age;$('#cFandom').value=p.fandom;$('#cLikes').value=p.likes;$('#cDislikes').value=p.dislikes;$('#cDesc').value=p.desc;$('#cLore').value=p.lore;p.tags.forEach(x=>!F.tags.includes(x)&&F.tags.push(x));F.rt();toast('Анкета заполнена — проверь и поправь')}
$('#impBtn').onclick=doImport;
/* ---------- profile ---------- */
let pTab='chars';
function renderProfile(){const m=me();avStyle($('#pAv'),m.avatar,m.display);$('#pName').textContent=m.display;$('#pUser').textContent='@'+myId();$('#pBio').textContent=m.bio||'';
 $('#pGrid').innerHTML=pTab==='chars'?(S.chars.filter(c=>c.owner===myId()).map(tile).join('')||'<div class="empty">Пока нет персонажей.</div>'):(S.personas.filter(p=>p.owner===myId()).map(p=>`<div class="tile"><div class="art">${esc(p.name[0])}</div><span class="rt" title="Приватная">🔒</span><div class="bd"><h3>${esc(p.name)}</h3><p>${esc(p.description||p.pronouns||'')}</p></div></div>`).join('')||'<div class="empty">Персоны приватные и видны только тебе.</div>');
 $$('[data-pt]').forEach(b=>b.classList.toggle('on',b.dataset.pt===pTab));bindOpen()}
$$('[data-pt]').forEach(b=>b.onclick=()=>{pTab=b.dataset.pt;renderProfile()});
function modal(h){$('#mc').innerHTML=h;$('#mb').classList.add('on');const c=$('#cancel');if(c)c.onclick=closeM}const closeM=()=>$('#mb').classList.remove('on');$('#mb').onclick=e=>{if(e.target.id==='mb')closeM()};
const acts=(ok,t)=>`<div class="macts"><button class="btn sec" id="cancel">Отмена</button><button class="btn" id="${ok}">${t}</button></div>`;
function persona(){modal(`<h3>Новая персона</h3><p class="sub">Приватна: видна только тебе</p><label>Имя<input id="psN"></label><label>Pronouns<input id="psP"></label><label>Описание<textarea id="psD" rows="3"></textarea></label>${acts('psOk','Создать')}`);
 $('#psOk').onclick=()=>{const n=$('#psN').value.trim();if(!n)return toast('Введи имя');S.personas.push({id:'p'+Date.now(),name:n,pronouns:$('#psP').value,description:$('#psD').value,owner:myId()});save();closeM();pTab='pers';show('profile')}}
function editProfile(){if(!S.user)return auth();const m=me();let av=m.avatar;modal(`<h3>Профиль</h3><div class="avup"><div class="avp" id="epAv"></div><label class="up" style="margin:0">Фото<input type="file" id="epF" accept="image/*" hidden></label></div><label>Имя<input id="epD" value="${esc(m.display)}" maxlength="35"></label><label>Username<input id="epU" value="${esc(S.user)}" maxlength="24"></label><label>О себе<textarea id="epB" rows="3">${esc(m.bio)}</textarea></label>${acts('epOk','Сохранить')}`);
 avStyle($('#epAv'),av,m.display);$('#epF').onchange=e=>readImg(e.target.files[0],d=>{av=d;avStyle($('#epAv'),d)});
 $('#epOk').onclick=()=>{const u=$('#epU').value.trim().replace(/[^\w]/g,'');if(!u)return toast('Некорректный username');if(u!==S.user&&S.accounts[u])return toast('Username занят');const a={...m,display:$('#epD').value.trim()||u,bio:$('#epB').value,avatar:av};if(u!==S.user){delete S.accounts[S.user];S.chars.concat(S.personas).forEach(x=>{if(x.owner===S.user)x.owner=u});S.user=u}S.accounts[u]=a;save();closeM();head();renderProfile();toast('Профиль обновлён')}}
async function sha(s){try{return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('handy:'+s)))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{return btoa(unescape(encodeURIComponent(s)))}}
function auth(reg=false){modal(`<h3>${reg?'Регистрация':'Вход'}</h3><p class="sub">Только юзернейм и пароль. Данные хранятся в этом браузере.</p><label>Username<input id="auU" autocomplete="username"></label><label>Пароль<input id="auP" type="password" autocomplete="${reg?'new':'current'}-password"></label><div class="macts" style="justify-content:space-between"><button class="btn sec" id="auSw">${reg?'Уже есть аккаунт':'Создать аккаунт'}</button><button class="btn" id="auOk">${reg?'Создать':'Войти'}</button></div>`);
 $('#auSw').onclick=()=>auth(!reg);$('#auOk').onclick=async()=>{const u=$('#auU').value.trim(),p=$('#auP').value;if(!/^\w{3,24}$/.test(u))return toast('Username: 3–24 символа, буквы/цифры/_');if(p.length<6)return toast('Пароль минимум 6 символов');const h=await sha(p);
  if(reg){if(S.accounts[u])return toast('Username занят');S.accounts[u]={hash:h,display:u,bio:'',avatar:''};S.chars.concat(S.personas).forEach(x=>{if(x.owner==='guest')x.owner=u})}else if(!S.accounts[u]||S.accounts[u].hash!==h)return toast('Неверный username или пароль');
  S.user=u;save();closeM();head();renderProfile();renderHome();toast(reg?'Аккаунт создан':'Добро пожаловать!')}}
function head(){const m=me();avStyle($('#topAv'),m.avatar,m.display);$('#topName').textContent=S.user||'Войти'}
/* ---------- settings ---------- */
function renderSettings(){seg($('#sMode'),['dark','light'],()=>S.mode,v=>{S.mode=v;applyTheme()});
 $('#themes').innerHTML=Object.entries(THEMES).map(([n,T])=>{const st=T.c.map((c,i)=>`${c} ${i*100/T.c.length}% ${(i+1)*100/T.c.length}%`).join(',');return`<button class="tg" data-th="${n}" style="background:none;text-align:center;padding:0"><i style="display:block;width:64px;height:64px;border-radius:50%;background:conic-gradient(${st});margin:0 auto 6px;border:3px solid ${S.theme===n?'var(--acc)':'transparent'};outline:3px solid ${S.theme===n?'var(--acc)':'transparent'};outline-offset:2px;transition:transform .45s var(--spring)"></i><small>${n}</small></button>`}).join('');
 $$('[data-th]').forEach(b=>b.onclick=e=>{const r=b.querySelector('i').getBoundingClientRect();S.theme=b.dataset.th;applyTheme({x:r.left+r.width/2,y:r.top+r.height/2})});
 seg($('#sDeco'),['stars','hearts','snow'],()=>S.deco,v=>{S.deco=v;setVars();ambient()},v=>({stars:'✦ ',hearts:'♥ ',snow:'❄ '}[v]));
 $('#pSpicy').checked=S.prefs.spicy;$('#pNsfw').checked=S.prefs.nsfw;$('#pPub').checked=S.prefs.pub;$('#pProf').checked=S.prefs.prof;$('#apiUrl').value=API().url;$('#apiKey').value=API().key;$('#apiFmt').value=API().fmt||'openai';$('#apiModel').value=API().model||''}
$('#apiFmt').onchange=e=>{API().fmt=e.target.value;save()};$('#apiModel').onchange=e=>{API().model=e.target.value.trim();save()};$('#apiUrl').onchange=e=>{API().url=e.target.value.trim();save()};$('#apiKey').onchange=e=>{API().key=e.target.value.trim();save()};
$('#pSpicy').onchange=e=>{S.prefs.spicy=e.target.checked;save();renderHome()};
$('#pNsfw').onchange=e=>{if(e.target.checked&&!confirm('Тебе есть 18 лет? NSFW-боты предназначены только для взрослых.')){e.target.checked=false;return}S.prefs.nsfw=e.target.checked;save();renderHome()};
$('#pPub').onchange=e=>{S.prefs.pub=e.target.checked;save();renderHome()};$('#pProf').onchange=e=>{S.prefs.prof=e.target.checked;save()};
/* ---------- drawer ---------- */
const D=$('#drawer');let dragX=null,moved=false;
function drawer(open=!D.classList.contains('open')){if(open&&!D.classList.contains('open')){D.classList.remove('open');void D.offsetWidth}D.classList.toggle('open',open);$('#scrim').classList.toggle('on',open);D.style.transform='';if(open)chatLists()}
const dt=$('#dtab');dt.onpointerdown=e=>{dragX=e.clientX;moved=false;dt.setPointerCapture(e.pointerId);D.style.transition='none'};
dt.onpointermove=e=>{if(dragX===null)return;const dx=e.clientX-dragX;if(Math.abs(dx)>4)moved=true;const base=D.classList.contains('open')?0:-D.offsetWidth,x=Math.max(-D.offsetWidth,Math.min(40,base+dx));D.style.transform=`translateX(${x}px)`;D.style.setProperty('--from',x+'px')};
dt.onpointerup=e=>{if(dragX===null)return;const dx=e.clientX-dragX,was=D.classList.contains('open');dragX=null;D.style.transition='';const open=!moved?!was:(was?dx>-D.offsetWidth/3:dx>D.offsetWidth/3);if(open&&was){D.style.transform='';return}D.classList.remove('open');if(open)D.style.setProperty('--from',(moved?base():-D.offsetWidth)+'px');drawer(open);function base(){return Math.max(-D.offsetWidth,Math.min(40,-D.offsetWidth+dx))}};
$('#scrim').onclick=()=>drawer(false);
/* ---------- chat ---------- */
let cur=null;
function chatLists(){const ids=Object.keys(S.chats).filter(i=>S.chats[i].length&&S.chars.find(c=>c.id===i)),h=ids.map(i=>{const c=S.chars.find(x=>x.id===i),l=S.chats[i].at(-1);return`<button class="cli ${cur&&cur.id===i?'on':''}" data-c="${i}"><span class="av" ${c.avatar?`style="background-image:url(${c.avatar})"`:''}>${c.avatar?'':esc(c.name[0])}</span><div><b>${esc(c.name)}</b><small>${esc(String(l.t||'').replace(/\*/g,''))}</small></div></button>`}).join('')||'<div class="empty">Здесь появятся твои чаты.</div>';
 $('#chatList').innerHTML=h;$('#chatSide').innerHTML=h;$$('[data-c]').forEach(b=>b.onclick=()=>openChat(b.dataset.c))}
function openChat(id){const c=S.chars.find(x=>x.id===id);if(!c)return;if(c.rating==='NSFW'&&!S.ageOk){if(!confirm('NSFW-чат только для взрослых. Тебе есть 18 лет?'))return;S.ageOk=true}cur=c;drawer(false);if(!S.chats[id]||!S.chats[id].length)S.chats[id]=[{r:'b',t:c.greeting||`*${c.name} обращает на тебя внимание.* — Привет.`}];
 avStyle($('#chAv'),c.avatar,c.name);$('#chName').textContent=c.name;$('#chBy').textContent=`${c.mode} · ${c.rating} · @${c.owner}`;$('#cIn').placeholder=`Сообщение для ${c.name}…`;renderChat();$('#chat').classList.add('open');save()}
function renderChat(){const c=cur,a=S.chats[c.id],last=a.length-1;
 $('#msgsIn').innerHTML=`<div class="intro"><div class="av" ${c.avatar?`style="background-image:url(${c.avatar})"`:''}>${c.avatar?'':esc(c.name[0])}</div><h2>${esc(c.name)}</h2><div style="opacity:.75">${esc(c.description||'')}</div>${c.scenario?`<div class="sc"><b>Сценарий.</b> ${esc(c.scenario)}</div>`:''}</div>`+a.map((m,i)=>m.r==='b'?`<div class="m"><span class="av" ${c.avatar?`style="background-image:url(${c.avatar})"`:''}>${c.avatar?'':esc(c.name[0])}</span><div class="bb"><div class="nm">${esc(c.name)}</div><div class="tx">${fmt(m.t)}</div>${i===last&&i>0?'<div class="acts"><button id="regen">↻ Ещё вариант</button></div>':''}</div></div>`:`<div class="m u"><div class="bb"><div class="tx">${fmt(m.t)}</div></div></div>`).join('');
 const g=$('#regen');if(g)g.onclick=()=>reply(true);$('#msgs').scrollTop=1e9;chatLists()}
const API=()=>S.api||(S.api={url:'',key:''});
function localReply(){const c=cur,tone=c.play>65?'*оживлённо*':c.play<30?'*серьёзно*':'*внимательно*';return`${tone} ${c.length==='Длинные'?'*На мгновение задумывается, подбирая слова.* ':''}— Я тебя услышал. Расскажи подробнее.\n\n(ИИ не подключён: укажи адрес сервера в Настройках → Подключение ИИ.)`}
async function generate(){const c=cur,a=S.chats[c.id],A=API(),u=A.url;if(!u)return localReply();
 const sys=`Ты играешь персонажа ${c.name}${c.pronouns?' ('+c.pronouns+')':''}${c.age?', '+c.age+' лет':''}. ${c.description||''}\nЛор: ${c.lore||''}\nЛюбит: ${c.likesText||''}. Не любит: ${c.dislikes||''}.\nСценарий: ${c.scenario||''}\nРежим: ${c.mode}. Рейтинг контента: ${c.rating}. Флиртовость ${c.flirt}/100, игривость ${c.play}/100, длина ответов: ${c.length}.\nОтвечай от лица персонажа, действия в *звёздочках*.`;
 const msgs=a.map(m=>({role:m.r==='b'?'assistant':'user',content:m.t}));
 const body=(A.fmt||'openai')==='openai'?{model:A.model||undefined,messages:[{role:'system',content:sys},...msgs],stream:false}:{character:{name:c.name,pronouns:c.pronouns,age:c.age,description:c.description,lore:c.lore,likes:c.likesText,dislikes:c.dislikes,scenario:c.scenario,mode:c.mode,tags:c.tags},style:{rating:c.rating,length:c.length,flirt:c.flirt,playful:c.play},messages:msgs};
 let r;try{r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json',...(A.key?{Authorization:'Bearer '+A.key}:{})},body:JSON.stringify(body)})}
 catch(e){console.error(e);const m=location.protocol==='file:'?' Сайт открыт как файл — сервер должен отдавать CORS-заголовки (Access-Control-Allow-Origin).':'';return`⚠ Не удалось связаться с сервером (${u}). Проверь адрес, что сервер запущен, и CORS.${m}`}
 const raw=await r.text();if(!r.ok){console.error(r.status,raw);return`⚠ Сервер ответил ${r.status}: ${raw.slice(0,300)}`}
 let j;try{j=JSON.parse(raw)}catch{return raw.trim()||'⚠ Пустой ответ сервера'}
 const t=j.text||j.reply||j.response||j.message?.content||(typeof j.message==='string'&&j.message)||j.content||j.choices?.[0]?.message?.content||j.choices?.[0]?.text;
 return t||`⚠ Не нашёл текст в ответе сервера: ${raw.slice(0,300)}`}
async function reply(re){const a=S.chats[cur.id];if(re)a.pop();$('#msgsIn').insertAdjacentHTML('beforeend','<div class="m"><span class="av">…</span><div class="bb"><div class="tx dots"><span></span><span></span><span></span></div></div></div>');$('#msgs').scrollTop=1e9;const id=cur.id,t=await generate();if(cur.id!==id)return;a.push({r:'b',t});save();renderChat()}
function send(){const i=$('#cIn'),t=i.value.trim();if(!t||!cur)return;i.value='';i.style.height='';S.chats[cur.id].push({r:'u',t});save();renderChat();reply()}
$('#cSend').onclick=send;$('#cIn').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}};$('#cIn').oninput=e=>{e.target.style.height='auto';e.target.style.height=e.target.scrollHeight+'px'};
$('#cBack').onclick=()=>{$('#chat').classList.remove('open');renderHome()};$('#chDel').onclick=()=>{if(confirm('Удалить этот чат?')){delete S.chats[cur.id];save();$('#chat').classList.remove('open');chatLists()}};
/* ---------- init ---------- */
$('#logo').onclick=()=>show('home');$('#startBtn').onclick=()=>show('create');$('#gear').onclick=()=>show('settings');$('#meBtn').onclick=()=>S.user?show('profile'):auth();
$('#newChar').onclick=()=>show('create');$('#newPers').onclick=persona;$('#editP').onclick=editProfile;$('#authBtn').onclick=()=>auth();$('#outBtn').onclick=()=>{S.user=null;save();head();renderProfile();toast('Вы вышли')};
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#q').focus()}if(e.key==='Escape'){closeM();drawer(false)}});
setVars();ambient();createUI();head();renderHome();renderProfile();renderSettings();chatLists();
