export function pcmToWav(pcm:Uint8Array,rate=24000):Uint8Array{
 if(!Number.isInteger(rate)||rate<8000||rate>96000||pcm.length%2)throw Error('Invalid PCM');
 const wav=new Uint8Array(44+pcm.length),v=new DataView(wav.buffer);
 const label=(offset:number,s:string)=>{for(let i=0;i<s.length;i++)wav[offset+i]=s.charCodeAt(i)};
 label(0,'RIFF');v.setUint32(4,36+pcm.length,true);label(8,'WAVE');label(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);label(36,'data');v.setUint32(40,pcm.length,true);wav.set(pcm,44);return wav;
}
export function captionAt(text:string,progress:number):string{
 const words=text.trim().split(/\s+/);const index=Math.min(words.length-1,Math.floor(Math.max(0,progress)*words.length));const start=Math.floor(index/9)*9;return words.slice(start,start+9).join(' ');
}
