// Compatibility exports for existing tutor routes; identity now comes from Firebase.
import {cookies} from 'next/headers';
import {cache} from 'react';
import {redirect} from 'next/navigation';
import {SESSION_COOKIE,verifyFirebaseIdentity} from '../lib/firebase-identity';
export type {TutorUser as ChatGPTUser} from '../lib/firebase-identity';
export const getChatGPTUser=cache(async()=>{
 const token=(await cookies()).get(SESSION_COOKIE)?.value;
 if(!token)return null;
 try{return await verifyFirebaseIdentity(token)}catch{return null}
});
export async function requireChatGPTUser(_returnTo:string){const user=await getChatGPTUser();if(user)return user;redirect('/account');}
export function chatGPTSignInPath(_returnTo:string){return '/account';}
export function chatGPTSignOutPath(_returnTo='/account'){return '/account';}
