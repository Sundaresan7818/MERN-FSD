import User from "../model/userSchema.js";
export async function registerUser(data){
 const email=String(data.email).toLowerCase().trim();
 if(await User.findOne({email})){const e=new Error("Email already exists");e.statusCode=409;throw e;}
 return User.create({...data,email,role:"USER"});
}
export async function authenticateUser(email,password){
 const user=await User.findOne({email:String(email).toLowerCase().trim()}).select("+password");
 if(!user){const e=new Error("User not found with this email");e.statusCode=404;throw e;}
 if(!(await user.comparePassword(password))){const e=new Error("Incorrect password");e.statusCode=401;throw e;}
 user.password=undefined;return user;
}
