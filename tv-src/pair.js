/* Signing in on a TV: Google refuses many TV browsers and typing is slow, so the phone signs in and hands the session over. */
import qrcode from 'qrcode-generator';
import {open,secret,digits} from './channel.js';
let box=null,line=null,timer=0;
const close=()=>{clearTimeout(timer);if(line)line.close();line=null;if(box)box.remove();box=null;};
async function show(){
  close();const en=document.documentElement.lang==='en',sec=secret(),q=qrcode(0,'M'),me=document.createElement('div');q.addData(new URL('/tv/link.html',location.href).href+'#'+sec);q.make();
  box=me;me.className='tvpair';me.dir=en?'ltr':'rtl';
  me.innerHTML=`<div class="box"><div class="qr">${q.createSvgTag({cellSize:4,margin:8,scalable:true})}</div><div class="say"><h2>${en?'Sign in with your phone':'ادخل من موبايلك'}</h2>
    <ol><li>${en?'Point your phone’s camera at the square.':'وجّه كاميرا الموبايل على المربع.'}</li><li>${en?'Open the link and choose your Google account.':'افتح الرابط واختار حساب Google.'}</li><li>${en?'Check the number below, then approve.':'اتأكد إن الرقم ده ظاهر عندك، ووافق.'}</li></ol>
    <div class="num">${digits(sec)}</div><p class="st"></p><button class="btn" id="pairNo">${en?'Cancel':'إلغاء'}</button></div></div>`;
  document.body.append(me);me.querySelector('#pairNo').onclick=close;
  const st=t=>{if(box===me)me.querySelector('.st').textContent=t;};st(en?'Connecting…':'جاري الاتصال…');
  timer=setTimeout(show,10*60000); // a square left on the screen is replaced
  const l=await open(sec,async m=>{if(!m||!m.at||!m.rt)return;await l.say({ok:1});
    localStorage.setItem('wadi.auth',JSON.stringify({at:m.at,rt:m.rt,exp:+m.exp||Date.now()+3e6}));localStorage.removeItem('wadi.acct');
    st(en?'Signed in ✓':'تم الدخول ✓');setTimeout(()=>location.reload(),900);},
    ok=>st(ok?(en?'Waiting for your phone…':'في انتظار الموبايل…'):(en?'No connection, trying again…':'مفيش اتصال، بنحاول تاني…')));
  if(box!==me)l.close();else line=l;}
window.TV.pair=show;window.TV.unpair=close;
