export class SpeechQueue<T> {
 private cache=new Map<string,T>();
 private pending=new Map<string,{controller:AbortController;promise:Promise<T>}>();
 get(text:string,load:(signal:AbortSignal)=>Promise<T>):Promise<T>{
  if(this.cache.has(text))return Promise.resolve(this.cache.get(text)!);
  const existing=this.pending.get(text);if(existing)return existing.promise;
  const controller=new AbortController();
  const promise=Promise.resolve().then(()=>load(controller.signal)).then(value=>{
   if(controller.signal.aborted)throw new DOMException('Cancelled','AbortError');
   if(this.cache.size>=12)this.cache.delete(this.cache.keys().next().value!);
   this.cache.set(text,value);return value;
  }).finally(()=>{if(this.pending.get(text)?.controller===controller)this.pending.delete(text)});
  this.pending.set(text,{controller,promise});return promise;
 }
 cancel(){for(const item of this.pending.values())item.controller.abort();this.pending.clear()}
}

export async function preloadSpeech(texts:string[],load:(text:string)=>Promise<unknown>,progress:(done:number,total:number)=>void,cancelled:()=>boolean){
 const unique=[...new Set(texts)];let next=0,done=0,failed=false;
 async function worker(){while(next<unique.length&&!failed){if(cancelled())throw new DOMException('Cancelled','AbortError');const text=unique[next++];try{await load(text)}catch(error){failed=true;throw error}if(cancelled())throw new DOMException('Cancelled','AbortError');progress(++done,unique.length)}}
 await Promise.all([worker(),worker()]);
}
