const jwt=require('jsonwebtoken');

const middleware=(req,res,next)=>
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

const adminMiddleware=(req,res,next)=>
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


module.exports={middleware,adminMiddleware};