export type BoardPart=string|{top:string;bottom:string};
export function parseBoard(text:string):BoardPart[]{
 const out:BoardPart[]=[];let start=0,i=0;
 function group(at:number):{value:string;end:number}|null{
  if(text[at]!=='{')return null;let depth=1,j=at+1;
  while(j<text.length&&depth){if(text[j]==='{')depth++;if(text[j]==='}')depth--;j++}
  return depth?null:{value:text.slice(at+1,j-1),end:j};
 }
 while(i<text.length){
  if(text.startsWith('frac{',i)){
   const a=group(i+4),b=a?group(a.end):null;
   if(a&&b){if(i>start)out.push(text.slice(start,i));out.push({top:a.value,bottom:b.value});i=b.end;start=i;continue}
  }i++;
 }
 if(start<text.length)out.push(text.slice(start));return out;
}
// Reveal complete fraction tokens together so internal notation never flashes on the board.
export function boardReveal(text:string,count:number):string{
 let result='',used=0;
 for(const part of parseBoard(text)){
  const value=typeof part==='string'?part:`frac{${part.top}}{${part.bottom}}`;
  if(used+value.length>count){if(typeof part==='string')result+=value.slice(0,Math.max(0,count-used));break}
  result+=value;used+=value.length;
 }return result;
}
