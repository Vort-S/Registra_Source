import 'server-only';
import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {createHash,randomBytes,randomUUID} from 'node:crypto';
import {eq,and,gt} from 'drizzle-orm';
import {db} from './db';
import {sessions,users} from '@/db/schema';
export type Role='student'|'lecturer'|'adviser'|'admin';
export function sha(input:string){return createHash('sha256').update(input).digest('hex');}
export async function createSession(userId:string){const token=randomBytes(32).toString('hex');const expires=new Date(Date.now()+7*86400000);await db.insert(sessions).values({id:randomUUID(),userId,tokenHash:sha(token),expiresAt:expires});(await cookies()).set('registra_session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',expires});}
export async function currentUser(){const token=(await cookies()).get('registra_session')?.value;if(!token)return null;const rows=await db.select({id:users.id,name:users.name,email:users.email,role:users.role,verifiedAt:users.verifiedAt}).from(sessions).innerJoin(users,eq(users.id,sessions.userId)).where(and(eq(sessions.tokenHash,sha(token)),gt(sessions.expiresAt,new Date()))).limit(1);return rows[0]??null;}
export async function requireUser(roles?:Role[]){const user=await currentUser();if(!user)redirect('/login');if(roles&&!roles.includes(user.role))redirect('/dashboard');return user;}
export async function endSession(){const token=(await cookies()).get('registra_session')?.value;if(token)await db.delete(sessions).where(eq(sessions.tokenHash,sha(token)));(await cookies()).delete('registra_session');}
