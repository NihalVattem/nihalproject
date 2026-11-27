// Only accept the server-verified Firebase identity, including verified email.
export function hasOwnerTestingAccess(user:{email:string;emailVerified?:boolean}|null|undefined):boolean{
 return user?.emailVerified===true && user.email.toLowerCase()==='vattemakshith@gmail.com';
}
