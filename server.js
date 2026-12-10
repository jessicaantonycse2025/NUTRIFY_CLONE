//responsible to run your server and assiugn the port number to your server 

const app=require('./app');
const connectDb=require('./config/db');
require('dotenv').config();

const startServer = ()=>{
    connectDb();
    app.listen(process.env.PORT,()=>{
        console.log('Server is Running on Port 3000')
    })
}

startServer()