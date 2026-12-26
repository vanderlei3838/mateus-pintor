const C='mateus-pintor-v3';
const ARQUIVOS=['./','index.html','manifest.json','assets/avatar-mateus-v3.webp','assets/antes-depois.webp','assets/servico-residencial.webp','assets/servico-comercial.webp','assets/servico-textura.webp','assets/icon-192.png','assets/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ARQUIVOS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
