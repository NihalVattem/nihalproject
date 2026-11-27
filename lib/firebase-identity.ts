import {firebaseConfig} from './firebase-config';
export const SESSION_COOKIE='__Host-tutor-session';
export type TutorUser={userId:string;displayName:string;email:string;fullName:string|null;emailVerified:boolean};
// Google validates the ID token (including signature and expiry). Never trust
// incoming oai-* headers, an email supplied by the browser, or decoded claims alone.
export async function verifyFirebaseIdentity(token:string, requestFetch:typeof fetch=fetch):Promise<TutorUser|null>{
 if(!token||token.length>16000)return null;
 let claims:any;
 try{claims=JSON.parse(atob(token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch{return null}
 const now=Math.floor(Date.now()/1000);
 if(claims.aud!==firebaseConfig.projectId||claims.iss!=='https://securetoken.google.com/'+firebaseConfig.projectId||typeof claims.sub!=='string'||!claims.sub||claims.sub.length>128||typeof claims.exp!=='number'||claims.exp<=now||typeof claims.iat!=='number'||claims.iat>now||typeof claims.auth_time!=='number'||claims.auth_time>now)return null;
 const response=await requestFetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+firebaseConfig.apiKey,{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:token}),signal:AbortSignal.timeout(10000)
 });
 if(!response.ok)return null;
 const body=await response.json() as {users?:Array<{localId?:string;email?:string;displayName?:string;emailVerified?:boolean;disabled?:boolean}>};
 const user=body.users?.[0];
 if(!user?.localId||user.localId!==claims.sub||!user.email||user.disabled)return null;
 // Namespace new Firebase identities: do not accidentally inherit old lessons.
 return {userId:'firebase:'+user.localId,email:user.email,displayName:user.displayName||user.email.split('@')[0],fullName:user.displayName||null,emailVerified:user.emailVerified===true};
}
export function sameOrigin(request:Request){return request.headers.get('origin')===new URL(request.url).origin;}
