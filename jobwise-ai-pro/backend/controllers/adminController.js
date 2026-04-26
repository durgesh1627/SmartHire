import User from '../models/User.js';import Job from '../models/Job.js';
export async function adminStats(req,res){const [users,jobs,activeJobs]=await Promise.all([User.countDocuments(),Job.countDocuments(),Job.countDocuments({postedAt:{$gte:new Date(Date.now()-5*24*60*60*1000)}})]);res.json({users,jobs,activeJobs,queuedAlerts:Math.round(activeJobs*.3)})}
export async function listUsers(req,res){res.json(await User.find().select('-password').sort('-createdAt'))}
