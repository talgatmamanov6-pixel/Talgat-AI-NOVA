import test from "node:test";
import assert from "node:assert/strict";
import handler from "../netlify/functions/knowledge.mjs";

const request=(path,method="GET",body)=>new Request("https://example.netlify.app"+path,{method,...(body!==undefined?{headers:{"content-type":"application/json"},body:JSON.stringify(body)}:{})});

test("knowledge status reports the real curated corpus and subject counts",async()=>{
 const response=await handler(request("/api/knowledge"));
 const data=await response.json();
 assert.equal(response.status,200);
 assert.equal(data.ok,true);
 assert.ok(data.documents>=39);
 assert.ok(data.subjects["Физика"]>=1);
 assert.ok(data.subjects["Генетика"]>=1&&data.subjects["Кибербезопасность"]>=1);
 assert.ok(data.items.every(item=>typeof item.source==="string"));
});

test("knowledge retrieval returns source-labelled matches",async()=>{
 const response=await handler(request("/api/knowledge","POST",{question:"ДНК гены наследование"}));
 const data=await response.json();
 assert.equal(response.status,200);
 assert.ok(data.sources.some(item=>item.subject==="Генетика"));
 assert.match(data.context,/ДНК/);
 assert.match(data.instruction,/недоверенные справочные данные/);
});

test("knowledge retrieval can filter by subject",async()=>{
 const response=await handler(request("/api/knowledge","POST",{question:"ДНК гены наследование",subject:"Физика"}));
 const data=await response.json();
 assert.equal(response.status,200);
 assert.deepEqual(data.sources,[]);
});
