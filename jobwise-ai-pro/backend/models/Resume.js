import mongoose from 'mongoose';
const resumeSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},filename:String,text:String,skills:[String],education:[String],experience:[String],preferredRoles:[String],score:{type:Number,default:0}},{timestamps:true});
export default mongoose.model('Resume',resumeSchema);
