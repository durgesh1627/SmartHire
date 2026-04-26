export function calculateJobScore(userSkills=[],job){
 const skills=(job.skills||[]).map(s=>s.toLowerCase());
 const matched=skills.filter(s=>userSkills.map(x=>x.toLowerCase()).includes(s));
 const matchScore=skills.length?Math.round((matched.length/skills.length)*100):0;
 const daysOld=Math.max(0,(Date.now()-new Date(job.postedAt).getTime())/(1000*60*60*24));
 const recency=Math.max(0,100-daysOld*20);
 const openings=Math.min(100,(job.openings||0)*3);
 const competition=Math.max(0,100-(job.applicants||0)/4);
 const mncBonus=job.isMNC?100:40;
 const priority=Math.round(matchScore*.45+recency*.2+openings*.15+competition*.1+mncBonus*.1);
 return {matchScore,priority,matchedSkills:matched,selectionProbability:priority>=85?'High':priority>=65?'Medium':'Competitive'};
}
export function rankJobs(userSkills,jobs){return jobs.map(j=>({...j.toObject?.()||j,score:calculateJobScore(userSkills,j)})).sort((a,b)=>b.score.priority-a.score.priority)}
