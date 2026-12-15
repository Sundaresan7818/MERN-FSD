import * as S from "../service/requestServices.js";
export const create=async(req,res,next)=>{try{const data=await S.createRequest(req.body,req.user._id);res.status(201).json({success:true,message:"Request created successfully",data});}catch(e){next(e);}};
export const mine=async(req,res,next)=>{try{const data=await S.myRequests(req.user._id);res.json({success:true,message:"Requests fetched successfully",count:data.length,data});}catch(e){next(e);}};
export const all=async(req,res,next)=>{try{const data=await S.allRequests();res.json({success:true,message:"Requests fetched successfully",count:data.length,data});}catch(e){next(e);}};
export const one=async(req,res,next)=>{try{const data=await S.oneRequest(req.params.id,req.user);res.json({success:true,message:"Request fetched successfully",data});}catch(e){next(e);}};
export const edit=async(req,res,next)=>{try{const data=await S.editRequest(req.params.id,req.body,req.user);res.json({success:true,message:"Request updated successfully",data});}catch(e){next(e);}};
export const cancel=async(req,res,next)=>{try{const data=await S.cancelRequest(req.params.id,req.user);res.json({success:true,message:"Request cancelled successfully",data});}catch(e){next(e);}};
export const decide=async(req,res,next)=>{try{const data=await S.decideRequest(req.params.id,req.body,req.user);res.json({success:true,message:data.status==="APPROVED"?"Request approved successfully":"Request rejected successfully",data});}catch(e){next(e);}};
