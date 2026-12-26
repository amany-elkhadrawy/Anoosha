const yup = require("yup")
const addProduct = yup.object({
    name:yup.string().required('name is required').min(3,'name must be 3 chars or more').max(50,'name must be  below 50 chars or more'),
    price:yup.number().required('price is required').min(3,'name must be 3 chars or more').positive('price must be integer'),
    category:yup.string().required('category is required').oneOf(["clothes","electronics","sports"],'categories must be one of this values'),
    description:yup.string().required('description is required').min(10,"description must be 10 chars or more" ),
})


const editProduct = yup.object({
    name:yup.string().min(3,'name must be 3 chars or more').max(50,'name must be  below 50 chars or more'),
    price:yup.number().min(3,'name must be 3 chars or more').positive('price must be integer'),
    category:yup.string().oneOf(["clothes","electronics","sports"],'categories must be one of this values'),
    description:yup.string().min(10,"description must be 10 chars or more" ),
})


module.exports={addProduct,editProduct}