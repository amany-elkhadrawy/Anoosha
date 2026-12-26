const Apperror = require("../utils/AppError")
const cleanUpImage = require("../utils/cleanUpImage")

const globalError=async (err,req,res,next) =>{

   try {
    await cleanUpImage(req)
    
   } catch (error) {
    console.log(`Cloudinary error : ${error}`);
   }
   
    

    let error=err
   
     if (error.kind == "ObjectId") error = new Apperror(400,`This id  ${error.value} not valid mongo id it must be 24 char`)
     if(error.code == 11000){
        const message=`Duplicated in field ${Object.entries(error.keyValue)[0][0]} and it's value is ${Object.entries(error.keyValue)[0][1]}`
        error=new Apperror(400,message)
     }
     if(error.name === "ValidationError"){
        const message = Object.values(error.errors).map(err => err.message).join(", ")
        error = new Apperror(400,message)
     }

     if(error.name == "TokenExpiredError") error = new Apperror(401,`Token Expired,please login again!`)
     if(error.name == "JsonWebTokenError") error = new Apperror(401,`Token Invalid,please login again!`) 
    if(process.env.ENVIRONMENT == "development"){
        res.status(error.status || 500).json({
        success:false,
        message:error.message || "something went wrong",
        stack:error.stack
    })
    }else{
        res.status(error.status || 500).json({
        success:false,
        message:error.message || "something went wrong"
    })
    }
}

module.exports=globalError