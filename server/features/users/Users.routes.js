const { upload } = require("../../config/cloudinary");
const auth = require("../../middlewares/authMiddleware");
const restrictTo = require("../../middlewares/restrictTo");
const {
    getAllUsers,
    getOneUser,
    getDeletedUsers,
    updateUser,
    softDelete,
    deleteUser,
} = require("./Users.controller");

const router = require("express").Router();

// every route in this file is for admins only
router.use(auth, restrictTo("admin"));

router.route("/").get(getAllUsers);
router.route("/deleted-users").get(getDeletedUsers);
router.route("/:id").get(getOneUser).patch(
    upload("users").single("image"),
    updateUser
).delete(deleteUser);
router.route("/:id/soft-delete").patch(softDelete);

module.exports = router;

