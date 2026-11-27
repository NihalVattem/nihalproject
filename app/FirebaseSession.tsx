"use client";
import {useEffect} from 'react';
import {firebaseSDK,syncSession} from './firebase-client';
export default function FirebaseSession({signedIn}:{signedIn:boolean}){
 useEffect(()=>{
  let stop:(()=>void)|undefined;let closed=false;
  firebaseSDK().then(({sdk,auth})=>{
   if(closed)return;
   stop=sdk.onIdTokenChanged(auth,async(user:any)=>{
    if(user){try{await syncSession(user);}catch{/* Login page offers retry. */}}
   });
  }).catch(()=>{});
  const timer=setInterval(()=>{firebaseSDK().then(({auth})=>{if(auth.currentUser)return syncSession(auth.currentUser)}).catch(()=>{})},20*60*1000);
  return()=>{closed=true;stop?.();clearInterval(timer)};
 },[signedIn]);
 return null;
}
