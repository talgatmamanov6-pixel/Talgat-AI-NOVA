import OpenAI from 'openai';

const allowedOrigin = 'https://talgat-ai-free.talgatmamanov6.chatgpt.site';
const model = 'gpt-4.1-mini';
const maxBody = 6144;
function reply(body,status=200,allowed=false) {
  const headers = {
    'Cache-Control':'no-store',
    'Vary':'Origin',
    'X-Content-Type-Options':'nosniff',
    ...(allowed ? {'Access-Control-Allow-Origin':allowedOrigin} : {})
  };
  if(status===204) {
    headers['Access-Control-Allow-Methods']='POST, OPTIONS';
    headers['Access-Control-Allow-Headers']='content-type';
    headers['Access-Control-Max-Age']='600';
    return new Response(null,{status,headers});
  }
  return Response.json(body,{status,headers});
}
async function readJson(req){
  if(!req.body)return null;
  const reader=req.body.getReader();
  const decoder=new TextDecoder('utf-8',{fatal:true});
  let bytes=0, text='';
  try{
    for(;;){
      const {value,done}=await reader.read();
      if(done)break;
      bytes+=value.byteLength;
      if(bytes>maxBody){await reader.cancel();return null;}
      text+=decoder.decode(value,{stream:true});
    }
    return JSON.parse(text+decoder.decode());
  }catch{return null;}finally{reader.releaseLock();}
}
const basePrompt = 'Ты TALGAT AI. Отвечай на языке пользователя, ясно и по делу. Не утверждай, что что-то проверил, запустил или опубликовал. Ты не управляешь телефоном и аккаунтами. Если не знаешь или нужен контекст, скажи об этом. Не выдумывай источники, данные, возможности или выполненные действия.';
async function gatewayCompletion(opts){
  const {NETLIFY_AI_GATEWAY_KEY:key,NETLIFY_AI_GATEWAY_URL:gateway,OPENAI_BASE_URL:openaiBase}=process.env;
  if(!key||!gateway||!openaiBase)throw Error('Netlify AI Gateway not configured');
  const base=new URL(openaiBase), service=new URL(gateway);
  if(base.protocol!=='https:'||base.origin!==service.origin||base.username||base.password)throw Error('Unverified AI Gateway destination');
  return new OpenAI({baseURL:base.href,apiKey:key,timeout:10000,maxRetries:0}).chat.completions.create(opts);
}
export const makeHandler=(complete = gatewayCompletion) => async request => {
  if(request.headers.get('origin')!==allowedOrigin)return reply({error:'Доступно только из TALGAT AI.'},403);
  const method=request.method;
  if(method==='OPTIONS'){
    const requested=request.headers.get('access-control-request-method');
    const headers=request.headers.get('access-control-request-headers')?.split(',').map(v=>v.trim().toLowerCase()).filter(Boolean)||[];
    if(requested!=='POST'||headers.some(h=>h!=='content-type'))return reply({error:'Недопустимый запрос.'},400,true);
    return reply(null,204,true);
  }
  if(method!=='POST')return reply({error:'Используйте POST.'},405,true);
  if(!/^application\/json(?:\s*;|\s*$)/i.test(request.headers.get('content-type')||''))return reply({error:'Ожидается JSON.'},415,true);
  const body=await readJson(request);
  const text=typeof body?.text==='string'?body.text.trim():'';
  if(!text||text.length>1200||!['voice','text'].includes(body?.mode)||Object.keys(body).some(k=>k!=='text'&&k!=='mode'))return reply({error:'Введите вопрос до 1200 символов.'},400,true);
  try {
    const voice=body.mode==='voice';
    const result=await complete({
      model,store:false,messages:[
        {role:'system',content:basePrompt+(voice?' Первым дай прямой ответ одним коротким русским предложением. Не используй разметку.':'')},
        {role:'user',content:text}
      ],
      max_completion_tokens:voice?96:480
    });
    const answer=result?.choices?.[0]?.message?.content?.trim();
    if(!answer)return reply({error:'Сервис не вернул ответ.'},502,true);
    return reply({reply:answer.slice(0,3600)},200,true);
  } catch(e){
    const code=e?.status===429?429:502;
    return reply({error:code===429?'Бесплатный лимит временно исчерпан.':'Сервис ответов временно недоступен.'},code,true);
  }
};
export const config={
  path:'/api/nova-public-chat',
  rateLimit:{action:'rate_limit',aggregateBy:'domain',windowSize:60,windowLimit:8}
};
export default makeHandler();
