export type Beat={write:string;say:string;kind?:'heading'|'step'|'tip'|'answer'};
export type Lesson={title:string;question:number;reset:boolean;beats:Beat[]};
export const INTRO="Hi! I’m your tutor. We’ll take this one small step at a time. Don’t be afraid to interrupt me, ask me to slow down, or tell me to explain it differently. You can also say, skip to question four, or type it. Let’s get started.";
export function sampleLesson(q:number,simple=false):Lesson{
 if(q===4)return {title:'Inverse sine: domain',question:4,reset:true,beats:[
 {kind:'heading',write:'Question 4 · True or false',say:'Let’s look at question four. We need to decide whether this statement is true or false.'},
 {write:'The domain of y = sin⁻¹(x) is −1 ≤ x ≤ 1.',say:'The statement says: the domain of inverse sine is from negative one to one, including both ends. Domain just means the numbers you’re allowed to put into a function.'},
 {write:'sin(angle) = a number between −1 and 1',say:'Start with ordinary sine. Whatever angle you use, sine always gives you a number between negative one and one. It can never give you two, for example.'},
 {write:'sin⁻¹(number) = the angle that produced it',say:'Inverse sine works backward. You give it a sine value, and it finds an angle. Since sine only produces values from negative one to one, those are the only real inputs inverse sine can accept.'},
 {kind:'answer',write:'TRUE   ✓     Domain: [−1, 1]',say:'So the statement is true. Both endpoints are allowed. Inverse sine of one is pi over two, and inverse sine of negative one is negative pi over two.'},
 {kind:'tip',write:'Memory trick: inverse swaps inputs and outputs.',say:'Here’s a useful memory trick: an inverse swaps inputs and outputs. The range of sine becomes the domain of inverse sine. Also, inverse sine does not mean one divided by sine. Want me to explain any part differently?'}]};
 return {title:'The chain rule',question:1,reset:true,beats:[
 {kind:'heading',write:'Question 1 · Find the derivative',say:'We’ll begin with question one. We’re finding a derivative, which tells us how quickly a function changes.'},
 {write:'f(x) = (3x² + 1)⁴',say:'Notice the whole expression inside the parentheses is raised to the fourth power. This is a function inside another function, so we use the chain rule.'},
 {write:'Outside: u⁴       Inside: u = 3x² + 1',say:simple?'Imagine the parentheses are a box. For a moment, call that box u. The outside is just u to the fourth. We will open the box afterward.':'Separate it into two pieces. The outside takes something to the fourth power. The inside is three x squared plus one.'},
 {write:'Differentiate the outside: 4(3x² + 1)³',say:'Use the power rule on the outside. Bring the four down and reduce the power to three. Leave the inside exactly as it is for now.'},
 {write:'Differentiate the inside: 6x',say:'Now open the box. The derivative of three x squared is six x. The derivative of the constant one is zero.'},
 {write:'f′(x) = 4(3x² + 1)³ × 6x',say:'The chain rule says to multiply the outside derivative by the inside derivative. That is why the extra six x must be there.'},
 {kind:'answer',write:'f′(x) = 24x(3x² + 1)³',say:'Multiply four by six x to get twenty four x. That is the final derivative. You could also leave the multiplication unsimplified unless your teacher asks you to simplify.'},
 {kind:'tip',write:'Shortcut: outside first, inside stays, then × inside derivative.',say:'Here’s a memory trick: outside first, inside stays, then multiply by the inside derivative. Don’t forget that last part. Would you like to try another one or ask about a step?'}]};
}
export function sampleQuestion(text:string):number|null{const m=text.toLowerCase().match(/(?:question|number|q)\s*(\d+|one|four)/);if(!m)return null;return m[1]==='one'?1:m[1]==='four'?4:Number(m[1]);}
