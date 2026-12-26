const { cloudinary } = require("../../config/cloudinary");
const ApiFeature = require("../../utils/ApiFeature");
const Apperror = require("../../utils/AppError");
const cleanUpImage = require("../../utils/cleanUpImage");
const products = require("./products.model");
const Products = require("./products.model");

class ProductsServices{

    static allowFields(obj,...fields){
        const newObj={}
        fields.forEach(f=>newObj[f] =obj[f])
        return newObj
    }


    static async getAllPorducts(query){
        const features = new ApiFeature(Products.find(),query).filter().sort().fields().search().pagination()
        const products=await features.query;
        const productsCount =await Products.countDocuments({isDeleted:false,...features.filterQuery,...features.searchQuery})
        return {products,productsCount}
    }

    static async getDeletedProducts(){
        const products=await Products.find({isDeleted:true})
        return products
    }

    static async getStates(){
        const states=await Products.aggregate([
            {$match:{isDeleted:false}},
            {$sort:{price:-1}},
            {$group:{
                _id:"$category",
                productCount:{$sum:1},
                minPrice:{$min:"$price"},
                maxPrice:{$max:"$price"},
                avgPrice:{$avg:"$price"},
                mostExpensiveProduct:{$first : "$$ROOT"}
            }},{$project:{_id:0,category:"$_id",productCount:1,minPrice:1,maxPrice:1,mostExpensiveProduct:1}}

        ])
        return states
    }

     static async getOneProduct(id){
        const product=await Products.findById(id)
        if (!product)throw new Apperror(404,`No products found with is ${id}`)
        return product   
    }


    static async createProduct(body, file) {
    const productData = this.allowFields(body, "name", "price", "category", "description", "images")
    if (file) {
        productData.image = { url: file.path, public_id: file.filename }
    }
    const product = await products.create(productData)
    product.isDeleted = undefined
    return product;
}


static async updateProduct(id,body,file){
        const findProduct = await Products.findById(id)
        if(!findProduct) throw new Apperror(404,`No Product Found with this id ${id}`)
        const productData=this.allowFields(body, "name", "price", "category", "description", "images")
        if(!file)return await products.findByIdAndUpdate(id , productData,{returnDocument:"after",runValidators:true})
       try {
         const old_public_id=findProduct.image.public_id
        productData.image={url:file.path,public_id:file.filename}
        const product=await products.findByIdAndUpdate(id , productData,{returnDocument:"after",runValidators:true})
        if(old_public_id){
            try {
                await cloudinary.uploader.destroy(old_public_id)
            } catch (error) {
                console.log(`Can't delete old image :${error}`);
            }
        }
        return product;
       } catch (error) {
        await cleanUpImage({file})
        console.log(`Can't delete new image :${error}`);
        throw error
       }
}





static async softDelete(id){
        const product=await products.findByIdAndUpdate(id ,{isDeleted:true},{returnDocument:"afetr"}).select("+isDeleted")
       if(!product) throw new Apperror(404,`No Product Found with this id ${id}`)
        return product;
}




static async deleteProduct(id){
        const findProduct = await products.findById(id)
        if(!findProduct) throw new Apperror(404,`No Product Found with this id ${id}`)
        await products.findByIdAndDelete(id)
        if(findProduct.image.public_id){
            await cloudinary.uploader.destroy(findProduct.image.public_id)
        }
       
}

}




module.exports=ProductsServices