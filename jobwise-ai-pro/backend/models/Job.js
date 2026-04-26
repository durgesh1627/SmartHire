import mongoose from 'mongoose';
const jobSchema=new mongoose.Schema({title:String,company:String,location:String,type:String,description:String,skills:[String],openings:Number,applicants:Number,isMNC:Boolean,source:String,postedAt:Date,expiresAt:Date,salary:String},{timestamps:true});
export default mongoose.model('Job',jobSchema);
