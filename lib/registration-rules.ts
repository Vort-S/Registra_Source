export type Offering={id:string,units:number,capacity:number,enrolled:number,prerequisites:string[],courseId:string,schedule:string|null};
export type ValidationIssue={code:string,message:string};
export function validateSelection(selected:Offering[],completed:Set<string>,minUnits:number,maxUnits:number,checkMinimum=true):ValidationIssue[]{
 const issues:ValidationIssue[]=[];const units=selected.reduce((sum,o)=>sum+o.units,0);const ids=new Set<string>();
 for(const o of selected){if(ids.has(o.id))issues.push({code:'DUPLICATE',message:'A course cannot be registered twice.'});ids.add(o.id);if(o.enrolled>=o.capacity)issues.push({code:'CAPACITY',message:'One of the selected courses is full.'});if(o.prerequisites.some(id=>!completed.has(id)))issues.push({code:'PREREQUISITE',message:'One or more course prerequisites are outstanding.'});}
 if(units>maxUnits)issues.push({code:'MAX_UNITS',message:`Maximum credit load is ${maxUnits} units.`});if(checkMinimum&&units<minUnits)issues.push({code:'MIN_UNITS',message:`Minimum credit load is ${minUnits} units.`});
 const slots=selected.map(o=>o.schedule?.trim()).filter(Boolean);if(new Set(slots).size!==slots.length)issues.push({code:'SCHEDULE',message:'Two selected courses share a schedule slot.'});return issues;
}
