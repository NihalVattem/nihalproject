import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const uri=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const compile=s=>ts.transpile(s,{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022});
const audioURI=uri(compile(readFileSync('app/voice-audio.ts','utf8')));
let src=readFileSync('app/api/speech/route.ts','utf8').replace("import {getChatGPTUser} from '../../chatgpt-auth';","const getChatGPTUser=async()=>globalThis.testUser;").replace("'../../voice-audio'",JSON.stringify(audioURI));
const {POST}=await import(uri(compile(src)));
const oldFetch=globalThis.fetch,oldKey=process.env.GEMINI_API_KEY;
try{
 process.env.GEMINI_API_KEY='test-only';let calls=0;globalThis.fetch=async()=>{calls++;throw Error('Unexpected fetch')};
 const request=text=>new Request('https://example.test/api/speech',{method:'POST',body:JSON.stringify({text})});
 globalThis.testUser=null;assert.equal((await POST(request('hello'))).status,401);assert.equal(calls,0);
 globalThis.testUser={userId:'test'};assert.equal((await POST(request(''))).status,400);assert.equal((await POST(request('x'.repeat(1601)))).status,400);assert.equal(calls,0);
 globalThis.fetch=async(url,init)=>{const body=JSON.parse(init.body);assert.equal(body.generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName,'Sulafat');assert.deepEqual(body.generationConfig.responseModalities,['AUDIO']);return Response.json({candidates:[{content:{parts:[{inlineData:{mimeType:'audio/L16;codec=pcm;rate=24000',data:'AQIDBA=='}}]}}]})};
 const success=await POST(request('hello'));assert.equal(success.status,200);assert.equal(success.headers.get('Content-Type'),'audio/wav');assert.equal(success.headers.get('Cache-Control'),'no-store');assert.equal((await success.arrayBuffer()).byteLength,48);
 globalThis.fetch=async()=>new Response('',{status:429});const limit=await POST(request('hello'));assert.equal(limit.status,429);assert.match((await limit.json()).error,/quota/);
 console.log('Speech authentication, input limits, Sulafat configuration, WAV response and quota handling passed.');
}finally{globalThis.fetch=oldFetch;delete globalThis.testUser;if(oldKey===undefined)delete process.env.GEMINI_API_KEY;else process.env.GEMINI_API_KEY=oldKey}
