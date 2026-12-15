import dotenv from "dotenv";dotenv.config();
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../model/userSchema.js";
try{
 await connectDB();
 const email=process.env.ADMIN_EMAIL?.toLowerCase().trim();
 if(!email||!process.env.ADMIN_PASSWORD)throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first");
 const found=await User.findOne({email});
 if(found)console.log("Admin already exists:",email);
 else{const a=await User.create({name:process.env.ADMIN_NAME||"Bank Admin",email,password:process.env.ADMIN_PASSWORD,age:Number(process.env.ADMIN_AGE||30),role:"ADMIN"});console.log("Admin created:",a.email);}
}catch(e){console.error("Admin creation failed:",e.message);process.exitCode=1;}
finally{await mongoose.disconnect();}
