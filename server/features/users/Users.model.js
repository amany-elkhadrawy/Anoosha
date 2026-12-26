const { default: mongoose } = require("mongoose");
const slugify =require("slugify")
const bcrypt = require("bcryptjs")
const jwt =require("jsonwebtoken")
const {promisify} = require("util")
const jwtSign = promisify(jwt.sign)
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        minLength:3,
        maxLength:30
    },
    slug:{
        type:String,
        lowercase:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:true,
        minLength:6,
        select:false
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    },
    image:{
        url:{
            type:String,
        },
        public_id:{
            type:String,
        }
    },
    isDeleted:{
        type:Boolean,
        default:false,
        select:false,
    },
    confirmOTP:{
        type:String,
    },
    confirmOTPExpired:{
        type:Date
    },
    isConfirmed:{
        type:Boolean,
        default:false
    },
    resetToken:{
        type:String,
    },
    resetTokenExpired:{
        type:Date
    }
},{
    timestamps:true,
    versionKey:false,
    toJSON:{
        transform:(doc,ret)=>{
            delete ret.isDeleted
            delete ret.password
            delete ret.confirmOTP
            delete ret.confirmOTPExpired
            delete ret.resetToken
            delete ret.resetTokenExpired
            return ret
        }
    }
})



userSchema.pre(/^find/,function(){
    const filter = this.getFilter()
    if(filter.isDeleted === undefined)
        filter.isDeleted =false
})

userSchema.pre("save", async function(){
    const name= this .isModified("name")
    if(name) this.slug=slugify(this.name,{lower:true})
    if(this.isModified("password"))
        this.password = await bcrypt.hash(this.password,+process.env.SALT_ROUNDS)
})


userSchema.pre("findOneAndUpdate",function(){
    const update= this.getUpdate()
    const name=update?.name ?? update.$set?.name
    if(name) this.set("slug",slugify(this.name,{lower:true}))
})


userSchema.methods.comparePassword = async function (credentialPassword){
    return await bcrypt.compare(credentialPassword,this.password)
}

userSchema.methods.generateToken = async function () {
    return jwt.sign(
        { _id: this._id, role: this.role },
        process.env.SECRET_KEY,
        { expiresIn: "7d" }
    )
}
const User =mongoose.model("User",userSchema)

module.exports=User
