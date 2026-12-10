const CACHE_NAME="talgat-ai-shell-v2";
const APP_SHELL=["/","/manifest.webmanifest","/icon.svg","/vendor/katex.min.css","/app.js","/creative.js","/neural-voice.js","/generated/account.mjs","/generated/files.mjs","/generated/pdf.worker.min.mjs"];
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await Promise.allSettled(APP_SHELL.map(async path=>{
   const response=await fetch(path,{cache:"reload"});
   if(response.ok)await cache.put(path,response);
  }));
  await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith("talgat-ai-shell-")&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=="GET"||url.origin!==self.location.origin||url.pathname.startsWith("/api/"))return;
 if(request.mode==="navigate"){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request);
    if(response.ok){const cache=await caches.open(CACHE_NAME);cache.put("/",response.clone());}
    return response;
   }catch(error){return (await caches.match(request))||(await caches.match("/"))||new Response("Нет подключения. Откройте приложение при наличии интернета.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(request);
  const update=fetch(request).then(async response=>{
   if(response.ok){const cache=await caches.open(CACHE_NAME);await cache.put(request,response.clone());}
   return response;
  }).catch(()=>null);
  return cached||(await update)||new Response("",{status:504});
 })());
});
