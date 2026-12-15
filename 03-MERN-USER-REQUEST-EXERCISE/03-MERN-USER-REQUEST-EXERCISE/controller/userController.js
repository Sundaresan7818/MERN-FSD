import {listUsers,findUser,requestsForUser,removeUser} from "../service/userServices.js";
export const getUsers=async(req,res,next)=>{try{const data=await listUsers();res.json({success:true,message:"Users fetched successfully",count:data.length,data});}catch(e){next(e);}};
export const getUser=async(req,res,next)=>{try{const data=await findUser(req.params.id);res.json({success:true,message:"User fetched successfully",data});}catch(e){next(e);}};
export const getUserRequests=async(req,res,next)=>{try{const data=await requestsForUser(req.params.id);res.json({success:true,message:"Requests fetched successfully",count:data.length,data});}catch(e){next(e);}};
export const deleteUser=async(req,res,next)=>{try{const deletedRequests=await removeUser(req.params.id);res.json({success:true,message:"User and their requests deleted successfully",deletedRequests});}catch(e){next(e);}};
