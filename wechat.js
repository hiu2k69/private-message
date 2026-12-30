/* Giao diện kiểu WeChat cho VibeChat. Nạp sau script chính. */
(()=>{
if(skin!=='zalo'){jset('vibe_skin','zalo');location.reload();return}
const R=document.documentElement,H='html.wx[data-skin]';
R.classList.add('wx');
const css=`
& *{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC",sans-serif}
& .page,& #pageChat,& .chat-scroll,& #pageSettings,& #pageAuth{background:#ededed}
& #pageInbox{background:#fff}
& .header{background:#ededed;color:#111;border-bottom:1px solid #dcdcdc;box-shadow:none;padding:calc(var(--safe-top) + 12px) 14px 12px;min-height:56px}
& .header .net{color:#888}
& .header .net.off{color:#fa5151}
& #peerAv,& #myAv,& .header .ic[onclick^=logout],& #themeDots,& p:has(+#themeDots),& #btnSkin{display:none}
& #pageChat .header>div:not(.av){flex:1;text-align:center;margin-right:30px}
& #myName{font-size:0}
& #myName::after{content:"VibeChat";font-size:17px}
& #pageInbox .header>div:nth-child(2){text-align:center;padding-left:56px}
& #q{background:#ededed;text-align:center;border-radius:6px;padding:8px}
& .ib{position:relative;border:0;padding:11px 14px;gap:12px}
& .ib>div:nth-child(2){border-bottom:1px solid #eee;padding-bottom:11px;margin-bottom:-11px}
& .ib .av{width:48px;height:48px;border-radius:7px;background:#e8f3ec;font-size:26px;flex:none}
& .dot{position:absolute;left:56px;top:7px;background:#fa5151;border:2px solid #fff;width:12px;height:12px}
& .chat-scroll{padding:14px 10px;gap:14px}
& .row{position:relative;padding:0 48px}
& .row::before{content:attr(data-av);position:absolute;top:0;left:0;width:40px;height:40px;border-radius:6px;background:#fff;display:grid;place-items:center;font-size:23px}
& .row.me::before{left:auto;right:0}
& .row[data-time]{padding-top:32px}
& .row[data-time]::before{top:32px}
& .row[data-time]::after{content:attr(data-time);position:absolute;top:2px;left:0;right:0;text-align:center;font-size:12px;color:#999}
& .bw{max-width:100%}
& .bubble{position:relative;border-radius:6px;padding:9px 12px;font-size:16px;line-height:1.4;min-height:40px;box-shadow:none;color:#111}
& .b-me{background:#95ec69}
& .b-other{background:#fff;border:0}
& .bubble:not(.big):not(.hasimg)::before{content:"";position:absolute;top:14px;border:6px solid transparent}
& .b-me:not(.big):not(.hasimg)::before{left:100%;border-left-color:#95ec69}
& .b-other:not(.big):not(.hasimg)::before{right:100%;border-right-color:#fff}
& .bubble.big,& .bubble.hasimg{background:none}
& .row .meta{display:none}
& .row:last-child .meta{display:block}
& .chat-footer{background:#f7f7f7;border-top:1px solid #ddd;gap:8px;padding:8px 10px calc(var(--safe-bottom) + 8px)}
& .chat-footer>.ic{display:none}
& .chat-footer>.ic:first-child{display:inline-grid;order:2}
& #msgInput{order:1;background:#fff;border-radius:6px!important;padding:10px 12px;min-width:0}
& #btnSend{order:3;flex:none;width:36px!important;height:36px!important;background:transparent;color:#111;border:2px solid #111;font-size:24px;line-height:1}
& #btnSend.go{width:58px!important;border:0;border-radius:6px!important;background:#07c160;color:#fff;font-size:15px}
& .input-box:focus{border-color:#07c160}
& .glass-card{width:100%;margin:10px 0;border:0;border-radius:0;box-shadow:none}
& #pageAuth .glass-card{margin:auto;width:90%;border-radius:12px}
& .btn-glow:not(#btnSend){border-radius:8px}
#wxTabs{display:flex;background:#f7f7f7;border-top:1px solid #ddd;padding-bottom:var(--safe-bottom)}
#wxTabs button{flex:1;border:0;background:none;padding:7px 0;font-size:11px;color:#111;cursor:pointer}
#wxTabs button b{display:block;font-size:21px;font-weight:400}
#wxTabs button:first-child{color:#07c160}
& #pageChat .header{background:#ededed;min-height:52px}
& #pageChat .header>.ic{font-size:36px!important;line-height:24px;width:30px}
& #pageChat .header b{font-size:17px}
& #pageChat .net{font-size:10px}
& #msgInput{font-size:17px;caret-color:#07c160}
& .chat-footer>.ic:first-child{font-size:0!important;width:36px;height:36px;border:2px solid #111;border-radius:50%}
& .chat-footer>.ic:first-child::after{content:"☺";font-size:27px;line-height:30px;color:#111}
& #emojiPicker{position:static;border:0;border-top:1px solid #ddd;border-radius:0;box-shadow:none;background:#ededed;height:230px;overflow-y:auto;flex:none;animation:none}
#wxPlus{display:none;grid-template-columns:repeat(4,1fr);gap:14px;padding:20px 18px calc(var(--safe-bottom) + 24px);background:#f7f7f7;border-top:1px solid #ddd}
#wxPlus button{border:0;background:none;font-size:12px;color:#777;cursor:pointer}
#wxPlus b{display:grid;place-items:center;width:58px;height:58px;margin:0 auto 6px;border-radius:14px;background:#fff;font-size:27px}
html.wx[data-skin] #rxPop{background:#4c4c4c;border:0;border-radius:8px}
html.wx[data-skin] #rxPop .rp{color:#fff;border-color:#777}
`;
const st=document.createElement('style');
st.textContent=css.replace(/&/g,H);
document.head.appendChild(st);

const tabs=document.createElement('nav');tabs.id='wxTabs';
[['💬','Tin nhắn',()=>$('inboxList').scrollTo(0,0)],['👥','Thêm bạn',newChat],['👤','Tôi',()=>changePage('settings')]].forEach(([i,t,f])=>{
  const b=document.createElement('button');b.innerHTML=`<b>${i}</b>${t}`;b.onclick=f;tabs.appendChild(b)});
$('pageInbox').appendChild(tabs);
const out=document.createElement('button');out.className='btn-glow';out.textContent='Đăng xuất';
out.style.cssText='background:#fff;color:#fa5151;margin-top:12px';out.onclick=logout;
$('pageSettings').querySelector('.glass-card').appendChild(out);

/* Avatar cạnh bong bóng + mốc giờ giữa các tin cách nhau hơn 5 phút.
   Chỉ gắn thuộc tính, không chèn thêm phần tử vào khung chat. */
const box=$('chatBox');
const decorate=()=>{let last=0;
  for(const r of box.children){
    r.dataset.av=r.classList.contains('me')?(me&&me.avatar||'👤'):($('peerAv').textContent||'👤');
    const t=Number(r.dataset.ts)||0;
    if(t&&t-last>3e5)r.dataset.time=fmtTime(t);else delete r.dataset.time;
    if(t)last=t;
  }};
new MutationObserver(decorate).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['data-ts']});

/* Nút + gửi ảnh, đổi thành nút Gửi khi có nội dung */
const btn=$('btnSend'),inp=$('msgInput'),has=()=>!!(inp.value.trim()||staged);
let state;
const upd=()=>{const g=has();if(g===state)return;state=g;btn.classList.toggle('go',g);btn.textContent=g?'Gửi':'+';btn.setAttribute('aria-label',g?'Gửi':'Gửi ảnh')};
const em=$('emojiPicker'),plus=document.createElement('div'),file=$('imgFile');
plus.id='wxPlus';$('pageChat').append(em,plus);
const closePlus=()=>{plus.style.display='none'};
[['🖼️','Ảnh',false],['📷','Chụp ảnh',true]].forEach(([i,t,cam])=>{
  const b=document.createElement('button');b.type='button';b.innerHTML=`<b>${i}</b>${t}`;
  b.onclick=()=>{if(cam)file.setAttribute('capture','environment');else file.removeAttribute('capture');closePlus();file.click()};
  plus.appendChild(b)});
btn.addEventListener('click',()=>{if(has())return closePlus();em.style.display='none';inp.blur();plus.style.display=plus.style.display==='grid'?'none':'grid'},true);
document.querySelector('.chat-footer>.ic').addEventListener('click',closePlus);
inp.addEventListener('focus',()=>{closePlus();em.style.display='none'});
box.addEventListener('pointerdown',()=>{closePlus();em.style.display='none'});
$('pageChat').querySelector('.header>.ic').textContent='‹';
$('pageChat').querySelector('.header>.ic').addEventListener('click',()=>{closePlus();em.style.display='none'});
inp.addEventListener('input',upd);setInterval(upd,250);upd();

addEventListener('load',()=>{
  setTheme('#07c160');
  document.querySelector('meta[name=theme-color]').content='#ededed';
});
})();
