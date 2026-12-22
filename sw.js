const CACHE="horizonte-jogos-v15";
const SHELL=["./","index.html","style.css","logo-leste-1-transparente.webp","app.js?v=15","manifest.webmanifest","icon-192.png","icon-512.png","lunar.webp","horizonte-capa.webp","expresso.webp","radar.webp","mina.webp","abaco.webp","enigma.webp","geometria.webp","livro.webp","fracoes.webp","expedicao-matematica.webp","expedicao-matematica.html","enigma-das-piramides.html","piramides-personagens.webp","piramides-mapa.webp","piramides-cenarios.webp","piramides-desert-whale.mp3","horizonte-rural.webp","horizonte-rural.html"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('horizonte-jogos-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET"||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(response=>response||(event.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});






