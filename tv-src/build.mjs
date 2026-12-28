/* Builds /tv/ — the edition of the games for smart TVs (Chromium 63 and later: LG webOS 5, Samsung 2019, Android TV and others) — from the normal games.
   Usage: node tv-src/build.mjs [path to the animals repo, default ../animals]
   The games stay the single source: after changing a game, run this again and commit /tv/. */
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import esbuild from 'esbuild';import postcss from 'postcss';import vp from 'postcss-value-parser';
const SRC=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.dirname(SRC),OUT=path.join(ROOT,'tv'),ANIMALS=path.resolve(process.argv[2]||path.join(ROOT,'..','animals'));
const rd=f=>fs.readFileSync(f,'utf8'),wr=(f,s)=>{f=path.join(OUT,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s);};
const TARGET='chrome63',ver=Date.now().toString(36);
const js=s=>esbuild.transformSync(s,{target:TARGET,charset:'utf8',minifySyntax:false,legalComments:'inline'}).code;

/* a replacement that must match: if a game changes and a patch no longer fits, the build stops instead of shipping a broken page */
const sub=(s,from,to,name)=>{const n=s.split(from).length-1;if(!n)throw new Error(`patch does not match in ${name}: ${String(from).slice(0,80)}`);return s.split(from).join(to);};

/* ---------- CSS for old engines: sizes are worked out for a 1280x720 screen and written in vw, so every TV shows the same picture ---------- */
const VW=1280,VH=720,vw=px=>+(px/VW*100).toFixed(4)+'vw';
function px(node){ // a length or a sum in px, or null when it depends on something else
  if(node.type==='word'){const u=vp.unit(node.value);if(!u)return null;const n=+u.number;
    return u.unit==='px'?n:/^(vw|svw|dvw)$/.test(u.unit)?n*VW/100:/^(vh|svh|dvh)$/.test(u.unit)?n*VH/100:u.unit===''?n:null;}
  if(node.type!=='function')return null;const f=node.value;
  if(f==='env')return 0;
  if(f==='min'||f==='max'||f==='clamp'){const a=args(node).map(expr);if(a.some(x=>x===null))return null;return f==='min'?Math.min(...a):f==='max'?Math.max(...a):Math.max(a[0],Math.min(a[1],a[2]));}
  if(f==='calc'||f==='')return expr(node.nodes);return null;}
function args(fn){const o=[[]];for(const n of fn.nodes)n.type==='div'&&n.value===','?o.push([]):o[o.length-1].push(n);return o;}
function expr(nodes){const t=nodes.filter(n=>n.type!=='space'&&n.type!=='comment');if(!t.length)return null;let i=0;
  const op=n=>n&&(n.type==='div'?n.value.trim():n.type==='word'&&/^[+\-*/]$/.test(n.value)?n.value:null);
  const term=()=>{let v=px(t[i++]);while(['*','/'].includes(op(t[i]))){const o=op(t[i++]),b=px(t[i++]);if(v===null||b===null)return null;v=o==='*'?v*b:v/b;}return v;};
  let v=term();while(i<t.length){const o=op(t[i++]);if(!o||i>=t.length)return null;const b=term();if(v===null||b===null)return null;v=o==='+'?v+b:v-b;}return v;}
const isLen=n=>n.type==='word'&&/^-?[\d.]+(px|vw|vh|svh|dvh|svw)$/.test(n.value);
function value(v,decl){const p=vp(v);p.walk(n=>{
    if(n.type==='function'&&/^url$/i.test(n.value))return false;
    if(n.type==='function'&&/^(min|max|clamp|calc|env)$/.test(n.value)){let r=px(n);
      if(r===null&&/^(min|max|clamp)$/.test(n.value)){ // min(100%,X): the percent limit becomes max-width in the caller
        const a=args(n).map(expr).filter(x=>x!==null);if(a.length){r=n.value==='max'?Math.max(...a):Math.min(...a);decl.limit=args(n).map(a=>vp.stringify(a).trim()).find(s=>/%$/.test(s));}}
      if(r!==null){n.type='word';n.value=vw(r);n.nodes=undefined;return false;}return;}
    if(isLen(n)){const r=px(n);n.value=Math.abs(r)<=1&&/px$/.test(n.value)?n.value:vw(r);}});return p.toString();}
// "red 0 30%" in a gradient (Chromium 71) -> "red 0,red 30%"
const stops=v=>{if(!/gradient\(/.test(v))return v;const p=vp(v);p.walk(n=>{if(n.type!=='function'||!/^(repeating-)?(linear|radial)-gradient$/.test(n.value))return;
  n.nodes=args(n).flatMap((a,i)=>{const w=a.filter(x=>x.type!=='space'),pos=w.filter((x,j)=>j&&x.type==='word'&&/^-?[\d.]+(%|px|vw)?$/.test(x.value)),sep=i?[{type:'div',value:',',before:'',after:''}]:[];
    if(w.length===3&&pos.length===2){const sp={type:'space',value:' '};return [...sep,w[0],sp,w[1],{type:'div',value:',',before:'',after:''},w[0],sp,w[2]];}return [...sep,...a];});});return p.toString();};
const old=()=>({postcssPlugin:'old-engines',Once(root){
  const ratios=[],after=[],MIX={};
  root.walkDecls(/^--/,d=>{if(d.parent.selector===':root'&&/^#[0-9a-f]{6}$/i.test(d.value))MIX[d.prop]=[1,3,5].map(i=>parseInt(d.value.slice(i,i+2),16)).join(',');});
  root.walkAtRules('media',a=>{ // the TV is a wide screen: phone rules can go
    if(/max-width|pointer:coarse|orientation:\s*portrait/.test(a.params))a.remove();});
  root.walkRules(r=>{if(r.parent.type==='atrule'&&/keyframes/.test(r.parent.name))return;
    // one unknown selector would void its whole rule, so every selector stands alone
    if(/:focus-visible/.test(r.selector)){r.selectors=r.selectors.filter(s=>!s.includes(':focus-visible'));if(!r.selector||!r.selectors.length||!r.selector.trim()){r.remove();return;}}
    if(/:is\(|:where\(/.test(r.selector)){const ex=s=>{const m=/:(?:is|where)\(([^()]*)\)/.exec(s);return m?m[1].split(',').flatMap(x=>ex(s.replace(m[0],x.trim()))):[s];};r.selector=[...splitSel(r.selector)].flatMap(ex).join(',');}
  });
  root.walkDecls(d=>{
    const kf=d.parent.parent?.type==='atrule'&&/keyframes/.test(d.parent.parent.name);
    if(d.value.includes('color-mix')){const m=/var\((--\w+)\)/.exec(d.value);if(!MIX[m?.[1]])throw new Error('color-mix: '+d);d.value=`rgba(${MIX[m[1]]},var(--glass))`;return;}
    if(d.prop==='aspect-ratio'){if(!kf&&d.value.trim()!=='auto')ratios.push([d.parent.selector,d.value.split('/').reduce((a,b)=>a/b)]);else if(!kf)ratios.push([d.parent.selector,0]);return;}
    d.value=stops(value(d.value,d));
    if(d.limit){if(d.prop==='width')d.cloneAfter({prop:'max-width',value:d.limit});delete d.limit;}
    if(d.prop==='gap'||d.prop==='column-gap'||d.prop==='row-gap')d.cloneBefore({prop:'grid-'+d.prop}); // the name before Chromium 66
    if(d.prop==='overflow-x'&&d.value==='clip')d.value='hidden';
    // logical sides -> left/right, for both directions
    const T={'inset':v=>{const [a,b=a,c=a,e=b]=vp(v).nodes.filter(n=>n.type!=='space').map(n=>vp.stringify(n));return {top:a,right:b,bottom:c,left:e};},
      'inset-inline':v=>({left:v,right:v}),'inset-block':v=>({top:v,bottom:v}),'padding-inline':v=>({'padding-left':v,'padding-right':v}),'margin-inline':v=>({'margin-left':v,'margin-right':v}),
      'padding-block':v=>{const [a,b=a]=v.split(/\s+/);return {'padding-top':a,'padding-bottom':b};},'margin-block':v=>{const [a,b=a]=v.split(/\s+/);return {'margin-top':a,'margin-bottom':b};}}[d.prop];
    if(T){const o=T(d.value);for(const k in o)d.cloneBefore({prop:k,value:o[k]});d.remove();return;}
    const L=/^(inset|margin|padding|border)-inline-(start|end)$/.exec(d.prop);
    if(L){const side=(dir)=>(L[2]==='start')===(dir==='rtl')?'right':'left',prop=dir=>L[1]==='inset'?side(dir):`${L[1]}-${side(dir)}`;
      for(const dir of ['rtl','ltr'])after.push([d.parent,dir,prop(dir),d.value,d.important]);d.remove();}
  });
  for(const [r,dir,prop,val,important] of after.reverse())r.after(postcss.rule({selector:splitSel(r.selector).map(s=>`html[dir=${dir}] ${s}`).join(',')}).append({prop,value:val,important}));
  // gap in flex boxes (Chromium 84): margins between the children, only when tv.js finds the engine lacks it
  const flex=new Map();root.walkRules(r=>{let f,g,dir,wrap;r.each(d=>{if(d.prop==='display')f=/flex/.test(d.value);if(d.prop==='gap')g=d.value;if(d.prop==='flex-direction')dir=d.value;if(d.prop==='flex-wrap')wrap=d.value==='wrap';});
    if(f&&g){const [gy,gx=gy]=g.split(/\s+/),col=/column/.test(dir||'');
      const k=splitSel(r.selector).map(s=>`.nofg ${s}`);const add=(sel,p,v)=>r.after(postcss.rule({selector:sel}).append({prop:p,value:v}));
      if(col)add(k.map(s=>s+'>*+*').join(','),'margin-top',gy);
      else if(wrap)add(k.map(s=>s+'>*').join(','),'margin',`calc(${gy}/2) calc(${gx}/2)`);
      else{add(k.map(s=>s.replace('.nofg','.nofg[dir=rtl]')+'>*+*').join(','),'margin-right',gx);add(k.map(s=>s.replace('.nofg','.nofg[dir=ltr]')+'>*+*').join(','),'margin-left',gx);}}});
  root.ratios=ratios;}});
old.postcss=true;
function splitSel(s){return postcss.list.comma(s);}
const css=s=>{const r=postcss([old()]).process(s,{from:undefined});const text=r.css;return {text,ratios:r.root.ratios};};

/* ---------- the classic games ---------- */
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT);
const FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Cairo:wght@400;700&display=swap" rel="stylesheet">';
const HEAD=(t,mode)=>`<!doctype html>\n<!-- generated by tv-src/build.mjs — edit the game itself, not this file -->\n<html lang="ar" dir="rtl" data-tv="${mode}">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${t}</title>\n`;
const OK='PRESS OK',press=(s,n)=>sub(s,'ENTER OR TAP',OK,n).split('PRESS '+OK).join(OK);
const PATCH={
  sandline:s=>press(s,'sandline'),scarab:s=>press(s,'scarab'),
  snake:s=>sub(s,'اضغط عشان تبدأ','اضغط OK عشان تبدأ','snake'),// two quick hops across the middle bank froze the game: the lane was looked up before the second hop
  frog:s=>sub(sub(sub(s,'اضغط عشان تبدأ','اضغط OK عشان تبدأ','frog'),'const L=laneAt(F.row);','let L=laneAt(F.row);','frog lane'),'F.q=null;hop(...q);}','F.q=null;hop(...q);L=laneAt(F.row);}','frog hop'),
  invaders:s=>sub(sub(s,'اضغط عشان تبدأ','اضغط OK عشان تبدأ','invaders'),'اضغط عشان تلعب تاني','اضغط OK عشان تلعب تاني','invaders'),
  wallbreaker:s=>sub(press(s,'wallbreaker'),'TAP OR SPACE',OK,'wallbreaker'),
  // the board fills the left of the TV; the buttons stand beside it
  mines:s=>sub(s,/function fit\(\)\{.*?\}\n/.exec(s)[0],"function fit(){const w=innerWidth*.68,h=innerHeight*.86,g=innerWidth/640;B.style.setProperty('--s',Math.max(16,Math.floor(Math.min((w-(cols-1)*g)/cols,(h-(rows-1)*g)/rows,innerWidth*.062)))+'px');}\n",'mines')};
const copied=new Set();
for(const g of ['sandline','wallbreaker','scarab','snake','invaders','frog','mines']){
  let s=PATCH[g](rd(path.join(ROOT,g+'.html')));const title=/<title>(.*?)<\/title>/.exec(s)[1];
  const styles=[...s.matchAll(/<link rel="stylesheet" href="(shared\/[^"]+)">|<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]?rd(path.join(ROOT,m[1])):m[2]).join('\n');
  const body=/(<div class="wrap"[\s\S]*?)<script/.exec(s)[1].replace(/\s*<a class="home"[^\n]*\n/,'\n');
  const scripts=[...s.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)].filter(m=>!m[2].includes('serviceWorker')&&m[1]!=='shared/account.js') /* the TV has no keyboard for Google's page: its sign-in is pair.js */.map(m=>m[1]?rd(path.join(ROOT,m[1])):m[2]).map(x=>x.replace(/(['"`])scenes\//g,'$1../scenes/')).join(';\n');
  const c=css(styles);
  wr(g+'.html',HEAD(title,g==='mines'?'dom':'canvas').replace('data-tv',`data-game="${g}" data-tv`)+`<link rel="icon" href="../icons/${g}-192.png">\n${FONTS}\n<style>\n${c.text}\n</style>\n<link rel="stylesheet" href="tv.css?v=${ver}">\n<script>window.TV_RATIOS=${JSON.stringify(c.ratios)}</script>\n<script src="tv.js?v=${ver}"></script>\n</head>\n<body>\n${body}\n<script>\n${js(scripts)}</script>\n</body>\n</html>\n`);
}

/* ---------- وادي: its data, pictures and sounds come from /animals/; the code and styles here are made ready for the TV ---------- */
{
  const A=f=>rd(path.join(ANIMALS,f));let app=A('js/app.js');
  app=sub(app,"clipPath:`path('${shape(q,pw,ph,m)}')`","clipPath:TV.clip(q.in,shape(q,pw,ph,m))",'wadi puzzle');
  app=sub(app,'try{window.close();}catch(e){}',"TV.go(new URL('/tv/?g=wadi',location.href).href);return;",'wadi exit');
  app=sub(app,"if('serviceWorker' in navigator&&location.protocol!=='file:'){","if(false){",'wadi service worker');
  // the TV starts at once: it does not store 100 MB of media the way a phone does for playing offline
  app=sub(app,'async function warmCache(progress){','async function warmCache(progress){progress(1);return;','wadi cache');
  app=sub(app,'<div id="msg" style="font-weight:700">${t.loading}</div>','<button class="btn primary" id="msg">${t.loading}</button>','wadi start');
  app=sub(app,'m.textContent=t.start;',"m.textContent=t.dir==='rtl'?'ابدأ':'Start';",'wadi start');
  // Google sign-in happens on the phone (pair.js); the TV never opens Google's page
  let acct=A('js/account.js');const def=n=>JSON.stringify(new RegExp(`const ${n}='([^']+)'`).exec(acct)[1]);
  const bundle=f=>esbuild.buildSync({entryPoints:[path.join(SRC,f)],bundle:true,write:false,format:'iife',target:TARGET,charset:'utf8',define:{__SB__:def('SB'),__KEY__:def('KEY')}}).outputFiles[0].text;
  wr('pair.js',bundle('pair.js'));wr('link.html',rd(path.join(SRC,'link.html')).replace('%LINK%',()=>bundle('link.js')));
  acct=sub(acct,/function signIn\(\)\{.*\}\n/.exec(acct)[0],'function signIn(){TV.pair();}\n','wadi sign-in');
  const code=[A('js/strings.js'),A('js/waqf.js'),acct,app,A('js/chess.js')].join(';\n');
  const c=css(A('css/app.css').replace(/url\((["']?)\.\.\//g,'url($1/animals/'));
  wr('wadi.js',js(code));wr('wadi.css',c.text+'\n'+css(rd(path.join(SRC,'wadi.css'))).text);
  const data=/VERSION='([^']+)'/.exec(A('sw.js'))[1];
  wr('wadi.html',HEAD('وادي – حيوانات: معلومات ومسابقات','dom').replace('data-tv','data-game="wadi" data-tv')+`<base href="/animals/">\n<link rel="icon" href="icons/icon-192.png">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="/tv/wadi.css?v=${ver}">\n<link rel="stylesheet" href="/tv/tv.css?v=${ver}">\n<script>window.TV_RATIOS=${JSON.stringify(c.ratios)}</script>\n<script src="/tv/tv.js?v=${ver}"></script>\n<script src="/tv/pair.js?v=${ver}"></script>\n</head>\n<body>\n<main class="app" id="app"></main>\n<script src="js/data.js?v=${data}"></script>\n<script src="/tv/wadi.js?v=${ver}"></script>\n</body>\n</html>\n`);
}

/* ---------- the portal, and the shared remote-control code ---------- */
wr('tv.js',js(rd(path.join(SRC,'tv.js'))));wr('tv.css',css(rd(path.join(SRC,'tv.css'))).text);
wr('index.html',rd(path.join(SRC,'portal.html')).replace(/<script>([\s\S]*?)<\/script>/g,(m,s)=>'<script>'+js(s)+'</script>').replace(/<style>([\s\S]*?)<\/style>/g,(m,s)=>'<style>'+css(s).text+'</style>').split('%V%').join(ver).replace('%LOGO%',()=>rd(path.join(SRC,'mishkat.svg')).replace(/<\?xml.*?\?>/,'')));
if(fs.existsSync(path.join(SRC,'shots')))fs.cpSync(path.join(SRC,'shots'),path.join(OUT,'shots'),{recursive:true});
console.log('built',fs.readdirSync(OUT).join(' '));
