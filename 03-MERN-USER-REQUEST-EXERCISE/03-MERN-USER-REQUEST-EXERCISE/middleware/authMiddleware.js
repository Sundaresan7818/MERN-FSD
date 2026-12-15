import jwt from "jsonwebtoken";
import User from "../model/userSchema.js";
export const protect=async(req,res,next)=>{
 try{
  const token=req.cookies?.token;
  if(!token)return res.status(401).json({success:false,message:"Not authorized, please login"});
  let payload;
  try{payload=jwt.verify(token,process.env.JWT_SECRET);}
  catch{return res.status(401).json({success:false,message:"Invalid or expired token"});}
  const user=await User.findById(payload.id);
  if(!user)return res.status(401).json({success:false,message:"User no longer exists"});
  req.user=user; next();
 }catch(e){next(e);}
};
export const authorizeRoles=(...roles)=>(req,res,next)=>{
 if(!req.user||!roles.includes(req.user.role)){
  const role=roles.length===1?roles[0]:roles.join(" or ");
  return res.status(403).json({success:false,message:`Access denied: ${role} role required`});
 }
 next();
};
