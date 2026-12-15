import mongoose from "mongoose";
import Request from "../model/requestSchema.js";
const fail=(statusCode,message,details)=>{const e=new Error(message);e.statusCode=statusCode;if(details)e.details=details;throw e;};
const idCheck=id=>{if(!mongoose.Types.ObjectId.isValid(id))fail(400,"Invalid request id");};
const get=async id=>{idCheck(id);const r=await Request.findById(id);if(!r)fail(404,"Request not found");return r;};
const validate=data=>{
 const errors=[];
 if(!["HOME","PERSONAL","EDUCATION","VEHICLE"].includes(data.loanType))errors.push("Loan type must be HOME, PERSONAL, EDUCATION or VEHICLE");
 if(!Number.isFinite(Number(data.amount))||Number(data.amount)<10000||Number(data.amount)>10000000)errors.push("Amount must be between 10,000 and 10,000,000");
 if(!Number.isInteger(Number(data.tenureMonths))||Number(data.tenureMonths)<6||Number(data.tenureMonths)>360)errors.push("Tenure must be a whole number from 6 to 360");
 const p=String(data.purpose??"").trim();if(p.length<10||p.length>200)errors.push("Purpose must be 10 to 200 characters");
 if(errors.length)fail(400,"Validation failed",errors);
};
const pending=r=>{if(r.status!=="PENDING")fail(409,`Request is already ${r.status} and cannot be changed`);};
export async function createRequest(body,userId){
 const data={loanType:body.loanType,amount:body.amount,tenureMonths:body.tenureMonths,purpose:body.purpose};validate(data);
 return Request.create({...data,amount:Number(data.amount),tenureMonths:Number(data.tenureMonths),purpose:String(data.purpose).trim(),user:userId});
}
export const myRequests=id=>Request.find({user:id}).sort({createdAt:-1});
export const allRequests=()=>Request.find().populate("user","name email role").populate("reviewedBy","name email").sort({createdAt:-1});
export async function oneRequest(id,user){
 const r=await get(id);if(user.role!=="ADMIN"&&!r.user.equals(user._id))fail(403,"Access denied: you can only access your own requests");
 return Request.findById(id).populate("user","name email role").populate("reviewedBy","name email");
}
export async function editRequest(id,body,user){
 const r=await get(id);if(!r.user.equals(user._id))fail(403,"Access denied: only the owner can edit or cancel this request");pending(r);
 const keys=Object.keys(body||{});if(!keys.length)fail(400,"No fields provided to update");
 const allowed=["loanType","amount","tenureMonths","purpose"];
 if(keys.some(k=>!allowed.includes(k)))fail(400,"Only loanType, amount, tenureMonths and purpose can be edited");
 const next={loanType:body.loanType??r.loanType,amount:body.amount??r.amount,tenureMonths:body.tenureMonths??r.tenureMonths,purpose:body.purpose??r.purpose};validate(next);
 for(const k of keys)r[k]=k==="purpose"?String(body[k]).trim():body[k];await r.save();return r;
}
export async function cancelRequest(id,user){
 const r=await get(id);if(!r.user.equals(user._id))fail(403,"Access denied: only the owner can edit or cancel this request");pending(r);
 r.status="CANCELLED";await r.save();return r;
}
export async function decideRequest(id,body,admin){
 const r=await get(id);pending(r);
 if(!["APPROVED","REJECTED"].includes(body.status))fail(400,"Status must be APPROVED or REJECTED");
 const remarks=String(body.remarks||"").trim();
 if(body.status==="REJECTED"&&!remarks)fail(400,"Remarks are required when rejecting a request");
 if(remarks.length>300)fail(400,"Validation failed",["Remarks cannot exceed 300 characters"]);
 r.status=body.status;r.remarks=remarks;r.reviewedBy=admin._id;r.reviewedAt=new Date();await r.save();return r;
}
