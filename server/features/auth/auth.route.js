const { upload } = require("../../config/cloudinary");
const auth = require("../../middlewares/authMiddleware");
const { signup, confirmEmail, resendOTP, login, getMe,forgetPassword,resetPassword} = require("./auth.controller");

const router = require("express").Router();

router.route("/signup").post(upload("users").single("image"), signup);
router.route("/confirm-email").post(confirmEmail);
router.route("/resend-otp").post(resendOTP);
router.route("/login").post(login);
router.route("/forget-password").post(forgetPassword);
router.route("/reset-password/:token").patch(resetPassword);
router.get("/me",auth,getMe)

module.exports = router;


