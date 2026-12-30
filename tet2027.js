/* VibeChat: chủ đề đón năm mới 2027. Nạp sau script chính, ngay trước </body> */
(()=>{
const init=()=>{
// Lần đầu: tự chuyển sang giao diện lễ hội (vẫn đổi lại "Kín đáo" được trong Cài đặt)
try{if(!localStorage.getItem('vibe_tet27')){localStorage.setItem('vibe_tet27','1');if(CALM){localStorage.setItem('vibe_skin','"xmas"');location.reload();return}}}catch{}

const T='html[data-skin=xmas]';
const css=`
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap');
*{font-family:'Be Vietnam Pro',system-ui,sans-serif}
.cd{display:grid;gap:10px;padding:12px 14px 4px}
.cdc{border-radius:20px;padding:12px 14px;background:linear-gradient(120deg,#3b1d6e,#8a1f52);color:#fff;border:1px solid #ffffff24}
.cdc.tet{background:linear-gradient(120deg,#a5122a,#d9481c)}
.cdc p{display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:600;margin-bottom:8px}
.cdc small{font-weight:400;opacity:.85}
.cdn{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}
.cdn span{background:#0003;border-radius:12px;padding:5px 0;font-size:10px}
.cdn b{display:block;font-size:22px;color:#ffe29a;font-variant-numeric:tabular-nums}
.cdc h3{font-size:18px;color:#ffe29a;text-align:center}
#pageAuth{overflow-y:auto}
#pageAuth .cd{width:90%;margin:auto auto 0;padding:calc(var(--safe-top) + 30px) 0 10px}
html[data-skin=zalo] .cdc{background:#f4f6fa;color:#081c36;border-color:#e4e8ec}
html[data-skin=zalo] .cdn span{background:#fff}
html[data-skin=zalo] .cdn b,html[data-skin=zalo] .cdc h3{color:var(--primary)}
.logo .h,.logo .w,.logo .s{display:none}
${T}{--bg:#ffffff;--border:#ececef;--glass:#fff;color-scheme:light}
${T} body{background:#f4f4f5;color:#18181b}
${T} .lights,${T} .bell,${T} .universe,${T} #snow,${T} .shoot,${T} #pageInbox::after{display:none}
${T} .app-shell,${T} .page,${T} .chat-scroll{background:#fff}
${T} .app-shell{box-shadow:0 12px 40px #00000014}
${T} .header{background:#fff;color:#18181b;border-bottom:1px solid var(--border);box-shadow:none}
${T} .av,${T} .ib .av{background:#f4f4f5;border:0;box-shadow:none}
${T} #xmasSub{color:#71717a!important}
${T} .header .net{color:#15803d}${T} .header .net.gray{color:#71717a}${T} .header .net.off{color:#dc2626}
${T} .cd{grid-template-columns:1fr 1fr;gap:8px}
${T} .cdc,${T} .cdc.tet{background:#fafafa;color:#18181b;border:1px solid var(--border);border-radius:16px;padding:10px}
${T} .cdc p{display:block;font-size:12px}${T} .cdc small{display:block;color:#71717a}
${T} .cdn{gap:2px}${T} .cdn span{background:none;padding:0;color:#71717a}
${T} .cdn b,${T} .cdc h3{color:var(--primary);font-size:20px}
${T} .ib{padding:14px 18px;border-bottom:1px solid #f4f4f5}
${T} .ib:hover{background:#fafafa}
${T} .lm{color:#71717a}${T} .lm.un{color:#18181b;font-weight:600}
${T} .input-box{background:#f4f4f5;color:#18181b;border:1px solid transparent;border-radius:12px}
${T} .input-box:focus{background:#fff;border-color:var(--primary);box-shadow:none}
${T} .btn-glow{background:var(--primary);color:#fff;border-radius:12px;box-shadow:none}
${T} #btnNotif,${T} #btnNMode,${T} #btnSkin,${T} #btnPin{background:#f4f4f5!important;color:#18181b!important}
${T} .glass-card{background:#fff;color:#18181b;border:1px solid var(--border);border-radius:20px}
${T} .bubble{border-radius:18px;color:#18181b;box-shadow:none}
${T} .b-me{background:var(--primary);color:#fff;border-bottom-right-radius:6px}
${T} .b-other{background:#f4f4f5;border:0;border-bottom-left-radius:6px}
${T} .bubble.big{background:none}
${T} .meta,${T} .empty,${T} .replybar div div{color:#71717a}
${T} .quote{background:#0000000d}${T} .b-me .quote{background:#ffffff26;border-left-color:#fff}
${T} .chat-footer,${T} .stage,${T} .replybar{background:#fff;border-top:1px solid var(--border)}
${T} .tr-out{color:#3f3f46;background:#f4f4f5}
${T} .firebar{background:#fff7ed;color:#9a3412}
${T} #emojiPicker,${T} #rxPop,${T} #fab,${T} #toast,${T} .rc{background:#fff;color:#18181b;border-color:var(--border);box-shadow:0 6px 24px #0000001a}
${T} #toast div div{color:#71717a!important}
${T} .rc.mine{background:#f4f4f5;border-color:var(--primary)}
${T} #loader{background:#fffffff2}
${T} .lock{background:#18181b}
${T} #splash .welcome-text{color:#18181b}
${T} #splash .logo .b{fill:var(--primary)}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

$('pageAuth').insertAdjacentHTML('afterbegin','<div class="cd"></div>');
$('inboxList').insertAdjacentHTML('beforebegin','<div class="cd"></div>');

/* Bố cục kiểu WeChat */
const W='.app-shell:not(:has(#pageAuth.active))';
document.head.insertAdjacentHTML('beforeend',`<style>
#rail{display:none}
html[data-skin=xmas] .av{border-radius:8px}
html[data-skin=xmas] #chatBox{background:#ededed}
html[data-skin=xmas] .bubble{border-radius:8px}
html[data-skin=xmas] .b-me{background:#95ec69;color:#111}
html[data-skin=xmas] .b-other{background:#fff}
html[data-skin=xmas] .b-me .quote{background:#0000000f;border-left-color:#0006}
@media(min-width:768px){
.app-shell{max-width:1100px;border-radius:12px}
${W} #rail{display:flex;position:absolute;left:0;top:0;bottom:0;width:64px;z-index:20;background:#2e2e2e;flex-direction:column;align-items:center;gap:14px;padding:20px 0}
#rail button{width:44px;height:44px;border:0;border-radius:10px;background:none;font-size:22px;cursor:pointer;color:#fff}
#rail button:hover,#rail button.on{background:#ffffff24}
#rail button:last-child{margin-top:auto}
${W} #pageInbox{display:flex;left:64px;right:auto;width:320px;border-right:1px solid #8883;animation:none}
${W} #pageChat,${W} #pageSettings{left:384px}
${W} #myAv,${W} #pageInbox [onclick^=newChat],${W} #pageInbox [onclick^=logout],${W} #pageChat .header [onclick*=inbox]{display:none}
${W} #pageInbox .cd{grid-template-columns:1fr}
.app-shell:has(#pageInbox.active)::after{content:"💬 Chọn một cuộc trò chuyện để bắt đầu";position:absolute;left:384px;right:0;top:0;bottom:0;display:grid;place-items:center;color:#888;background:#8881}
#inboxList .ib{margin:0;border-radius:0}
#inboxList .ib.sel{background:#8882}
}</style>`);
const shell=document.querySelector('.app-shell');
shell.insertAdjacentHTML('afterbegin','<nav id="rail"><button title="Hồ sơ"></button><button title="Tin nhắn">💬</button><button title="Chat mới">➕</button><button title="Cài đặt">⚙️</button><button title="Đăng xuất">⏻</button></nav>');
const rb=[...$('rail').children];
const mark=()=>{
  const chat=$('pageChat').classList.contains('active'),set=$('pageSettings').classList.contains('active');
  rb[0].textContent=me?me.avatar:'👤';rb[1].classList.toggle('on',!set);rb[3].classList.toggle('on',set);
  document.querySelectorAll('#inboxList .ib').forEach(e=>e.classList.toggle('sel',chat&&!!peer&&e.dataset.name===peer.name));
};
rb[0].onclick=rb[3].onclick=()=>changePage('settings');
rb[1].onclick=()=>changePage('inbox');rb[2].onclick=()=>newChat();rb[4].onclick=()=>{if(confirm('Đăng xuất?'))logout()};
const cp=changePage;window.changePage=id=>{cp(id);mark()};
new MutationObserver(mark).observe($('inboxList'),{childList:true});

/* Đếm ngược: Tết Dương 2027 và Tết Đinh Mùi (06/02/2027, giờ Việt Nam) */
const EV=[
  {id:'ny',at:new Date(2027,0,1).getTime(),name:'🎆 Tết Dương lịch 2027',date:'Thứ Sáu, 01/01',hi:'Chúc mừng năm mới 2027!'},
  {id:'tet',at:Date.parse('2027-02-06T00:00:00+07:00'),name:'🧧 Tết Đinh Mùi',date:'Thứ Bảy, 06/02',hi:'Chúc mừng năm mới Đinh Mùi!'}
];
let prev=Date.now();
window.countdown=()=>{
  const now=Date.now();
  const html=EV.map(e=>{
    const d=e.at-now;if(d<=-3*864e5)return'';
    const head=`<div class="cdc ${e.id}"><p>${e.name}<small>${e.date}</small></p>`;
    if(d<=0)return head+`<h3>${e.hi}</h3></div>`;
    const t=Math.ceil(d/1000),v=[t/86400|0,(t/3600|0)%24,(t/60|0)%60,t%60];
    return head+`<div class="cdn">${['ngày','giờ','phút','giây'].map((u,i)=>`<span><b>${String(v[i]).padStart(2,'0')}</b>${u}</span>`).join('')}</div></div>`;
  }).join('');
  document.querySelectorAll('.cd').forEach(el=>el.innerHTML=html);
  const n=Math.ceil((EV[1].at-now)/864e5);
  $('xmasSub').textContent=n>0?`Còn ${n} ngày đến Tết Âm lịch`:'Chúc mừng năm mới!';
  for(const e of EV)if(prev<e.at&&now>=e.at&&!CALM&&!document.hidden){fireworks(10);xmasBurst();showInfo(e.hi,'🎆','')}
  prev=now;
};
countdown();setInterval(countdown,1000);

/* Trang trí Tết thay Giáng sinh */
try{const k='vibe_theme_xmas',c=JSON.parse(localStorage.getItem(k));if(c&&!['#07c160','#e11d48','#2563eb','#18181b','#7c3aed'].includes(c))localStorage.removeItem(k)}catch{}
try{if(!localStorage.getItem('vibe_wx')){localStorage.setItem('vibe_wx','1');localStorage.removeItem('vibe_theme_xmas')}}catch{}
XMAS.splice(0,XMAS.length,'🎆','🧧','🌸','🌼','🏮','✨','🐐');
THEMES.splice(0,THEMES.length,...(CALM?THEMES:['#07c160','#e11d48','#2563eb','#18181b','#7c3aed']));
AVS.unshift('🐐','🧧','🏮','🌸');
const fc=FL.getContext('2d');fc.clearRect(0,0,32,32);fc.fillText('🌸',16,17);
window.sleigh=()=>{
  if(sleighEl||document.hidden||!snow.isOn())return;
  const e=sleighEl=document.createElement('div');e.id='sleigh';
  e.style.cssText=`--y:${10+Math.random()*22}%;--t:${innerWidth<600?7:10}s`;
  e.innerHTML='<span>🐐</span><span>🧧</span><span>🏮</span><span>🎆</span><i>✨ ✦ ✨</i>';
  e.onanimationend=ev=>{if(ev.target===e){e.remove();sleighEl=null}};
  document.body.appendChild(e);
};
window.updSkin=()=>{$('btnSkin').textContent=CALM?'🎨 Giao diện: Kín đáo. Bấm để đổi sang Năm mới':'🎨 Giao diện: Năm mới 2027. Bấm để đổi sang Kín đáo'};
document.querySelectorAll('.bell').forEach(b=>b.textContent='🏮');
document.querySelector('.xm').textContent='Đón năm mới 2027, Tết Đinh Mùi';
$('snowBtn').textContent='🌸';$('loader').textContent='🏮 Đang kết nối...';$('eye').textContent='🎆';
addEventListener('load',()=>{
  if(CALM)return;
  document.querySelector('meta[name=theme-color]').content='#ffffff';
  $('welcomeTxt').textContent='';
  [...'Chào 2027 · VibeChat'].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c===' '?'\u00A0':c;s.style.animationDelay=i*.03+'s';$('welcomeTxt').appendChild(s)});
  setTimeout(()=>$('eye').textContent='🧧',1250);
});
};
// Chờ trang đọc xong để script chính (nơi khai báo $) đã chạy
const run=()=>typeof $==='function'?init():console.error('tet2027.js: không thấy script chính của VibeChat trong trang này');
document.readyState==='loading'?addEventListener('DOMContentLoaded',run):run();
})();
