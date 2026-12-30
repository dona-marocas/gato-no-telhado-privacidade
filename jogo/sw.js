// guarda o jogo no aparelho para abrir sem internet
const C='gato-26eda46ded',F=["./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","gato1.mp3","gato2.mp3","miau.mp3","musica.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gato-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const k=q.mode==='navigate'?'./':q;e.respondWith(caches.open(C).then(c=>c.match(k,{ignoreSearch:true})).then(r=>r||fetch(q)))});
