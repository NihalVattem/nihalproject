import type {Metadata} from 'next';
import './globals.css';
import FirebaseSession from './FirebaseSession';
import {getChatGPTUser} from './chatgpt-auth';
export const metadata:Metadata={title:'Tutor_AI',description:'Talk, draw, and work through the hard parts with your study companion.'};
export default async function Layout({children}:{children:React.ReactNode}){const user=await getChatGPTUser();return <html lang="en"><body>{children}<FirebaseSession signedIn={!!user}/></body></html>}
