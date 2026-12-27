const C="planner-v34",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
const FONT="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=IM+Fell+English:ital@0;1&family=Homemade+Apple&family=Nunito:wght@400;700&display=swap";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);
try{const r=await fetch(FONT);await c.put(FONT,r.clone());const u=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);await c.addAll(u)}catch(x){}
await self.skipWaiting()})));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:e.request.mode=="navigate",ignoreVary:true});
const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
