const C="hidden-heart-v8";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=="hmh-state").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque"))c.put(e.request,r.clone());return r}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    const r=await net;if(r)return r;
    if(e.request.mode==="navigate")return c.match("./index.html");
    return new Response("",{status:504});
  }));
});
/* Daily reminder: Android wakes the app now and then (periodic background sync).
   If it's past the reminder time and there's no practice today, show one notification. */
async function remind(){
  const c=await caches.open("hmh-state"),r=await c.match("state");if(!r)return "no-state";
  const s=await r.json();if(!s.on)return "off";
  const d=new Date(),p=n=>String(n).padStart(2,"0"),today=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());
  if(s.last===today)return "practiced";
  const [h,m]=(s.t||"08:00").split(":").map(Number);if(d.getHours()*60+d.getMinutes()<h*60+m)return "too-early";
  const n=await c.match("notified");if(n&&(await n.text())===today)return "already";
  await self.registration.showNotification("Time to practice your verse",{body:"A few minutes with this week's verse keeps it in your heart.",icon:"icon-192.png",tag:"hmh-reminder"});
  await c.put("notified",new Response(today));return "shown";
}
self.addEventListener("periodicsync",e=>{if(e.tag==="hmh-reminder")e.waitUntil(remind())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const w of l)if("focus" in w)return w.focus();return self.clients.openWindow("./")}))});
