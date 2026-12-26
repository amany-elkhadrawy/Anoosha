const mongoose=require("mongoose")
const slugify=require("slugify")
const productsSchema=new mongoose.Schema({
    slug:{
        type:String
    },
    name:{
        type:String,
        required:[true,"name is required"],
        unique:true,
        minLength:[3,"name must be 3 chars or more"],
        maxLength:[50,"name muat be blew 50 char"]
    },
    price:{
        type:Number,
        required:[true,"price is required"],
        min:[1,"price must be positive value"],
    },
    image: {
        url: {
            type: String,
            required: [true, "image is required"],
        },
        public_id: {
            type: String,
            required: [true, "image public id is required"],
        },
    },
    images: [{
        url: String,
        public_id: String,
    }],
    category: {
        type: String,
        required: [true, "category is required"],
        enum: ["clothes", "sports", "accessories", "home", "beauty"],
    },
    description:{
        type:String,
        required:[true,"description is required"],
        minLength:[10,"description must be 3 chars or more"],
    },
    isDeleted:{
        type:Boolean,
        default:false ,
        select:false
    },
    DeletedAt:{
        type: Date,
    }
},{
    timestamps:true,
    versionKey:false
})

productsSchema.pre(/^find/,function(){
    const filter=this.getFilter()
    if(filter.isDeleted ===undefined){
        filter.isDeleted=false
    }
})

productsSchema.pre("save", function (next) {
    if (this.isModified("name")) {
        this.slug = slugify(this.name, { lower: true });
    }
});



productsSchema.pre("findOneAndUpdate",function(){
    const update= this.getUpdate()
    const name =update?.name ?? update?.$set?.name
    if(name)this.set ({slug:slugify(name,{lower:true})})
})

const products=mongoose.model("product",productsSchema)
module.exports=products

