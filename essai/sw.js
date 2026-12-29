// Garde le jeu chiffré sur le téléphone : il s'ouvre ensuite sans réseau. La page, elle, est redemandée à chaque fois pour voir les nouvelles versions.
const C='convoy-essai-f2fdb49b25',L=['./','app.webmanifest','icone.png','../i/barlow-condensed-600.woff2','../i/barlow-condensed-700.woff2','../i/barlow-condensed-800.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('convoy-essai-')&&k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
const garde=(q,r)=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r};
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(new URL('../',location).href))return;
  if(q.mode==='navigate')e.respondWith(Promise.race([fetch(q,{cache:'no-cache'}).then(r=>garde('./',r)),new Promise((_,n)=>setTimeout(n,6000))]).catch(()=>caches.match('./').then(r=>r||fetch(q))));
  else e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>garde(q,r))))});
