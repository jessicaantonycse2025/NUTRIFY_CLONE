const mongoose=require('mongoose');

const connectDb=async()=>{
    try
    {
        let data=await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected tO Database")
    }
    catch(err)
    {
        console.log(err,"Failed to Connect with MongoDb")
    }
    
}

module.exports=connectDb;