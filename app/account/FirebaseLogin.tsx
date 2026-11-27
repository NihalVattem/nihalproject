"use client";
import {useState} from 'react';
import {firebaseSDK,syncSession,clearSession} from '../firebase-client';
export default function FirebaseLogin({signedIn=false}:{signedIn?:boolean}){
 const [mode,setMode]=useState<'login'|'signup'>('login');
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [name,setName]=useState('');
 const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');
 async function run(kind:'google'|'email'|'reset'|'signout'){
  setBusy(true);setMessage('');
  try{
   const {sdk,auth}=await firebaseSDK();
   if(kind==='signout'){await sdk.signOut(auth);await clearSession();location.assign('/account');return;}
   if(kind==='reset'){await sdk.sendPasswordResetEmail(auth,email);setMessage('If an account exists, check your email for a reset link.');return;}
   let result;
   if(kind==='google')result=await sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider());
   else if(mode==='signup'){result=await sdk.createUserWithEmailAndPassword(auth,email,password);await sdk.updateProfile(result.user,{displayName:name.trim()});await sdk.sendEmailVerification(result.user);}
   else result=await sdk.signInWithEmailAndPassword(auth,email,password);
   await syncSession(result.user);location.assign('/');
  }catch(e){const code=(e as {code?:string}).code;setMessage(code==='auth/popup-closed-by-user'?'Sign-in closed. Try again when ready.':code==='auth/operation-not-allowed'?'This sign-in option needs to be enabled in Firebase.':code==='auth/invalid-credential'?'Check your email and password.':code==='auth/popup-blocked'?'Allow pop-ups for this site and try again.':'Unable to complete sign-in. Please try again.');}
  finally{setBusy(false);}
 }
 return <div className="firebase-login">
  <style>{`.firebase-login button{font:inherit;cursor:pointer;width:100%}.firebase-login button:disabled{opacity:.6;cursor:wait}.firebase-login label{display:block;margin-top:14px;font-size:14px;color:#214f43}.firebase-login input{display:block;box-sizing:border-box;width:100%;padding:13px;border:1px solid #bdd0c4;border-radius:10px;background:white;font:inherit;margin:6px 0 12px}.firebase-login .auth-text-button{background:none;border:0;color:#176b59;padding:12px;font-size:14px}.firebase-login [role=status]{font-size:14px;line-height:1.5;margin-top:12px}`}</style>
  {signedIn?<button disabled={busy} className="auth-action auth-action-outline" onClick={()=>run('signout')}>Sign out</button>:<>
   <button disabled={busy} className="auth-action auth-action-main" onClick={()=>run('google')}>Continue with Google</button>
   <div className="auth-divider"><span>or use your email</span></div>
   <form onSubmit={e=>{e.preventDefault();void run('email')}}>
    {mode==='signup'&&<label>Account name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} required maxLength={80}/></label>}
    <label>Email<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
    <label>Password<input type="password" autoComplete={mode==='signup'?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} minLength={6} required/></label>
    <button disabled={busy} className="auth-action auth-action-outline" type="submit">{busy?'Please wait…':mode==='signup'?'Create account':'Log in'}</button>
   </form>
   <button disabled={busy} className="auth-text-button" onClick={()=>setMode(mode==='login'?'signup':'login')}>{mode==='login'?'New here? Create an account':'Already have an account? Log in'}</button>
   {mode==='login'&&<button disabled={busy||!email} className="auth-text-button" onClick={()=>run('reset')}>Forgot password?</button>}
  </>}
  <p role="status" aria-live="polite">{message}</p>
 </div>;
}
