// offline cache for the VGA game pack. Bump VERSION whenever any file changes.
const VERSION='vga-pack-v10';
const FILES=["./","index.html","sandline.html","wallbreaker.html","scarab.html","snake.html","invaders.html","frog.html","mines.html","scenes/giza.jpg","scenes/cairo.jpg","scenes/sinai.jpg","scenes/street.webp","scenes/sky-night.jpg","scenes/sky-dusk.jpg","scenes/sky-aurora.jpg","shared/account.js","icons/mishkat.svg","shared/retro.css","shared/arrows.css","shared/retro.js","shared/hd.css","shared/hd.js","scenes/fiat.webp","icons/sandline-192.png","icons/sandline-512.png","icons/wallbreaker-192.png","icons/wallbreaker-512.png","icons/scarab-192.png","icons/scarab-512.png","icons/snake-192.png","icons/snake-512.png","icons/invaders-192.png","icons/invaders-512.png","icons/frog-192.png","icons/frog-512.png","icons/mines-192.png","icons/mines-512.png","sandline.webmanifest","wallbreaker.webmanifest","scarab.webmanifest","snake.webmanifest","invaders.webmanifest","frog.webmanifest","mines.webmanifest","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='vga-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    // network first so updates show up right away, cache when offline
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));}return res;})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
  }else if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('vga-fonts').then(c=>c.match(r).then(m=>{const net=fetch(r).then(res=>{c.put(r,res.clone());return res;}).catch(()=>m);return m||net;})));
  }
});
