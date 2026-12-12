const VERSION='se-f6d7407f70';
const FILES=["./", "alts.js", "content.js", "dialogs.js", "dict.js", "dtx.js", "extras.js", "fonts/files/ibm-plex-mono-cyrillic-500-normal.woff2", "fonts/files/ibm-plex-mono-latin-500-normal.woff2", "fonts/files/onest-cyrillic-400-normal.woff2", "fonts/files/onest-cyrillic-500-normal.woff2", "fonts/files/onest-cyrillic-600-normal.woff2", "fonts/files/onest-cyrillic-700-normal.woff2", "fonts/files/onest-cyrillic-800-normal.woff2", "fonts/files/onest-latin-400-normal.woff2", "fonts/files/onest-latin-500-normal.woff2", "fonts/files/onest-latin-600-normal.woff2", "fonts/files/onest-latin-700-normal.woff2", "fonts/files/onest-latin-800-normal.woff2", "fonts/fonts.css", "gapd.js", "general.js", "glossary.js", "icons/apple-touch-icon-v3.png", "icons/icon-192-v3.png", "icons/icon-512-v3.png", "icons/icon-maskable-512-v3.png", "index.html", "lessons2.js", "lessons3.js", "lextr.js", "manifest.webmanifest", "phd.js", "pics.js", "pron.js", "pwa.js", "reads2.js", "tracks.js", "trans.js", "units2.js", "verbs.js", "writing.js"];
self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(VERSION);
    await Promise.all(FILES.map(async f=>{const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f+' '+r.status);await c.put(f,r);}));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('se-')&&k!==VERSION).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    let hit=await c.match(req,{ignoreSearch:true});
    if(hit)return hit;
    if(req.mode==='navigate'){hit=await c.match('./')||await c.match('index.html');if(hit)return hit;}
    try{return await fetch(req);}catch(err){return new Response('',{status:503,statusText:'Offline'});}
  })());
});
