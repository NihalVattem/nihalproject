import {redirect} from 'next/navigation';
import {getChatGPTUser} from './chatgpt-auth';
import {hasOwnerTestingAccess} from './owner-access';
import TutorApp from './TutorApp';
export const dynamic='force-dynamic';
export default async function Page(){const user=await getChatGPTUser();if(!user)redirect('/account');return <TutorApp ownerTesting={hasOwnerTestingAccess(user)}/>}
