const mongoose=require('mongoose');
let foodScehma=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Mandatory"],
        minlength:[3,"Minimum 3 chars needed"]
    },
    category:{
        type:String,
        required:[true,"Category is Mandatory"],
        enum:["Fruits","Indian Dishes","Grains"]
    },
    image:{
        type:String,
        required:[true,"Image is Mandatory"]
    },
    servingSize:{
        type:Number,
        required:[true,"Serving Size is Mandatory"],
        default:"100"
    },
    servingUnit:{
        type:String,
        required:[true,"Serving Unit is Mandatory"],
        default:"g"
    },
    calories:{
        type:Number,
        required:[true,"Calorie is Mandatory"]
    },
    protein:{
        type:Number,
        required:[true,"Protein is Mandatory"]
    },
    carbs:{
        type:Number,
        required:[true,"Carbs is Mandatory"]
    },
    fats:{
        type:Number,
        required:[true,"Fats is Mandatory"]
    },
    fiber:{
        type:Number,
        required:[true,"Fiber is Mandatory"]
    },
    sugar:{
        type:Number,
        required:[true,"Sugar is Mandatory"]
    },
    saturatedFat:{
        type:Number,
        required:[true,"SaturatedFat is Mandatory"]
    },
    cholesterol:{
        type:Number,
        required:[true,"Cholesterol is Mandatory"]
    },
    sodium:{
        type:Number,
        required:[true,"Sodium is Mandatory"]
    },
    potassium:{
        type:Number,
        required:[true,"Potassium is Mandatory"]
    },
    vitaminC:{
        type:Number,
        required:[true,"VitaminC is Mandatory"]
    },
    calcium:{
        type:Number,
        required:[true,"Calcium is Mandatory"]
    },
    iron:{
        type:Number,
        required:[true,"Iron is Mandatory"]
    },
    foodType:{
        type:String,
        required:[true,"Food type is Mandatory"],
        enum:["Vegetarian","Non-Vegetarian"]
    }
},{timestamps:true})

let foodModel=mongoose.model("foods",foodScehma);

module.exports=foodModel;