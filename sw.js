const CACHE="horizonte-jogos-v10";
const SHELL=["./","index.html","style.css","logo-leste-1-transparente.webp","app.js?v=10","manifest.webmanifest","icon-192.png","icon-512.png","lunar.webp","horizonte-capa.webp","expresso.webp","radar.webp","mina.webp","abaco.webp","enigma.webp","geometria.webp","livro.webp","fracoes.webp","expedicao-matematica.webp","expedicao-matematica.html"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET"||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(response=>response||(event.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});


