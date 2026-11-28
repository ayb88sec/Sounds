/* Najma offline cache. Pages update from the internet when online and fall back to the saved copy offline. */
const CACHE="najma-v239";
const FILES=["home.html","landscape.js","frame.js","world.html","sounds2.html","audio/pop.wav","manifest.webmanifest","parent.html","arabic.html","numbers-ar.html","numbers-en.html","islam.html","iman.html","index.html","pillars2.js","round.js","path.js","hint.js","sight.html","words.html","lesson.html","duas.html","thanks.html","play.html","audio/qp/duas.enc","data/kidq.js","data/qk.js","data/qnames.js","data/base.js","quran.html","colors.html","spell.html","data/spell.js","task.html","math.html","days.html","months.html","sheets.html","uae.html","data/uaemap.js","clock.html","fonts/amiri-quran.woff2","name.html","guide.html","cvc.html","sentences.html","shapes.html","writing.html","kit.js","kit.css","extras.js","audio/phonics-uk.json",
  "supa.js","profile.js","writepad.js","icon.png","audio/clips.enc","audio/clips2.enc","audio/islam.enc","audio/iman.enc","audio/numbers.enc","audio/qp/index.json","audio/qp/1.enc","audio/qp/106.enc","audio/qp/107.enc","audio/qp/108.enc","audio/qp/109.enc","audio/qp/110.enc","audio/qp/111.enc","audio/qp/112.enc","audio/qp/113.enc","audio/qp/114.enc","arabic2.html","voice/falcon/index.json","data/offline-art.json"];
/* all app pictures (not storybook clips), so every place works offline from day one */
const artFiles=()=>fetch("data/offline-art.json").then(r=>r.ok?r.json():[]).catch(()=>[]);
/* falcon voice clips listed in voice/falcon/index.json */
const voiceFiles=()=>fetch("voice/falcon/index.json").then(r=>r.ok?r.json():{}).then(j=>Object.values(j).flatMap(v=>Object.values(v)).map(f=>"voice/falcon/"+f)).catch(()=>[]);
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>voiceFiles().then(V=>Promise.all(FILES.concat(V).map(f=>c.add(f).catch(()=>{}))))).then(()=>self.skipWaiting()))});
/* save the pictures in the background, a few at a time, skipping ones already saved */
let filling=null;
const fillArt=()=>filling||(filling=caches.open(CACHE).then(c=>artFiles().then(A=>{let i=0;const next=()=>{if(i>=A.length)return;const part=A.slice(i,i+=8);return Promise.all(part.map(f=>c.match(f).then(hit=>hit||c.add(f)).catch(()=>{}))).then(next)};return next()})).finally(()=>{filling=null}));
self.addEventListener("message",e=>{if(e.data==="najma:fill-art")e.waitUntil(fillArt())});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>{fillArt()}))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  const isFont=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.hostname==="cdnjs.cloudflare.com";
  if(isFont){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res})));return}
  if(u.origin!==location.origin)return;
  /* pictures: show the saved copy instantly, refresh it in the background */
  if(/\.(webp|png|jpg|jpeg|wav|mp3|m4a)$/i.test(u.pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})));return}
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:false}).then(hit=>hit||caches.match(r,{ignoreSearch:true}))));
});
