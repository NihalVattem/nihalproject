import accountStyles from './styles';
import {getChatGPTUser} from '../chatgpt-auth';
import FirebaseLogin from './FirebaseLogin';
import {BookOpen, Mic, Captions, Sparkles, GraduationCap, Pencil, ShieldCheck} from 'lucide-react';
export const dynamic='force-dynamic';
export default async function Account(){
 const user=await getChatGPTUser();
 return <main className="auth-layout"><style>{accountStyles}</style>
  <section className="auth-entry">
   <a className="brand" href="/" aria-label="Tutor AI home">Tutor_AI<span className="auth-brand-dot">✳</span></a>
   <div className="auth-entry-content">
    <span className="auth-kicker">YOUR SPACE TO UNDERSTAND</span>
    <h1>{user?<>Ready for your<br/>next <em>aha?</em></>:<>A clearer way<br/><em>to learn.</em></>}</h1>
    <p className="auth-intro">Your own talking tutor. A whiteboard that brings ideas to life. Space to ask every question.</p>
    {user?<>
     <div className="auth-person"><span aria-hidden="true">{(user.displayName||'U').slice(0,1).toUpperCase()}</span><div><small>YOU’RE SIGNED IN</small><strong>{user.displayName}</strong></div></div>
     <a className="auth-action auth-action-main" href="/">Open your whiteboard</a>
     <FirebaseLogin signedIn/>
    </>:<>
     <FirebaseLogin/>
    </>}
   </div>
   <p className="auth-footer">Understand the why. Build your confidence.</p>
  </section>
  <aside className="auth-showcase" aria-label="How Tutor AI helps you learn">
   <div className="auth-showcase-heading"><span className="auth-kicker">LESS MEMORIZING. MORE UNDERSTANDING.</span><h2>A tutor that meets<br/>you where you are.</h2></div>
   <div className="auth-board-preview">
    <div className="auth-preview-top"><span><Sparkles size={15}/> Your learning space</span><span>LESSON PREVIEW</span></div>
    <div className="auth-preview-paper">
     <span className="auth-subject-label">PSYCHOLOGY</span><h3>How does a habit form?</h3>
     <p className="auth-handnote">Start with a simple loop.</p>
     <div className="auth-habit-loop"><span>Cue<small>A reminder</small></span><b aria-hidden="true">→</b><span>Routine<small>An action</small></span><b aria-hidden="true">→</b><span>Reward<small>A benefit</small></span></div>
     <div className="auth-board-example"><span>MAKE IT REAL</span><p>You sit at your desk, review one flashcard,<br/>and feel a little more prepared.</p></div>
     <p className="auth-board-underline">Small steps make learning stick.</p>
    </div>
    <div className="auth-preview-caption"><Captions size={20}/><p>“Let’s break this down, one step at a time.”</p><span><Mic size={18}/></span></div>
   </div>
   <div className="auth-benefits">
    <div><BookOpen size={22}/><h3>Explore any subject</h3><p>Bring your curiosity and your notes.</p></div>
    <div><GraduationCap size={22}/><h3>Prepare with purpose</h3><p>Turn tricky topics into clear steps.</p></div>
    <div><Pencil size={22}/><h3>Work through homework</h3><p>Understand how to find the answer.</p></div>
   </div>
  </aside>
 </main>
}
