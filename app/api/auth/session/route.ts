import {SESSION_COOKIE,sameOrigin,verifyFirebaseIdentity} from '../../../../lib/firebase-identity';
const noStore={'Cache-Control':'no-store'};
export async function POST(request:Request){
 if(!sameOrigin(request))return Response.json({error:'Invalid request origin.'},{status:403,headers:noStore});
 if(Number(request.headers.get('content-length')||0)>18000)return new Response(null,{status:413});
 try{
  const raw=await request.text();if(raw.length>18000)return new Response(null,{status:413});
  const {idToken}=JSON.parse(raw);
  if(typeof idToken!=='string'||!await verifyFirebaseIdentity(idToken))return Response.json({error:'Please sign in again.'},{status:401,headers:noStore});
  return Response.json({ok:true},{headers:{...noStore,'Set-Cookie':`${SESSION_COOKIE}=${idToken}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=3500`}});
 }catch{return Response.json({error:'Could not verify your sign-in. Please try again.'},{status:503,headers:noStore});}
}
export async function DELETE(request:Request){
 if(!sameOrigin(request))return new Response(null,{status:403});
 return Response.json({ok:true},{headers:{...noStore,'Set-Cookie':`${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`}});
}
