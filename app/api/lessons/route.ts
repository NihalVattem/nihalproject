import {getChatGPTUser} from '../../chatgpt-auth';
import {getDb} from '../../../db';
import {savedLessons} from '../../../db/schema';
import {and,eq,desc} from 'drizzle-orm';
import {validateSaved} from '../../saved-lesson';
const json=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(req:Request){
 const user=await getChatGPTUser();if(!user)return json({error:'Please sign in.'},401);
 try{const db=getDb(),id=new URL(req.url).searchParams.get('id');
 if(id){const [row]=await db.select().from(savedLessons).where(and(eq(savedLessons.id,id),eq(savedLessons.ownerId,user.userId))).limit(1);return row?json({id:row.id,...JSON.parse(row.payload)}):json({error:'Lesson not found.'},404)}
 const rows=await db.select({id:savedLessons.id,title:savedLessons.title,mode:savedLessons.mode,createdAt:savedLessons.createdAt}).from(savedLessons).where(eq(savedLessons.ownerId,user.userId)).orderBy(desc(savedLessons.createdAt));return json({lessons:rows});
 }catch{return json({error:'Could not load your lessons. Please retry.'},503)}
}
export async function POST(req:Request){
 const user=await getChatGPTUser();if(!user)return json({error:'Please sign in.'},401);
 let content;try{const raw=await req.text();if(raw.length>24000)return json({error:'Lesson is too large.'},413);content=validateSaved(JSON.parse(raw))}catch{return json({error:'This lesson could not be saved. Please try another lesson.'},400)}
 try{const id=crypto.randomUUID();await getDb().insert(savedLessons).values({id,ownerId:user.userId,title:content.lesson.title,mode:content.mode,payload:JSON.stringify(content),createdAt:Date.now()});return json({id},201)}catch{return json({error:'Could not save your lesson. Please retry.'},503)}
}
export async function DELETE(req:Request){
 const user=await getChatGPTUser();if(!user)return json({error:'Please sign in.'},401);
 const id=new URL(req.url).searchParams.get('id');if(!id)return json({error:'Choose a lesson.'},400);
 try{const rows=await getDb().delete(savedLessons).where(and(eq(savedLessons.id,id),eq(savedLessons.ownerId,user.userId))).returning({id:savedLessons.id});return rows.length?json({deleted:true}):json({error:'Lesson not found.'},404)}catch{return json({error:'Could not delete this lesson. Please retry.'},503)}
}
