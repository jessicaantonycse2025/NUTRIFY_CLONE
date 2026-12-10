const trackModel=require('../models/trackSchema');

const addFoodTrack=async(req,res)=>{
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
}

const myTrack=async(req,res)=>{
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
}

const myTrackDate=async(req,res)=>{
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
}

module.exports={addFoodTrack,myTrack,myTrackDate};