const foodModel=require('../models/foodSchema');


const Foods=async(req,res)=>{
    try
    {
        let data=await foodModel.find()
        res.send(data)
    }
    catch(err)
    {
        console.log(err)
    }
}

const Search=async(req,res)=>{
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
}

let AddNewFood=async(req,res)=>{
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
}

module.exports={Foods,Search,AddNewFood};