const SKILLS=['javascript','react','node','express','mongodb','sql','python','java','html','css','power bi','excel','rest api','machine learning','data analysis','tailwind'];
export function parseResumeText(text=''){
 const low=text.toLowerCase();
 const skills=SKILLS.filter(s=>low.includes(s));
 const education=['btech','b.sc','mca','degree','university','college'].filter(e=>low.includes(e));
 const preferredRoles=[];
 if(low.includes('data')||low.includes('sql')) preferredRoles.push('Data Analyst');
 if(low.includes('javascript')||low.includes('react')) preferredRoles.push('Frontend Developer');
 if(low.includes('node')||low.includes('express')||low.includes('api')) preferredRoles.push('Backend Developer');
 return {skills,education,experience:low.includes('intern')?['Internship experience']:[],preferredRoles,score:Math.min(100,skills.length*12+education.length*5)};
}
