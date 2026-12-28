/* الدخول بحساب Google لعلبة الألعاب. ده أول سكريبت في كل صفحة: من غير دخول بيغطي اللعبة وبيوقف الكيبورد واللمس.
   الدخول مشترك مع «وادي» (نفس الموقع ونفس المفتاح wadi.auth)، وبعد أول مرة الألعاب بتشتغل من غير نت.
   دي بوابة على الجهاز نفسه: الألعاب ملفات عامة ومفيهاش بيانات محتاجة حماية. */
(()=>{
'use strict';
const SB='https://uakmtakkctlkjvuityug.supabase.co',SK='wadi.auth',GO='games-go';
const D=document,get=()=>{try{const s=JSON.parse(localStorage.getItem(SK));return s&&s.at&&s.rt?s:null;}catch(e){return null;}};
const mail=s=>{try{return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))).email||'';}catch(e){return '';}};
let err='';
// الرجوع من جوجل: البيانات بتيجي بعد # (صفحة /animals/ بتحوّلها لهنا)
{const h=new URLSearchParams(location.hash.slice(1)),at=h.get('access_token'),rt=h.get('refresh_token');
 if(at&&rt&&mail({at})){try{localStorage.setItem(SK,JSON.stringify({at,rt,exp:Date.now()+(+h.get('expires_in')||3600)*1000}));localStorage.removeItem('wadi.acct');}catch(e){err='المتصفح مانع حفظ الدخول. جرّب من نافذة عادية، مش خفية.';}}
 else if(h.get('error'))err=h.get('error')==='access_denied'?'الدخول اتلغى. جرّب تاني.':'الدخول ماتمش: '+(h.get('error_description')||h.get('error'));
 if(at||h.get('error'))history.replaceState(null,'',location.pathname+location.search);}

async function signIn(b){
  if(!navigator.onLine){say('مفيش إنترنت. أول دخول بس هو اللي محتاج نت.');return;}
  b.disabled=true;
  try{sessionStorage.setItem(GO,location.pathname);
    // نسخة «وادي» المثبتة ممكن يكون فيها صفحة قديمة مابتعرفش تحوّل
    for(const n of await caches.keys())if(n.startsWith('wadi-shell-')){const c=await caches.open(n);for(const u of['/animals/','/animals/index.html'])await c.delete(u,{ignoreSearch:true});}}catch(e){}
  // خادم الدخول بيرجّع لصفحة /animals/ بس (قائمة العناوين المسموحة)
  location.href=SB+'/auth/v1/authorize?provider=google&prompt=select_account&redirect_to='+encodeURIComponent(location.origin+'/animals/');
}
function signOut(){const s=get();if(s)fetch(SB+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:'sb_publishable_qHWTZdtAJgTlYMmYuGq2mA_6nE8nX-J',Authorization:'Bearer '+s.at}}).catch(()=>{});
  try{localStorage.removeItem(SK);localStorage.removeItem('wadi.acct');}catch(e){}location.reload();}
const el=(t,a,...k)=>{const e=D.createElement(t);for(const n in a||{})n==='onclick'?e.onclick=a[n]:e.setAttribute(n,a[n]);e.append(...k.filter(Boolean));return e;};
const say=m=>{const p=D.getElementById('acct-err');if(p)p.textContent=m;};
const css='#acct-gate{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:16px;overflow:auto;background:#071821;color:#e2f0f2;font:16px/1.7 Cairo,system-ui,sans-serif;direction:rtl;text-align:center}'+
 '#acct-gate>div{width:min(100%,400px);background:#0b2531;border:1px solid #1d4a5a;border-radius:14px;padding:26px 22px;display:grid;gap:12px;justify-items:center}'+
 '#acct-gate img{width:64px;height:64px}#acct-gate h2{margin:0;font-size:24px;color:#5fe0d0;line-height:1.3}#acct-gate p{margin:0;color:#9cc2cc;font-size:15px}#acct-gate .key{width:100%;font-size:17px}#acct-gate #acct-err{color:#ffb3a3}#acct-gate #acct-err:empty{display:none}'+
 '#acct-bar,#acct-brand{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 14px;width:min(100%,860px);color:#9cc2cc;font-size:14px}#acct-brand p{margin:0}#acct-bar button{font:700 14px Cairo,sans-serif;color:#5fe0d0;background:none;border:1px solid #1d4a5a;border-radius:8px;min-height:40px;padding:4px 14px;cursor:pointer}';
const brand=()=>el('p',{},el('b',{},'مشكاة · MISHKAT APPS'),el('br'),'برمجيات نافعة للهاتف والحاسب');

let gate=null;
if(!get()){
  gate=el('div',{id:'acct-gate',role:'dialog','aria-modal':'true','aria-label':'الدخول بحساب Google'},el('div',{},
    el('img',{src:'icons/mishkat.svg',alt:'شعار مشكاة'}),el('h2',{},'علبة ألعاب VGA'),
    el('p',{},'ادخل بحساب Google مرة واحدة، وبعدها كل الألعاب تفتح على طول، حتى من غير نت.'),
    el('button',{class:'key',id:'acct-in',onclick:e=>signIn(e.currentTarget)},'الدخول بحساب Google'),el('p',{id:'acct-err',role:'alert'},err),
    el('p',{},'افتح الصفحة من Chrome أو Safari، مش من جوه واتساب أو فيسبوك.'),brand()));
  // اللعبة تحت البوابة ماتاخدش أي ضغطة
  for(const t of['keydown','keyup','keypress','pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'])
    addEventListener(t,e=>{if(!gate)return;const inside=e.target instanceof Node&&gate.contains(e.target);if(!inside||t.startsWith('key')){e.stopImmediatePropagation();if(!inside&&e.key!=='Tab'&&e.cancelable&&t!=='touchstart')e.preventDefault();}},{capture:true,passive:false});
  // الدخول من تبويب تاني يفتح هنا كمان
  addEventListener('storage',e=>{if(e.key===SK&&get())location.reload();});
  D.documentElement.append(el('style',{},css),gate);
}
addEventListener('DOMContentLoaded',()=>{
  if(gate){D.getElementById('acct-in').focus();return;}
  const home=D.getElementById('games'),s=get();if(!home||!s)return; // سطر الحساب في صفحة الألعاب بس
  D.head.append(el('style',{},css));
  home.after(el('div',{id:'acct-bar'},'داخل بحساب ',el('bdi',{},mail(s)),el('button',{onclick:()=>{if(confirm('تخرج من الحساب؟ «وادي» هيخرج معاه، لأن الدخول مشترك.'))signOut();}},'خروج')),
    el('div',{id:'acct-brand',style:'text-align:right'},el('img',{src:'icons/mishkat.svg',alt:'شعار مشكاة',style:'width:44px;height:44px'}),brand()));
});
})();
