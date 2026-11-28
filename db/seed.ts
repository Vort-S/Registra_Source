import 'dotenv/config';
import {db,pool} from '../lib/db';
import {faculties,departments,programmes,academicSessions,semesters,courses,courseOfferings,announcements,users,studentProfiles,adviserAssignments,courseCompletions,registrations,registrationItems} from './schema';
import {eq} from 'drizzle-orm';
import argon2 from 'argon2';
async function seed(){
 const [faculty]=await db.insert(faculties).values({name:'Faculty of Science'}).onConflictDoUpdate({target:faculties.name,set:{name:'Faculty of Science'}}).returning();
 const [department]=await db.insert(departments).values({name:'Computer Science',facultyId:faculty.id}).onConflictDoUpdate({target:departments.name,set:{facultyId:faculty.id}}).returning();
 const [programme]=await db.insert(programmes).values({name:'B.Sc. Computer Science',code:'CSC',departmentId:department.id}).onConflictDoUpdate({target:programmes.code,set:{name:'B.Sc. Computer Science'}}).returning();
 const [session]=await db.insert(academicSessions).values({name:'2026/2027',active:true}).onConflictDoUpdate({target:academicSessions.name,set:{active:true}}).returning();
 const [term]=await db.insert(semesters).values({sessionId:session.id,name:'First Semester',registrationOpens:new Date('2026-11-01T00:00:00Z'),registrationCloses:new Date('2027-02-28T23:59:59Z'),minUnits:15,maxUnits:24}).onConflictDoUpdate({target:[semesters.sessionId,semesters.name],set:{minUnits:15,maxUnits:24}}).returning();
 const records=[['CSC201','Data Structures and Algorithms',3,200,true,'Monday 09:00'],['CSC203','Computer Architecture',3,200,true,'Tuesday 10:00'],['MTH201','Linear Algebra',3,200,true,'Wednesday 09:00'],['CSC205','Object-Oriented Programming',3,200,true,'Thursday 11:00'],['STA201','Probability and Statistics',3,200,true,'Friday 09:00'],['GST201','Entrepreneurship Studies',2,200,false,'Monday 14:00'],['CSC207','Database Fundamentals',3,200,false,'Wednesday 14:00'],['CSC301','Operating Systems',3,300,true,'Tuesday 14:00'],['CSC101','Introduction to Computing',3,100,true,'Thursday 14:00']] as const;
 const offeringIds:string[]=[];
 for(const [code,title,units,level,compulsory,schedule] of records){const [course]=await db.insert(courses).values({code,title,units,level,compulsory}).onConflictDoUpdate({target:courses.code,set:{title,units,level,compulsory}}).returning();const [o]=await db.insert(courseOfferings).values({courseId:course.id,programmeId:programme.id,semesterId:term.id,capacity:60,schedule}).onConflictDoUpdate({target:[courseOfferings.courseId,courseOfferings.programmeId,courseOfferings.semesterId],set:{capacity:60,schedule}}).returning();offeringIds.push(o.id);}
 // Optional demo users, deliberately NOT enabled by default. Never use in production.
 if(process.env.SEED_DEMO_ACCOUNTS==='true'&&process.env.NODE_ENV!=='production'){
 const password=process.env.DEMO_PASSWORD;if(!password||password.length<12)throw new Error('DEMO_PASSWORD must be 12+ characters for demo seeding.');
 const hash=await argon2.hash(password);
 async function upsert(email:string,name:string,role:'student'|'lecturer'|'adviser'|'admin'){const [u]=await db.insert(users).values({email,name,role,passwordHash:hash}).onConflictDoNothing({target:users.email}).returning();return u??(await db.select().from(users).where(eq(users.email,email)))[0];}
 const adviser=await upsert('adviser@demo.invalid','Dr. Ada Okoro','adviser');const lecturer=await upsert('lecturer@demo.invalid','Dr. Bayo Ade','lecturer');await upsert('admin@demo.invalid','University Administrator','admin');const student=await upsert('student@demo.invalid','Amara Bello','student');
 await db.insert(studentProfiles).values({userId:student.id,matricNumber:'DEMO/SCI/0001',programmeId:programme.id,level:200}).onConflictDoNothing();await db.insert(adviserAssignments).values({adviserId:adviser.id,studentId:student.id}).onConflictDoNothing();
 await db.update(courseOfferings).set({lecturerId:lecturer.id}).where(eq(courseOfferings.id,offeringIds[0]));
 const [reg]=await db.insert(registrations).values({studentId:student.id,semesterId:term.id,reference:'REG-DEMO-2026-001'}).onConflictDoUpdate({target:[registrations.studentId,registrations.semesterId],set:{reference:'REG-DEMO-2026-001'}}).returning();for(const offeringId of offeringIds.slice(0,5))await db.insert(registrationItems).values({registrationId:reg.id,offeringId}).onConflictDoNothing();
 }
 const exists=await db.select().from(announcements).where(eq(announcements.title,'Welcome to Registra'));if(!exists.length)await db.insert(announcements).values({title:'Welcome to Registra',body:'Course registration for the 2026/2027 academic session is open. Please review your course load before submission.'});
 console.log('Academic seed data populated.');
}
seed().then(()=>pool.end()).catch(async e=>{console.error(e);await pool.end();process.exitCode=1});
