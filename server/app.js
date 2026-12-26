require("dotenv").config()
const express=require("express")
const morgan= require("morgan")
const helmet =require("helmet")
const cors =require("cors")
const rateLimiter=require("express-rate-limit")
const path=require("path")
const app=express()
app.set("trust proxy", 1)
const productRouter=require("./features/products/products.route")
const userRouter=require("./features/users/Users.routes")
const authRouter=require("./features/auth/auth.route")
const globalError = require("./middlewares/globalError")

app.use(express.static(path.join(__dirname,"public")))
app.use(express.json({limit:"10kb"}))
app.use(morgan("dev"))
app.use(helmet())
app.use(rateLimiter({
    windowMs :15 * 60 * 1000,
    limit:100,
    message:{
        success:false,
        message:`Too many requests, please try again later`
    }
}))


// the client origin(s) allowed to call this API, comma separated
const allowedOrigins = (process.env.CLIENT_URL || process.env.FRONTEND_LINK || "*")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)

app.use(cors({
    origin: allowedOrigins.includes("*") ? "*" : allowedOrigins
}))


app.set("query parser","extended")

app.get("/",(req,res)=>{
    res.status(200).send();
})


app.use("/products",productRouter)
const orderRouter = require("./features/orders/Order.routes");
const statsRouter = require("./features/stats/Stats.routes");

app.use("/orders", orderRouter);
app.use("/stats", statsRouter);
app.use("/users",userRouter)
app.use("/auth",authRouter)

app.use((req,res)=>{
    res.status(404).sendFile(path.join(__dirname,"public","error.html"));
})

app.use(globalError)
module.exports=app
