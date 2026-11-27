// Report which part failed without exposing provider or credential details.
export async function fetchTutorResource(stage:'lesson'|'voice',url:string,options:RequestInit):Promise<Response>{
 let response:Response;
 try{response=await fetch(url,options)}catch(error){
  if(options.signal?.aborted)throw error;
  throw new Error(stage==='voice'
   ?'Your lesson’s natural voice could not connect. Check your connection and retry. If you are in a preview, open Tutor_AI in a new tab.'
   :'Could not connect to Tutor_AI. Check your connection and retry. If you are in a preview, open Tutor_AI in a new tab.');
 }
 if(response.status===401||response.redirected)throw new Error('Your session needs to be refreshed. Sign in again, then retry your lesson.');
 if(!response.ok&&!response.headers.get('content-type')?.includes('application/json'))throw new Error(stage==='voice'?'Natural voice is temporarily unavailable. Please retry.':'The lesson service is temporarily unavailable. Please retry.');
 return response;
}
