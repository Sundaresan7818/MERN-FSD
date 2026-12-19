const User = require("../model/userSchema");
const token = require("../utils/generateToken");
const cookieOptions = () => ({httpOnly:true,sameSite:"strict",secure:process.env.NODE_ENV==="production",maxAge:86400000});
exports.register = async (req,res,next) => {
 try {
  const {name,email,password,age}=req.body;
  if(!name||!email||!password||age===undefined) return res.status(400).json({success:false,message:"All fields are required"});
  if(await User.findOne({email:email.toLowerCase()})) return res.status(409).json({success:false,message:"Email already exists"});
  const user=await User.create({name,email,password,age});
  res.status(201).json({success:true,message:"User registered successfully",data:{id:user._id,name:user.name,email:user.email,age:user.age,role:user.role}});
 } catch(e){next(e);}
};
exports.login = async (req,res,next) => {
 try {
  const {email,password}=req.body;
  if(!email||!password) return res.status(400).json({success:false,message:"Email and password are required"});
  const user=await User.findOne({email:email.toLowerCase()}).select("+password");
  if(!user) return res.status(404).json({success:false,message:"User not found with this email"});
  if(!(await user.comparePassword(password))) return res.status(401).json({success:false,message:"Incorrect password"});
  res.cookie("token",token(user._id),cookieOptions());
  res.json({success:true,message:"Login successful",data:{id:user._id,name:user.name,email:user.email,age:user.age,role:user.role}});
 } catch(e){next(e);}
};
exports.logout=(req,res)=>{res.clearCookie("token",{httpOnly:true,sameSite:"strict",secure:process.env.NODE_ENV==="production"});res.json({success:true,message:"Logged out successfully"});};
exports.me=(req,res)=>res.json({success:true,message:"Profile fetched successfully",data:{id:req.user._id,name:req.user.name,email:req.user.email,age:req.user.age,role:req.user.role}});
