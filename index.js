const express=require('express');//Server module 
const mongoose=require('mongoose');//To connect the api endpoints and db
const bcrypt=require('bcrypt');//To hash the passwords
const jwt=require('jsonwebtoken');
const userModel=require('./Schemas/userSchema');
const foodModel=require('./Schemas/foodSchema');//importing to access the user defined module
const trackModel=require('./Schemas/trackSchema');
require('dotenv').config();
const helmet=require('helmet');
const limiter=require('express-rate-limit');
const cors=require("cors");

//Creating a Server
const app=express(); // Express function in express module will create a server 
app.use(express.json())//built-in middleware to get input from the users
app.use(helmet())
app.use(cors())
const rateLimit=limiter.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"Please try after 5 minutes"
})
app.use("/login",rateLimit)
app.use("/register",rateLimit)


//Middleware - provides security for the endpoints
function middleware(req,res,next)
{
    let auth=req.headers.authorization;
    let token=auth.split(" ")[1];
    if(!token)
    {
        res.status(401).send({"message":"Unauthorized User"})
    }
    else
    {
        jwt.verify(token,process.env.secret_key,(err,success)=>{
            if(success)
            {
                req.user=success;//gives all the info available in the payload
                console.log(success)
                next()
            }
            else{
                res.status(401).send({"message":"Invalid Token"})
            }
        })
    }
}

//Auth Middleware
function AuthMiddleware(req,res,next)
{
    if(req.user.role != "admin")
    {
        res.status(401).send("Only Admin is allowed")
    }
    else
    {
        next()
    }
}

//API Endpoints

//Register Endpoint
app.post('/register',(req,res)=>{
    let userCred=req.body
    try{
        bcrypt.hash(userCred.password,10,async(err,hashP)=>{
            if(hashP)
            {
                userCred.password=hashP;
                let data=await userModel.create(userCred)
                res.status(201).send({"message":"User Registered"})
            }
        })
    }
    catch(err)
    {
        console.log(err)
    }
    
})

//Login Endpoint
//post - gets the data from client and then performs the operation
app.post("/login",async(req,res)=>{
    let userCred=req.body;
    try
    {
        let data=await userModel.findOne({email:userCred.email})
        if(!data)//data will be there only if the email in the db and the entered email is right
        {
            res.send({"message":"User not found"})
        }
        else
        {
            bcrypt.compare(userCred.password,data.password,(err,success)=>{
                if(success)
                {
                    jwt.sign({id:data._id,role:data.role,email:data.email},process.env.secret_key,(err,token)=>{
                        if(token)
                        {
                            res.send({"message":"User Login success","Token":token})
                        }
                        else
                        {
                            res.send({"message":"Token Not Generated"})
                        }
                    })
                }
                else
                {
                    res.send("Incorrect password")
                }
            })
        }
    }
    catch(err)
    {
        console.log(err)
    }
    
})


//Foods Endpoint
app.get('/foods',middleware,async(req,res)=>{
    try
    {
        let data=await foodModel.find()
        res.send(data)
    }
    catch(err)
    {
        console.log(err)
    }
})

//Searching a Specific Food Item
app.get('/foods/:name',middleware,async(req,res)=>{
    let  userFood=req.params.name
    try
    {
        let data=await foodModel.find({name:{$regex:userFood,$options:'i'}})//i stands for ignoring case sensitivity
        if(!data)
        {
            res.status(404).send({"message":"Not Found"})
        }
        else{
            res.status(200).send(data)
        }
    }
    catch(err)
    {
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
})


//User adding Food Data into Track
app.post('/addfoodtrack',middleware,async(req,res)=>{
    let userData=req.body;
    try
    {
        let data=await trackModel.create(userData)
        res.status(201).send({"message":"Food Item Added to your Track"})
    }
    catch(err)
    {
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
})

app.post('/addfood',middleware,AuthMiddleware,async(req,res)=>{
    let userData=req.body;
    try{
        let data=await foodModel.create(userData)
        res.status(201).send("Food Added Successfully")
    }
    catch(err)
    {
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
})

//Tracking My Food I have Eaten
app.get("/mytrack/:id",middleware,async(req,res)=>{
    let id=req.params.id
    try
    {
        let data=await trackModel.find({userId:id})
        res.status(200).send(data)
    }
    catch(err)
    {
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
})

//Tracking My Food I ate on a particular date
app.get("/mytrack/:id/:date",middleware,async(req,res)=>{
    let id=req.params.id;
    let userdate=new Date(req.params.date)
    let stringDate=userdate.getDate()+"/"+(userdate.getMonth()+1)+"/"+userdate.getFullYear()
    try{
        let data=await trackModel.find({userId:id,date:stringDate}).populate('userId').populate('foodId')
        res.send(data)
    }
    catch(err)
    {
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
})

//Users Endpoint
app.get("/users",middleware,AuthMiddleware,async(req,res)=>{
    try{
        let data=await userModel.find();
        res.status(200).send(data)
    }
    catch(err)
    {
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
})

//Connecting to Database
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Connected to Database"))
.catch((err)=>console.log(err))



//Assigning a Port Number to run the Right Server
app.listen(process.env.port,()=>{
    console.log("Server is running on port 3000");
})
