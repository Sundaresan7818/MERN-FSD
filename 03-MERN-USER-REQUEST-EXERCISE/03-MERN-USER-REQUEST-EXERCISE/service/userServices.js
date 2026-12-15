import mongoose from "mongoose";
import User from "../model/userSchema.js";
import Request from "../model/requestSchema.js";
const bad=(statusCode,message)=>{const e=new Error(message);e.statusCode=statusCode;throw e;};
export const listUsers=()=>User.find().select("-password").sort({createdAt:-1});
export async function findUser(id){
 if(!mongoose.Types.ObjectId.isValid(id))bad(400,"Invalid user id");
 const u=await User.findById(id).select("-password");if(!u)bad(404,"User not found");return u;
}
export async function requestsForUser(id){const u=await findUser(id);return Request.find({user:u._id}).sort({createdAt:-1});}
export async function removeUser(id){
 const u=await findUser(id);if(u.role==="ADMIN")bad(403,"ADMIN account cannot be deleted");
 const result=await Request.deleteMany({user:u._id});await User.deleteOne({_id:u._id});return result.deletedCount;
}
