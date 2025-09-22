const mongoose=require('mongoose')
require('dotenv').config()

const mongo_url=process.env.MONGO_CONN;

const connectToDB=async()=>{
    try{
        await mongoose.connect(mongo_url);
        console.log("Database connected successfully")
    }catch(e){
        console.log("Connection error",e.message);
        
    }

}
module.exports=connectToDB