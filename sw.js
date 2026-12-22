const PREFIX='formula-retro-ii-',CACHE=PREFIX+'v201';
const ASSETS=['./', './index.html', './manifest.webmanifest', './three.module.min.js', './icon-192.png', './icon-512.png', './saira-condensed-latin-600-normal.woff2', './saira-condensed-latin-ext-600-normal.woff2', './saira-condensed-latin-800-normal.woff2', './saira-condensed-latin-ext-800-normal.woff2'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
// Trinamos tik šio žaidimo senos talpyklos: GitHub Pages projektai dalijasi vienu domenu.
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Pirmiausia tinklas (kad atnaujinimai pasiektų žaidėją), be ryšio - talpykla.
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
  event.respondWith(fetch(event.request).then(res=>{
    if(res.ok){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)))}
    return res;
  }).catch(()=>caches.match(event.request,{ignoreSearch:true}).then(c=>c||Response.error())));
});
