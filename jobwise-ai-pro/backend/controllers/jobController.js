import Job from '../models/Job.js';import { rankJobs } from '../utils/ranking.js';
export async function getJobs(req,res){const jobs=await Job.find({postedAt:{$gte:new Date(Date.now()-5*24*60*60*1000)}});res.json(jobs)}
export async function getRecommendedJobs(req,res){const jobs=await Job.find({postedAt:{$gte:new Date(Date.now()-5*24*60*60*1000)}});res.json(rankJobs(req.user.skills||[],jobs))}
export async function createJob(req,res){const job=await Job.create(req.body);res.status(201).json(job)}
export async function deleteJob(req,res){await Job.findByIdAndDelete(req.params.id);res.json({message:'Job deleted'})}
