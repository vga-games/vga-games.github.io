/* Retro: shared engine for the VGA-era games (320x200 screen, sprites, PC-speaker sfx, AdLib-style FM music, buttons) */
(function(){
'use strict';
const R=window.Retro={};
const W=R.W=320,H=R.H=200;R.TOP=16;
const FONT=R.FONT='"Press Start 2P",monospace';
const BAY=R.BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const RGB=R.RGB=(r,g,b)=>((255<<24)|(b<<16)|(g<<8)|r)>>>0;
const HX=R.HX=h=>{const n=parseInt(h.slice(1),16);return RGB(n>>16,(n>>8)&255,n&255)};
R.seed=1;R.rnd=()=>(R.seed=R.seed*16807%2147483647)/2147483647;

/* ---------- pixel helpers ---------- */
R.canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
R.sprite=(w,h,fn)=>{const c=R.canvas(w,h),g=c.getContext('2d'),id=g.createImageData(w,h),d=new Uint32Array(id.data.buffer);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=fn(x,y);if(v)d[y*w+x]=HX(v);}g.putImageData(id,0,0);return c;};
R.sphere=(n,sh)=>R.sprite(n,n,(x,y)=>{const c=(n-1)/2,dx=(x-c)/(c+.4),dy=(y-c)/(c+.4),r=dx*dx+dy*dy;if(r>1)return 0;if(r>.72)return sh[0];
  const nz=Math.sqrt(1-r),l=(-.45*dx-.55*dy+.7*nz)*3.8+BAY[(y&3)*4+(x&3)]/16-.4;return sh[Math.max(1,Math.min(4,Math.floor(l)))];});
R.init=cv=>{R.cv=cv;R.ctx=cv.getContext('2d');R.ctx.imageSmoothingEnabled=false;try{document.fonts&&document.fonts.load('8px "Press Start 2P"').catch(()=>{})}catch(e){}return R.ctx;};
R.txt=(s,x,y,c,al='left',sz=8)=>{const g=R.ctx;g.font=sz+'px '+FONT;g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=c;g.fillText(s,x,y);};
R.panel=(x,y,w,h)=>{const g=R.ctx;g.fillStyle='#0e2636';g.fillRect(x,y,w,h);g.fillStyle='#6ac0d8';g.fillRect(x,y,w,1);g.fillRect(x,y,1,h);
  g.fillStyle='#030c14';g.fillRect(x,y+h-1,w,1);g.fillRect(x+w-1,y,1,h);g.strokeStyle='#20506a';g.lineWidth=1;g.strokeRect(x+3.5,y+3.5,w-7,h-7);};
R.hudBar=(y=0)=>{const g=R.ctx;g.fillStyle='#2e4a5e';g.fillRect(0,y,W,16);g.fillStyle='#7fb0c8';g.fillRect(0,y,W,1);g.fillStyle='#08161e';g.fillRect(0,y+15,W,1);};
const HEART=['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'];
R.heart=R.sprite(7,6,(x,y)=>HEART[y][x]==='X'?(y<2&&x<3?'#ffb0b0':'#ff3a5a'):0);
R.hearts=(n,x,y)=>{for(let i=0;i<Math.min(n,5);i++)R.ctx.drawImage(R.heart,x+i*9,y);};
R.pad6=n=>String(n).padStart(6,'0');
R.blink=t=>((t/450)|0)%2===0;
R.getHi=k=>{try{return +localStorage.getItem(k)||0}catch(e){return 0}};
R.setHi=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
R.burst=(arr,x,y,n,cols,sp=2.2)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,s=Math.random()*sp+.3;arr.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,t:0,c:cols[i%cols.length]});}};
R.stepParts=(arr,dt)=>{const k=dt/16;for(const p of arr){p.x+=p.vx*k;p.vy+=.05*k;p.y+=p.vy*k;p.t+=dt;}return arr.filter(p=>p.t<1400);};
R.drawParts=arr=>{const g=R.ctx;for(const p of arr){g.fillStyle=p.c;g.fillRect(p.x|0,p.y|0,1,1);}};
R.canvasXY=e=>{const r=R.cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];};

/* ---------- sound effects ---------- */
let AC=null;R.muted=false;R.musicOn=true;
try{R.musicOn=localStorage.getItem('retro-music')!=='0'}catch(e){}
R.ensureAC=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});};
R.tone=(f,d,type='square',v=.05,when=0,slide=0)=>{if(R.muted||!AC)return;try{const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.03);}catch(e){}};
R.arp=(ns,gap=.06,v=.045)=>ns.forEach((n,i)=>R.tone(n,.1,'square',v,i*gap));
R.sfxDie=()=>{R.tone(440,.7,'sawtooth',.06,0,55);R.tone(220,.7,'square',.035,0,40);};
R.sfxClear=()=>R.arp([523,659,784,1047,784,1047,1319],.09);

/* ---------- AdLib-style music: 2-operator FM voices like the OPL2 chip ---------- */
let MG=null,NB=null;
const mus=()=>{if(!MG){MG=AC.createGain();MG.gain.value=.8;MG.connect(AC.destination);}return MG;};
const VOICE=R.VOICE={
  bass:{r:1,i0:3,i1:.8,id:.15,v:.15,a:.005,s:.4,d:.08,rel:.04},
  lead:{r:1,i0:2.2,i1:1,id:.3,v:.08,a:.02,s:.7,d:.2,rel:.06,vib:1},
  arp:{r:3,i0:1.6,i1:.2,id:.12,v:.028,a:.003,s:.2,d:.05,rel:.03},
  pad:{r:2,i0:.9,i1:.5,id:1,v:.03,a:.25,s:.8,d:.5,rel:.3}};
function fm(t,m,dur,o){
  const f=440*2**((m-69)/12),c=AC.createOscillator(),md=AC.createOscillator(),mg=AC.createGain(),g=AC.createGain(),end=t+dur,stop=end+o.rel*6;
  c.frequency.value=f;md.frequency.value=f*o.r;
  mg.gain.setValueAtTime(f*o.i0,t);mg.gain.exponentialRampToValueAtTime(f*o.i1+.01,t+o.id);
  md.connect(mg);mg.connect(c.frequency);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.v,t+o.a);g.gain.setTargetAtTime(o.v*o.s,t+o.a,o.d);g.gain.setTargetAtTime(.0001,end,o.rel);
  c.connect(g);g.connect(mus());c.start(t);md.start(t);c.stop(stop);md.stop(stop);
  if(o.vib&&dur>.2){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.012,t+.25);l.connect(lg);lg.connect(c.frequency);l.start(t);l.stop(stop);}
}
function drum(t,k){
  if(k==='kick'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);
    g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g);g.connect(mus());o.start(t);o.stop(t+.2);return;}
  if(!NB){NB=AC.createBuffer(1,AC.sampleRate*.3|0,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),sn=k==='snare',len=sn?.12:.03;
  s.buffer=NB;f.type=sn?'bandpass':'highpass';f.frequency.value=sn?1800:7000;
  g.gain.setValueAtTime(sn?.08:.022,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);
  s.connect(f);f.connect(g);g.connect(mus());s.start(t);s.stop(t+len+.02);
}
/* note names: C D E F G A B, then # sharp, b flat, or d half-flat (the Arabic quarter tone, e.g. Ed5 in maqam Rast), then octave */
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11},ACC={'':0,'#':1,b:-1,d:-.5};
const midi=R.midi=s=>{const m=s.match(/^([A-G])([b#d]?)(\d)$/);if(!m)throw Error('bad note '+s);return 12*(+m[3]+1)+NOTE[m[1]]+ACC[m[2]];};
/* o: {bpm:()=>n, roots:[...], chords:[[...]], bass:[16 offsets|null], lead:[one 16-token string per bar], arp:stepGap, pad:bool, drums:bool} */
R.buildSong=o=>{
  const len=o.roots.length*16,steps=Array.from({length:len},()=>[]);let last=null;
  o.lead.join(' ').trim().split(/\s+/).forEach((t,i)=>{if(t==='-'){if(last)last[2]++;}else if(t==='.')last=null;else{last=['lead',midi(t),1];steps[i].push(last);}});
  o.roots.forEach((r,b)=>{const Rt=midi(r),ch=o.chords[b].map(midi),B=b*16;
    o.bass.forEach((p,i)=>{if(p!==null)steps[B+i].push(['bass',Rt+p,1.6]);});
    if(o.arp)for(let i=0;i<16;i+=o.arp)steps[B+i].push(['arp',ch[(i/o.arp)%ch.length]+12,1]);
    if(o.pad)ch.forEach(m=>steps[B].push(['pad',m,15]));
    if(o.drums){steps[B].push(['kick']);steps[B+8].push(['kick']);if(b%2)steps[B+10].push(['kick']);steps[B+4].push(['snare']);steps[B+12].push(['snare']);for(let i=2;i<16;i+=4)steps[B+i].push(['hat']);}
  });
  return {len,steps,bpm:o.bpm};
};
const Music={song:null,lastSong:null,step:0,next:0};
R.setSong=s=>{if(s===Music.song)return;if(s&&s!==Music.lastSong)Music.step=0;Music.song=s;if(s)Music.lastSong=s;if(AC)Music.next=AC.currentTime+.06;};
function schedMusic(){
  if(!AC||!Music.song||R.muted||!R.musicOn){if(AC)Music.next=AC.currentTime+.06;return;}
  const S=Music.song,spb=60/S.bpm()/4;
  if(Music.next<AC.currentTime)Music.next=AC.currentTime+.03;
  while(Music.next<AC.currentTime+.15){const t=Music.next;
    for(const e of S.steps[Music.step]){if(e[0]==='kick'||e[0]==='snare'||e[0]==='hat')drum(t,e[0]);else fm(t,e[1],e[2]*spb*.95,VOICE[e[0]]);}
    Music.next+=spb;Music.step=(Music.step+1)%S.len;}
}
setInterval(schedMusic,25);

/* ---------- buttons and loop ---------- */
const ui={};
R.sync=()=>{
  if(ui.mute)ui.mute.textContent=R.muted?'الصوت: مقفول':'الصوت: شغّال';
  if(ui.music)ui.music.textContent=R.musicOn?'الموسيقى: شغّالة':'الموسيقى: مقفولة';
  if(ui.start&&ui.state){const s=ui.state();ui.start.textContent=s==='paused'?'كمّل':(s==='title'||s==='over')?'ابدأ اللعب':'إيقاف مؤقت';}
};
R.toggleMute=()=>{R.ensureAC();R.muted=!R.muted;R.sync();};
R.toggleMusic=()=>{R.ensureAC();R.musicOn=!R.musicOn;try{localStorage.setItem('retro-music',R.musicOn?'1':'0')}catch(e){}R.sync();};
R.bind=o=>{Object.assign(ui,o);if(ui.mute)ui.mute.addEventListener('click',R.toggleMute);if(ui.music)ui.music.addEventListener('click',R.toggleMusic);
  if(ui.start&&ui.primary)ui.start.addEventListener('click',()=>{R.ensureAC();ui.primary();});R.sync();};
R.loop=(update,render)=>{let last=performance.now(),ls=null;const f=now=>{const dt=Math.max(0,Math.min(50,now-last));last=now;update(dt);render();
  if(ui.state){const s=ui.state();if(s!==ls){ls=s;R.sync();}}requestAnimationFrame(f);};requestAnimationFrame(f);};
})();
