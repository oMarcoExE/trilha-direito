/* Service worker: deixa o app abrir sem internet. O número da versão é trocado a cada publicação. */
const V='trilha-__BUILD__';
const ASSETS=['./','index.html','config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fonts/bricolage-latin.woff2','fonts/bricolage-latin-ext.woff2','fonts/figtree-latin.woff2','fonts/figtree-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const fixed=/\/(fonts|icons)\//.test(u.pathname);
  if(fixed){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(ch=>ch.put(r,c));return x;})));return;}
  e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(ch=>ch.put(r,c));return x;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
