const key='vender-escape-v4'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./game.js','./music.mp3','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vender-escape-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(key).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))})
