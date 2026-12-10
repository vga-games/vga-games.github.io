/* HD: smooth vector drawing helpers on top of Retro. Games draw in 320x200 units; HD.K device pixels per unit. */
(function(){
'use strict';
const R=window.Retro,K=5,TAU=Math.PI*2,FN='Cairo,"Segoe UI",Tahoma,Arial,sans-serif';
const H=window.HD={K,TAU,INK:'#14102a'};
H.init=cv=>{const c=R.init(cv);try{document.fonts.load('700 20px Cairo','ابدأ اللعب').catch(()=>{});}catch(e){}return H.ctx=c;};
H.begin=()=>{const c=H.ctx;c.setTransform(K,0,0,K,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';};
/* a picture w x h units, drawn once with the origin in its middle */
H.pic=(w,h,fn)=>{const c=R.canvas(Math.round(w*K),Math.round(h*K)),g=c.getContext('2d');g.scale(K,K);g.translate(w/2,h/2);g.lineJoin=g.lineCap='round';fn(g);return c;};
H.put=(c,x,y,k=1,rot=0,flip=false)=>{const g=H.ctx,w=c.width/K*k,h=c.height/K*k;if(!rot&&!flip){g.drawImage(c,x-w/2,y-h/2,w,h);return;}g.save();g.translate(x,y);if(rot)g.rotate(rot);if(flip)g.scale(-1,1);g.drawImage(c,-w/2,-h/2,w,h);g.restore();};
H.el=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill();};
H.rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();};
H.poly=(g,p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
H.line=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();fn(g);g.stroke();};
H.ball=(g,x,y,r,cs)=>{const l=g.createRadialGradient(x-r*.35,y-r*.45,r*.05,x,y,r*1.1);cs.forEach((c,i)=>l.addColorStop(i/(cs.length-1),c));return l;};
H.vg=(g,y0,y1,cs)=>{const l=g.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>l.addColorStop(i/(cs.length-1),c));return l;};
H.glow=(x,y,r,c,a='cc')=>{const g=H.ctx,l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c+a);l.addColorStop(1,c+'00');g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2);};
H.text=(t,x,y,sz,f,al='center',edge='#14102a')=>{const g=H.ctx;g.font='700 '+sz+'px '+FN;g.direction='rtl';g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=Math.max(1.6,sz/6);g.strokeStyle=edge;g.strokeText(t,x,y);g.fillStyle=f;g.fillText(t,x,y);};
H.title=(t,y,sz)=>H.text(t,160,y,sz,H.vg(H.ctx,y-sz*.45,y+sz*.45,['#fff6b8','#ffc24a','#ff7a2a']));
const pill=(x,y,w,h)=>{const g=H.ctx;g.fillStyle='rgba(8,14,34,.72)';g.strokeStyle='rgba(255,207,90,.7)';g.lineWidth=.5;g.beginPath();g.roundRect(x,y,w,h,h/2);g.fill();g.stroke();};
H.pill=pill;
H.hud=(right,mid,left)=>{pill(252,2,64,13);H.text(right,284,9,8,'#ffd84a');if(mid!==null){pill(128,2,64,13);H.text(String(mid),160,9,9,'#ffffff');}if(left!==null){pill(4,2,76,13);H.text(left,42,9,7.5,'#ffe9a8');}};
/* lines: [text, offset, size, colour] */
H.card=(y,h,lines,w=160)=>{const g=H.ctx;g.fillStyle='rgba(8,14,34,.84)';g.strokeStyle='#ffcf5a';g.lineWidth=.8;g.beginPath();g.roundRect(160-w/2,y,w,h,9);g.fill();g.stroke();lines.forEach(([t,dy,sz,c])=>H.text(t,160,y+dy,sz,c));};
H.over=(score,hi,why='انتهت اللعبة')=>H.card(52,92,[[why,18,18,'#ff7a8a'],['النقط '+score,41,12,'#ffffff'],['أعلى نقط '+hi,58,11,'#ffd84a']].concat(H.blinkOn?[['اضغط عشان تلعب تاني',77,10,'#8affb0']]:[]));
H.parts=arr=>{const g=H.ctx;for(const p of arr){g.globalAlpha=Math.max(0,1-p.t/1400);H.el(g,p.x,p.y,1.1,1.1,p.c);}g.globalAlpha=1;};
H.pops=arr=>{for(const p of arr)H.text(p.txt,Math.max(20,Math.min(300,p.x)),Math.max(24,p.y-8-p.t/40),9,'#ffe27a');};
})();
