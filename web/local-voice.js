(function(root){
'use strict';
const DB='talgat-private-voice-v1',STORE='models',KEY='personal-onnx';
let session=null,opening=null;
function openDB(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DB,1);request.onupgradeneeded=()=>request.result.createObjectStore(STORE);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||Error('Не удалось открыть локальное хранилище голоса.'))})}
async function readModel(){const db=await openDB();return new Promise((resolve,reject)=>{const request=db.transaction(STORE,'readonly').objectStore(STORE).get(KEY);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error||Error('Не удалось прочитать локальную модель.'))})}
async function writeModel(bytes){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(bytes,KEY);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||Error('Не удалось сохранить модель на устройстве.'));tx.onabort=()=>reject(tx.error||Error('Сохранение модели отменено.'))})}
async function runtime(){
 if(root.ort)return root.ort;
 if(!root.__talgatORTPromise)root.__talgatORTPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.2/dist/ort.min.js';script.async=true;script.onload=()=>root.ort?resolve(root.ort):reject(Error('Библиотека ONNX Runtime не загрузилась.'));script.onerror=()=>reject(Error('Не удалось загрузить ONNX Runtime. Проверьте интернет и повторите импорт.'));document.head.append(script)});
 const ort=await root.__talgatORTPromise;ort.env.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.2/dist/';ort.env.wasm.numThreads=1;return ort;
}
async function createSession(bytes){
 const ort=await runtime();const loaded=await ort.InferenceSession.create(bytes,{executionProviders:['wasm'],graphOptimizationLevel:'all'});
 if(!loaded.inputNames.includes('tokens')||!loaded.inputNames.includes('speaker')||!loaded.outputNames.includes('wave')){await loaded.release();throw Error('ONNX-файл не соответствует формату голоса TALGAT.')}
 session=loaded;return true;
}
async function restore(){if(session)return true;if(opening)return opening;opening=(async()=>{const bytes=await readModel();if(!bytes)return false;return createSession(bytes)})().finally(()=>{opening=null});return opening}
async function importFile(file){
 if(!file||!file.name.toLowerCase().endsWith('.onnx'))throw Error('Выберите файл модели .onnx.');
 if(file.size<1024||file.size>100*1024*1024)throw Error('Размер ONNX-модели должен быть от 1 КБ до 100 МБ.');
 const bytes=await file.arrayBuffer();await createSession(bytes);await writeModel(bytes);return true;
}
function pcmWav(samples,rate=24000){
 const size=44+samples.length*2,buffer=new ArrayBuffer(size),view=new DataView(buffer),write=(offset,value)=>{for(let i=0;i<value.length;i++)view.setUint8(offset+i,value.charCodeAt(i))};
 write(0,'RIFF');view.setUint32(4,size-8,true);write(8,'WAVE');write(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);write(36,'data');view.setUint32(40,samples.length*2,true);
 for(let i=0;i<samples.length;i++){const x=Math.max(-1,Math.min(1,samples[i]));view.setInt16(44+i*2,x<0?x*32768:x*32767,true)}
 return new Blob([buffer],{type:'audio/wav'});
}
async function synthesize(text){
 await restore();if(!session)throw Error('Сначала загрузите файл вашей ONNX-модели в настройках.');
 const bytes=new TextEncoder().encode(text),ids=new BigInt64Array(512);if(bytes.length>510)throw Error('Фрагмент слишком длинный для модели.');ids[0]=2n;for(let i=0;i<bytes.length;i++)ids[i+1]=BigInt(bytes[i]+3);ids[bytes.length+1]=1n;
 const output=await session.run({tokens:new root.ort.Tensor('int64',ids,[1,512]),speaker:new root.ort.Tensor('int64',new BigInt64Array([0n]),[1])});
 const data=output.wave?.data;if(!data||!data.length)throw Error('Модель не вернула звук.');
 return pcmWav(data,24000);
}
root.TalgatLocalVoice={restore,importFile,synthesize,ready:()=>Boolean(session)};
})(window);