const app=require("./app")
const chalk=require("chalk")
const  {connectDB}=require("./config/connectDB")

connectDB()


const port =process.env.PORT || 5000

app.listen(port,()=>{
    console.log(chalk.bgBlue(`server is running at port ${port}`));
})

