const CACHE="junbi-no-tane-v1.3.0";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon.svg","./phases.css","./guide/","./guide/scenes.js","./guide/runner.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("junbi-no-tane-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||r.headers.has("range")||u.pathname.endsWith(".mp4"))return;
  const own=u.origin===self.location.origin&&u.pathname.startsWith(new URL("./",self.location.href).pathname);
  const font=u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
  if(!own&&!font)return;
  if(r.mode==="navigate"&&own){const entry=u.pathname.includes("/guide/")?"./guide/":"./index.html";e.respondWith(fetch(r).then(res=>{if(res.ok){const cloned=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(entry,cloned)));}return res;}).catch(()=>caches.match(entry)));return;}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const cloned=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,cloned)));}return res;})));
});