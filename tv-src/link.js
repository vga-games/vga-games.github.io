/* The phone's side of signing in on a TV (see channel.js) */
import {SB,open,valid,digits} from './channel.js';
const $=i=>document.getElementById(i),K='tv-link',say=(t,p,b,f)=>{$('t').textContent=t;$('p').textContent=p||'';const x=$('b');x.hidden=!b;x.textContent=b||'';x.onclick=f||null;};
const num=s=>{$('n').hidden=!s;$('n').textContent=s?digits(s):'';};
const h=location.hash.slice(1),q=new URLSearchParams(h),at=q.get('access_token'),err=q.get('error_description')||new URLSearchParams(location.search).get('error_description');
history.replaceState(null,'',location.pathname);
if(valid(h))localStorage.setItem(K,JSON.stringify({s:h,t:Date.now()}));
let k=null;try{k=JSON.parse(localStorage.getItem(K));}catch(e){}
const sec=k&&valid(k.s)&&Date.now()-k.t<10*60000?k.s:'';
// the sign-in server sends people back to the game's own page only (its list of allowed addresses); /animals/index.html passes them on to here
const google=async()=>{$('b').disabled=true;sessionStorage.setItem('tv-link-go','1');
  try{for(const n of await caches.keys())if(n.startsWith('wadi-shell-')){const c=await caches.open(n);for(const u of['/animals/','/animals/index.html'])await c.delete(u,{ignoreSearch:true});}}catch(e){} // an installed copy may hold an older page
  location.href=SB+'/auth/v1/authorize?provider=google&prompt=select_account&redirect_to='+encodeURIComponent(location.origin+'/animals/');};
if(!sec)say('امسح المربع من على الشاشة','افتح «وادي» على الشاشة، واختار الدخول بحساب Google، وبعدها وجّه كاميرا الموبايل على المربع.');
else if(at){let mail='';
  // this sign-in belongs to the TV alone: the phone's own game must not share it
  try{if((JSON.parse(localStorage.getItem('wadi.auth'))||{}).at===at)localStorage.removeItem('wadi.auth');}catch(e){}
  try{mail=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))).email||'';}catch(e){}
  num(sec);say('الرقم ده ظاهر على شاشتك؟','هتدخل على الشاشة بحساب '+mail+'. وافق بس لو الشاشة قدامك وعليها نفس الرقم.','أيوه، ادخل على الشاشة',async()=>{
    say('جاري الدخول على الشاشة…');let done=false,tries=0,iv;
    const l=await open(sec,m=>{if(m&&m.ok&&!done){done=true;clearInterval(iv);localStorage.removeItem(K);l.close();num('');say('تم الدخول ✓','ارجع للشاشة وابدأ اللعب. تقدر تقفل الصفحة دي.');}},ok=>{if(ok)send();});
    const send=()=>{if(!done)l.say({at,rt:q.get('refresh_token'),exp:Date.now()+(+q.get('expires_in')||3600)*1000});};
    iv=setInterval(()=>{if(++tries>10){clearInterval(iv);l.close();say('الشاشة ماردتش','اتأكد إن المربع لسه ظاهر على الشاشة، وامسحه تاني بالكاميرا.');}else send();},2000);});}
else{num(sec);say('الدخول على الشاشة',err?'الدخول ماتمش: '+err:'ادخل بحساب Google من هنا، والشاشة هتفتح لوحدها.','الدخول بحساب Google',google);}
