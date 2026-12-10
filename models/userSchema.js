const mongoose=require('mongoose');
let userSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Mandatory"],
        minlength:[3,"Minimum 3 chars needed in this field"]
    },
    age:{
        type:Number,
        required:[true,"Age is Mandatory"],
        min:[16,"Age must be atleast 16"]
    },
    email:{
        type:String,
        unique:[true,"Email already Registered"],
        required:[true,"Email is Mandartory"]
    },
    password:{
        type:String,
        required:[true,"Password is Mandatory"],
        minlength:[8,"Minimum 8 chars needed in this field"]
    },
    height:{
        type:Number,
        required:[true,"Height is Mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight is Mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role is Mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})


let userModel=mongoose.model("users",userSchema);


module.exports=userModel;