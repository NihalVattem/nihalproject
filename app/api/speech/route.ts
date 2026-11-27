import {getChatGPTUser} from '../../chatgpt-auth';
import {pcmToWav} from '../../voice-audio';
export async function POST(req:Request){
 if(!await getChatGPTUser())return Response.json({error:'Please sign in to use the tutor voice.'},{status:401});
 const key=process.env.GEMINI_API_KEY;
 if(!key)return Response.json({error:'The natural voice needs a Gemini connection.'},{status:503});
 try{
  const raw=await req.text();if(raw.length>12000)return Response.json({error:'Speech request too long.'},{status:413});
  const {text}=JSON.parse(raw);if(typeof text!=='string'||!text.trim()||text.length>1600)return Response.json({error:'Provide between 1 and 1600 characters.'},{status:400});
  const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-tts-preview:generateContent',{
   method:'POST',signal:AbortSignal.any([req.signal,AbortSignal.timeout(60000)]),headers:{'Content-Type':'application/json','x-goog-api-key':key},
   body:JSON.stringify({contents:[{parts:[{text:'Synthesize speech. Read only the transcript below, exactly as written. Speak as a warm female tutor talking one-to-one with a student. Use a natural conversational pace, connected phrasing, subtle changes in intonation, and brief pauses at sentence boundaries. Sound friendly and engaged, not like a formal narrator. Do not add words, filler sounds, or long dramatic pauses.\nTRANSCRIPT:\n'+text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Sulafat'}}}}})
  });
  if(!response.ok){const status=response.status;return Response.json({error:status===429?'The natural voice quota is currently exhausted. Try again later or check your Google AI Studio quota.':status===403?'Your Google project does not have access to this speech model. Check model access and billing in AI Studio.':'The natural voice service is unavailable. Please retry.'},{status:status===429?429:502})}
  const data:any=await response.json();const part=data.candidates?.[0]?.content?.parts?.find((p:any)=>p.inlineData?.data);
  if(!part)throw Error('No audio');
  const {data:encoded,mimeType=''}=part.inlineData;if(encoded.length>16000000)throw Error('Audio too large');
  const bytes=Uint8Array.from(atob(encoded),(c)=>c.charCodeAt(0));
  const isWav=String.fromCharCode(...bytes.slice(0,4))==='RIFF';
  if(!isWav&&!/audio\/(L16|pcm)/i.test(mimeType))throw Error('Unsupported audio');
  const rate=Number(/rate=(\d+)/i.exec(mimeType)?.[1]||24000);
  const wav=isWav?bytes:pcmToWav(bytes,rate);
  return new Response(wav as BodyInit,{headers:{'Content-Type':'audio/wav','Cache-Control':'no-store','X-Tutor-Voice':'Sulafat'}});
 }catch{return Response.json({error:'Could not generate the natural voice. Please retry.'},{status:502})}
}
