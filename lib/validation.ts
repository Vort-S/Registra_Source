import {z} from 'zod';
export const loginSchema=z.object({email:z.email().max(250).transform(x=>x.toLowerCase()),password:z.string().min(1)});
export const signupSchema=z.object({name:z.string().trim().min(3).max(180),email:z.email().max(250).transform(x=>x.toLowerCase()),password:z.string().min(12).max(128).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/),matricNumber:z.string().trim().toUpperCase().regex(/^[A-Z0-9][A-Z0-9/\-]{4,49}$/),programmeId:z.uuid(),level:z.number().int().min(100).max(900)});
export const idSchema=z.uuid();
export const rejectionSchema=z.string().trim().min(10).max(600);
