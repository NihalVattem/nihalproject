"use client";
import {firebaseConfig} from '../lib/firebase-config';
// Official CDN version supplied by this Firebase project's console.
let pending:Promise<any>|undefined;
export function firebaseSDK(){
 return pending??=(async()=>{
  const appURL='https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
  const authURL='https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
  const [app,sdk]=await Promise.all([import(/* @vite-ignore */appURL),import(/* @vite-ignore */authURL)]);
  const auth=sdk.getAuth(app.getApps().length?app.getApp():app.initializeApp(firebaseConfig));
  return {sdk,auth};
 })().catch(e=>{pending=undefined;throw e});
}
let sessionQueue:Promise<unknown>=Promise.resolve();
export function syncSession(user:{getIdToken:(force?:boolean)=>Promise<string>}){
 sessionQueue=sessionQueue.catch(()=>{}).then(async()=>{
 const {auth}=await firebaseSDK();
 if(auth.currentUser!==user)return;
 const idToken=await user.getIdToken();
 const response=await fetch('/api/auth/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken})});
 if(!response.ok)throw Error('Could not establish session');
 });return sessionQueue;
}
export function clearSession(){
 sessionQueue=sessionQueue.catch(()=>{}).then(async()=>{const r=await fetch('/api/auth/session',{method:'DELETE'});if(!r.ok)throw Error('Could not sign out');});return sessionQueue;
}
