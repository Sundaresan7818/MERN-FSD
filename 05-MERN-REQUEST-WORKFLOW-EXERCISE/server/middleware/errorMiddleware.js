module.exports = (err,req,res,next) => {
  if (res.headersSent) return next(err);
  if (err.name==="ValidationError" || err.name==="CastError" || err.code===11000) {
    const errors = err.name==="ValidationError" ? Object.values(err.errors).map(x=>x.message) : [err.code===11000?"Email already exists":"Invalid value"];
    return res.status(err.code===11000?409:400).json({success:false,message:err.code===11000?"Email already exists":"Validation failed",errors});
  }
  console.error(err);
  res.status(500).json({success:false,message:"Internal server error"});
};