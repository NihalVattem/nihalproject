import type {Lesson} from './lesson';
export type SavedContent={lesson:Lesson;mode:string;sample:boolean};
export function validateSaved(value:any):SavedContent{
 const l=value?.lesson;
 if(!l||typeof l.title!=='string'||!l.title.trim()||l.title.length>200||!Number.isInteger(l.question)||l.question<1||!Array.isArray(l.beats)||!l.beats.length||l.beats.length>10)throw Error('Invalid lesson');
 const beats=l.beats.map((b:any)=>{if(typeof b.write!=='string'||b.write.length>400||typeof b.say!=='string'||b.say.length>1600)throw Error('Invalid lesson step');return {write:b.write,say:b.say,kind:['heading','step','tip','answer'].includes(b.kind)?b.kind:'step'}});
 if(!['Topic','Exam Prep','Homework'].includes(value.mode))throw Error('Invalid lesson mode');
 return {lesson:{title:l.title,question:l.question,reset:true,beats},mode:value.mode,sample:value.sample===true};
}
