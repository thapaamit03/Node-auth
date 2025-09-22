const express=require('express');
const connectToDB = require('./models/db');
const cors=require('cors');
const AuthRouter = require('./routes/AuthRouter');
const ProductRouter=require('./routes/Productrouter')
const app=express()
require('dotenv').config();

const PORT=process.env.PORT || 3000;

connectToDB()
app.use(express.json())
app.use(cors())

app.use('/auth',AuthRouter)
app.use('/products',ProductRouter)


app.get('/ping',(req,res)=>{
    res.send('PONG')
})



app.listen(PORT,()=>{
    console.log(`App is listening in ${PORT}`);

})