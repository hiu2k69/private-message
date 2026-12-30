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
${T}{--bg:#0d0820;--border:#ffffff1c;--glass:#ffffff12}
${T} .universe{background:radial-gradient(circle at 10% 0,#6d28d955,transparent 45%),radial-gradient(circle at 95% 20%,#ff4d8d40,transparent 40%),radial-gradient(circle at 50% 110%,#e8501c55,transparent 50%),#0d0820}
${T} .app-shell{background:linear-gradient(170deg,#1b1040f2,#0d0820f5 55%,#2a0d22f2)}
${T} .lights,${T} #pageInbox::after{display:none}
${T} .header{background:#ffffff0a}
${T} .input-box{border-radius:999px;background:#ffffff10}
${T} .btn-glow{border-radius:999px;background:linear-gradient(110deg,#ffd978,#ff9b54);color:#2a0d12}
${T} #btnNotif,${T} #btnNMode,${T} #btnSkin,${T} #btnPin{background:#ffffff14!important;color:#fff!important}
${T} .glass-card{background:#1d1240e6;border:1px solid #ffc85755;box-shadow:0 20px 50px #0006}
${T} .ib{margin:8px 12px;padding:13px;border:1px solid var(--border);border-radius:20px;background:#ffffff0a}
${T} .bubble{border-radius:22px}
${T} .b-me{background:linear-gradient(135deg,var(--primary),#ff9b54);color:#2a0d12;border-bottom-right-radius:6px}
${T} .b-other{background:#ffffff17;border-bottom-left-radius:6px}
${T} .chat-footer{margin:0 10px calc(var(--safe-bottom) + 8px);padding:8px 10px;border:1px solid var(--border);border-radius:999px;background:#1d1240e6}
${T} #emojiPicker,${T} #rxPop,${T} #fab,${T} #toast,${T} .lock{background:#1d1240}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

$('pageAuth').insertAdjacentHTML('afterbegin','<div class="cd"></div>');
$('inboxList').insertAdjacentHTML('beforebegin','<div class="cd"></div>');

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
XMAS.splice(0,XMAS.length,'🎆','🧧','🌸','🌼','🏮','✨','🐐');
THEMES.splice(0,THEMES.length,...(CALM?THEMES:['#ffc857','#ff6b6b','#ff8fc7','#4ee6c8','#a99bff']));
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
  document.querySelector('meta[name=theme-color]').content='#0d0820';
  $('welcomeTxt').textContent='';
  [...'Chào 2027 · VibeChat'].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c===' '?'\u00A0':c;s.style.animationDelay=i*.03+'s';$('welcomeTxt').appendChild(s)});
  setTimeout(()=>$('eye').textContent='🧧',1250);
});
};
// Chờ trang đọc xong để script chính (nơi khai báo $) đã chạy
const run=()=>typeof $==='function'?init():console.error('tet2027.js: không thấy script chính của VibeChat trong trang này');
document.readyState==='loading'?addEventListener('DOMContentLoaded',run):run();
})();
