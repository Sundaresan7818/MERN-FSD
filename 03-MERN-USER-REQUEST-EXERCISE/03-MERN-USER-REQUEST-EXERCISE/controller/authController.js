import {registerUser,authenticateUser} from "../service/authServices.js";
import generateToken from "../utils/generateToken.js";
const opts=()=>({httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",maxAge:86400000});
export const register=async(req,res,next)=>{try{
 const {name,email,password,age}=req.body;
 if(!name||!email||!password||age===undefined)return res.status(400).json({success:false,message:"All fields are required"});
 const u=await registerUser({name,email,password,age});
 res.status(201).json({success:true,message:"User registered successfully",data:{_id:u._id,name:u.name,email:u.email,age:u.age,role:u.role}});
}catch(e){next(e);}};
export const login=async(req,res,next)=>{try{
 const {email,password}=req.body;
 if(!email||!password)return res.status(400).json({success:false,message:"Email and password are required"});
 const u=await authenticateUser(email,password);res.cookie("token",generateToken(u._id),opts());
 res.status(200).json({success:true,message:"Login successful",data:{_id:u._id,name:u.name,email:u.email,age:u.age,role:u.role}});
}catch(e){next(e);}};
export const logout=(req,res)=>{res.clearCookie("token",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict"});res.status(200).json({success:true,message:"Logged out successfully"});};
export const me=(req,res)=>{const {_id,name,email,age,role}=req.user;res.status(200).json({success:true,message:"Current user fetched successfully",data:{_id,name,email,age,role}});};
