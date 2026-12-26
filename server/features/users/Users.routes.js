const { upload } = require("../../config/cloudinary");
const {
    getAllUsers,
    getOneUser,
    getDeletedUsers,
    updateUser,
    softDelete,
    deleteUser,
} = require("./Users.controller");

const router = require("express").Router();

router.route("/").get(getAllUsers);
router.route("/deleted-users").get(getDeletedUsers);
router.route("/:id").get(getOneUser).patch(
    upload("users").single("image"),
    updateUser
).delete(deleteUser);
router.route("/:id/soft-delete").patch(softDelete);

module.exports = router;

