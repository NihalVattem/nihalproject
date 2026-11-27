import {Fragment} from 'react';
import {parseBoard} from './board-format';
export default function BoardText({text}:{text:string}){
 return <>{parseBoard(text).map((part,i)=>typeof part==='string'?<Fragment key={i}>{part}</Fragment>:<span key={i} className="mathfraction" role="math" aria-label={`${part.top} divided by ${part.bottom}`}><span><BoardText text={part.top}/></span><span><BoardText text={part.bottom}/></span></span>)}</>;
}
