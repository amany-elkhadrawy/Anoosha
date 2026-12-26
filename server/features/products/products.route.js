const { upload } = require("../../config/cloudinary")
const productImages = require("../../middlewares/productImages")
const auth = require("../../middlewares/authMiddleware")
const restrictTo = require("../../middlewares/restrictTo")
const validate = require("../../middlewares/validate")
const { addProduct, editProduct } = require("../../validations/productValidations")
const { getAllProducts, getStates, getOneProduct, getDeletedProducts, createProduct, updateProduct,softDelete ,deleteProduct} = require("./products.controller")

const router=require("express").Router()


router.route("/").get(getAllProducts).post(
    auth,restrictTo("admin"),
    upload("products").fields([{ name: "image", maxCount: 1 }, { name: "images", maxCount: 5 }]),
    validate(addProduct),productImages,createProduct)
router.route("/deleted-products").get(auth,restrictTo("admin"),getDeletedProducts)
router.route("/get-states").get(getStates)
router.route("/:id").get(auth,restrictTo("admin","user"),getOneProduct).patch(
    auth,restrictTo("admin"),
    upload("products").fields([{ name: "image", maxCount: 1 }, { name: "images", maxCount: 5 }]),
    validate(editProduct),productImages,updateProduct).delete(auth,restrictTo("admin"),deleteProduct)
router.route("/:id/soft-delete").patch(auth,restrictTo("admin"),softDelete)



module.exports=router
