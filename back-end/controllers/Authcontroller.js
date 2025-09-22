const UserModel=require('../models/User')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

const signup=async(req,res)=>{
    try{
        const{name,email,password}=req.body;

        const existingUser=await UserModel.findOne({email});
        console.log("Found existing user:", existingUser);
        if(existingUser){
            return res.status(409).json({
                message:"user already exists",
                success:false
            })
        }
        
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=new UserModel({
            name,
            email,
            password:hashedPassword
        })
        await newUser.save();
        res.status(200).json({
            message:"Signup successfully",
            success:true
        })
    }catch(e){
        console.log("Signup Error:",e);
        
        res.status(500).json({
            message:"please provide your info",
            success:false
        })
    }
}

const login=async(req,res)=>{
    try{
        const{email,password}=req.body;

        const user=await UserModel.findOne({email});

        if(!user){
            return res.status(404).json({
                message:"User not found",
                success:false
            })
        }
        
        const isPasswordMatch=await bcrypt.compare(password,user.password)

        if(!isPasswordMatch){
           return res.status(403).json({
                message:"Incorrect password",
                success:false
            })
        }
        const jwtToken=jwt.sign({email:user.email,_id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:'15m'}
        )
       
        res.status(200).json({
            message:"Login successfully",
            success:true,
            jwtToken,
            email,
            name:user.name

        })
    }catch(e){
        res.status(500).json({
            message:"Internal Server error",
            success:false
        })
    }
}

module.exports={signup,
    login}