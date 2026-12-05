/* Funzionamento offline: prima la rete, se manca si usa l'ultima copia salvata.
   Alla prima apertura (con rete) scarica anche le librerie esterne, così poi servono senza rete. */
var C='kit-lab-y';
var PRE=['./','index.html','manifest.webmanifest',
'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js',
'https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js',
'https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;600;800&display=swap'];
self.addEventListener('install',function(e){
e.waitUntil(caches.open(C).then(function(h){
return Promise.all(PRE.map(function(u){
var ext=u.indexOf('http')===0;
return fetch(u,ext?{mode:'no-cors'}:{}).then(function(r){if(r&&(r.ok||r.type==='opaque'))return h.put(u,r)}).catch(function(){})}))
}).then(function(){return self.skipWaiting()}).catch(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
if(e.request.method!=='GET'||/workers\.dev/.test(e.request.url))return;
e.respondWith(fetch(e.request).then(function(r){if(r&&(r.ok||r.type==='opaque')){var c=r.clone();caches.open(C).then(function(h){h.put(e.request,c)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
