const ProductsServices = require("./products.service")

exports.getAllProducts=async (req,res)=>{
     console.log(req.query);
    
    const {products,productsCount}=await ProductsServices.getAllPorducts(req.query)
    res.status(200).json({
        sucess:true,
        productsCount,
        results:products.length,
        data:products
    })
}




exports.getDeletedProducts=async (req,res)=>{
    const products=await ProductsServices.getDeletedProducts()
    res.status(200).json({
        sucess:true,
        productsCount:products.length,
        data:products
    })
}





exports.getStates=async (req,res)=>{
    const states=await ProductsServices.getStates()
    res.status(200).json({
        sucess:true,
        data:states
    })
}





exports.getOneProduct=async (req,res)=>{
    const product=await ProductsServices.getOneProduct(req.params.id)
    res.status(200).json({
        sucess:true,
        data:product
    })
}






exports.createProduct=async (req,res)=>{
    req.body.image = req.file?.path;
    const product=await ProductsServices.createProduct(req.body,req.file)
    res.status(201).json({
        sucess:true,
        message:"product is created sucessfully",
        data:product
    })
}




exports.updateProduct=async (req,res)=>{
    const product=await ProductsServices.updateProduct(req.params.id,req.body,req.file)
    res.status(200).json({
        sucess:true,
        message:"product is updated sucessfully",
        data:product
    })
}



exports.softDelete=async (req,res)=>{
    const product=await ProductsServices.softDelete(req.params.id)
    res.status(200).json({
        sucess:true,
        message:"product is deleted sucessfully",
        data:product
    })
}



exports.deleteProduct=async (req,res)=>{
    const product=await ProductsServices.deleteProduct(req.params.id)
    res.status(204).send()
}



