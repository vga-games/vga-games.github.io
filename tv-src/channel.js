/* The private line between the TV and the phone, over Supabase Realtime: nothing is stored on a server.
   The room's name and the key travel only inside the QR picture, and what passes is encrypted with that key. */
export const SB=__SB__,KEY=__KEY__;
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const raw=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
export const secret=()=>{const r=()=>b64(crypto.getRandomValues(new Uint8Array(16)));return r()+'.'+r();};
export const valid=s=>/^[\w-]{22}\.[\w-]{22}$/.test(s||'');
// four digits that both screens show, so the owner can see it is the same TV
export const digits=s=>{const b=raw(s.split('.')[0]);return String(((b[0]<<16)|(b[1]<<8)|b[2])%10000).padStart(4,'0');};
const aes=s=>crypto.subtle.importKey('raw',raw(s.split('.')[1]),'AES-GCM',false,['encrypt','decrypt']);
export async function open(sec,on,state){
  const key=await aes(sec),topic='realtime:tv-'+sec.split('.')[0];let ws,n=0,beat,shut=false,again;
  const send=(t,event,payload)=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({topic:t,event,payload,ref:String(++n),join_ref:'1'}));};
  const join=()=>{ws=new WebSocket(SB.replace('https','wss')+'/realtime/v1/websocket?apikey='+encodeURIComponent(KEY)+'&vsn=1.0.0');
    ws.onopen=()=>{send(topic,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});clearInterval(beat);beat=setInterval(()=>send('phoenix','heartbeat',{}),25000);};
    ws.onmessage=async e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}if(m.topic!==topic)return;
      if(m.event==='phx_reply'&&state&&m.ref==='1')state(m.payload&&m.payload.status==='ok',m.payload);
      if(m.event==='broadcast'&&m.payload&&m.payload.event==='m')try{const p=m.payload.payload,d=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw(p.i)},key,raw(p.d));on(JSON.parse(new TextDecoder().decode(d)));}catch(x){}};
    ws.onclose=()=>{clearInterval(beat);n=0;if(!shut){if(state)state(false);again=setTimeout(join,2500);}};};
  join();
  return {async say(o){const i=crypto.getRandomValues(new Uint8Array(12)),d=await crypto.subtle.encrypt({name:'AES-GCM',iv:i},key,new TextEncoder().encode(JSON.stringify(o)));send(topic,'broadcast',{type:'broadcast',event:'m',payload:{i:b64(i),d:b64(d)}});},
    close(){shut=true;clearTimeout(again);clearInterval(beat);if(ws)ws.close();}};}
