const express=require('express');
const helmet=require('helmet');
const cors=require('cors');
//getting route configs
const userRoutes=require('./routes/userRoutes');
const trackRoutes=require('./routes/trackRoutes');
const foodRoutes=require('./routes/foodRoutes');

//creating server
const app=express()
//applying middlewares and security to all routes
app.use(express.json());
app.use(helmet());
app.use(cors());

//Routes

app.use("/api/users",userRoutes);
app.use("/api/tracks",trackRoutes);
app.use("/api/foods/",foodRoutes);

module.exports=app;
