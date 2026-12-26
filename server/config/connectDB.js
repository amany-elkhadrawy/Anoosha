const mongoose = require("mongoose")
mongoose.set("sanitizeFilter",true)
const connectDB=async ()=>{
    try {
        const con=await mongoose.connect(process.env.DATABASE_URL)
        console.log(`Databaseis connected successfully at ${con.connection.name}`);
        
    } catch (error) {
        console.log("DB error:", error.message);
    }
}

exports.connectDB=connectDB
