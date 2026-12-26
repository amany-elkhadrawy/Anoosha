const express = require("express");
const yup = require("yup");
const OrderController = require("./Order.controller");
const OrderService = require("./Order.service");
// these three requires follow your middlewares folder, change the export style if yours is different
const auth = require("../../middlewares/authMiddleware");
const restrictTo = require("../../middlewares/restrictTo");
const validate = require("../../middlewares/validate");

const router = express.Router();

const createOrderSchema = yup.object({
  items: yup
    .array()
    .of(
      yup.object({
        product: yup.string().required("product is required"),
        name: yup.string().required("name is required"),
        price: yup.number().min(0).required("price is required"),
        quantity: yup.number().min(1).required("quantity is required"),
        image: yup.string(),
      })
    )
    .min(1, "order must have at least one item")
    .required("items are required"),
  shippingAddress: yup
    .object({
      name: yup.string().required("name is required"),
      phone: yup.string().required("phone is required"),
      city: yup.string().required("city is required"),
      street: yup.string().required("street is required"),
      postalCode: yup.string(),
    })
    .required("shippingAddress is required"),
});

const updateStatusSchema = yup.object({
  status: yup.string().oneOf(OrderService.ORDER_STATUS).required("status is required"),
});

router.post("/", auth, validate(createOrderSchema), OrderController.createOrder);
router.get("/me", auth, OrderController.getMyOrders);
router.get("/", auth, restrictTo("admin"), OrderController.getAllOrders);
router.get("/:id", auth, OrderController.getOrderById);
router.patch("/:id/status", auth, restrictTo("admin"), validate(updateStatusSchema), OrderController.updateOrderStatus);

module.exports = router;
