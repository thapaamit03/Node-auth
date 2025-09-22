const jwt=require('jsonwebtoken')

const authentication=(req,res,next)=>{
    const auth=req.headers['authorization'];
    if(!auth){
        return res.status(401).json({
            message:"unauthirized,JWT token is required",
            success:false
        })
    }
    try{
        const decoded=jwt.verify(auth,process.env.JWT_SECRET);
        req.user=decoded;
        next()
    }catch(e){
        return res.status(401).json({
            message:"unauthorized,JWT token wrong or expired",
            success:false
        })
    }

}

module.exports=authentication