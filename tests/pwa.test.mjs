import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

test("PWA manifest advertises installable standalone app",async()=>{
 const manifest=JSON.parse(await readFile(new URL("../web/manifest.webmanifest",import.meta.url),"utf8"));
 assert.equal(manifest.name,"Talgat AI 2.1.1");
 assert.equal(manifest.display,"standalone");
 assert.ok(manifest.icons.some(icon=>icon.src==="/icon.svg"));
});

test("service worker caches shell but deliberately bypasses API requests",async()=>{
 const sw=await readFile(new URL("../web/sw.js",import.meta.url),"utf8");
 assert.match(sw,/self\.addEventListener\("install"/);
 assert.match(sw,/self\.addEventListener\("activate"/);
 assert.match(sw,/url\.pathname\.startsWith\("\/api\/"\)/);
 assert.match(sw,/caches\.match\("\/"\)/);
 const html=await readFile(new URL("../web/index.html",import.meta.url),"utf8");
 assert.match(html,/serviceWorker\.register\('\/sw\.js'\)/);
});

test("privacy policy exists and warns about external AI processing",async()=>{
 const html=await readFile(new URL("../web/privacy.html",import.meta.url),"utf8");
 assert.match(html,/Groq/);
 assert.match(html,/внешним AI-поставщиком/);
 assert.match(html,/УКАЖИТЕ ДЕЙСТВУЮЩИЙ EMAIL/);
});
