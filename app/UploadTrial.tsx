'use client';
import {useRef,useState} from 'react';
import {FileUp,X} from 'lucide-react';

export default function UploadTrial({ownerTesting=false,onUpload}:{ownerTesting?:boolean;onUpload:(file:File|undefined)=>void}){
 const input=useRef<HTMLInputElement>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const [regular,setRegular]=useState(false);
 const [annual,setAnnual]=useState(false);
 return <>
  <button type="button" onClick={()=>{if(ownerTesting){input.current?.click();return}setRegular(false);setAnnual(false);dialog.current?.showModal()}}><FileUp size={19}/>Add file</button>
  {ownerTesting&&<><input ref={input} type="file" hidden accept=".pdf,.png,.jpg,.jpeg,.webp,.txt" onChange={e=>{onUpload(e.target.files?.[0]);e.target.value=''}}/><small className="owner-testing">Owner testing · no subscription needed</small></>}
  <dialog ref={dialog} className="uploadtrial" aria-labelledby="upload-trial-title">
   <button type="button" className="close" aria-label="Close plan offer" onClick={()=>dialog.current?.close()}><X/></button>
   <p className="eyebrow">YOUR PERSONAL TUTOR</p>
   <h2 id="upload-trial-title">{regular?'Choose your regular plan':'Start your free trial'}</h2>
   <p>Bring your notes, homework, or study guide. Your tutor will explain it on the whiteboard, one step at a time.</p>
   {regular&&<fieldset className="billingchoices"><legend>Billing frequency</legend><label><input type="radio" name="billing-frequency" checked={!annual} onChange={()=>setAnnual(false)}/><span><b>$15/month</b><small>Monthly billing</small></span></label><label><input type="radio" name="billing-frequency" checked={annual} onChange={()=>setAnnual(true)}/><span><b>$150/year</b><small>Save $30 per year</small></span></label></fieldset>}
   <div className="trialnote" aria-live="polite">
    <b>{regular?(annual?'$150 today, then $150/year':'$15 today, then $15/month'):'7 days free, then $15/month'}</b>
    <p className="billingterms">{regular?(annual?'No free trial. Your card will be charged $150 immediately when you complete checkout, then automatically charged $150 again exactly one year from your purchase date and every year after that unless you cancel before renewal.':'No free trial. Your card will be charged $15 when you complete checkout, then $15 every month until you cancel.'):'Card required. Your card will automatically be charged $15/month after 7 days unless you cancel. One free trial per account.'}</p>
   </div>
   <button type="button" className="authprimary" disabled>{regular?(annual?'Pay $150 and subscribe annually — coming soon':'Pay $15 and subscribe monthly — coming soon'):'Start free trial — coming soon'}</button>
   <small>Checkout isn’t connected yet. No card is collected, no trial starts, and no payment is charged.</small>
   <button type="button" className="authsecondary" onClick={()=>setRegular(!regular)}>{regular?'Choose the 7-day free trial instead':'Continue with regular plan — no free trial'}</button>
  </dialog>
 </>;
}
