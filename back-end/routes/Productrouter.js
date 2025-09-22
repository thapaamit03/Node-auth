const authentication = require('../middleware/Auth')

const router=require('express').Router()

router.get('/',authentication,(req,res)=>{
    console.log("--logged in user details",req.user);
    
    res.status(200).json([
        {
         name:"mobile",
         price:100000
        },
         {
         name:"Tv",
         price:900000
        },
    ]) 
})

module.exports=router