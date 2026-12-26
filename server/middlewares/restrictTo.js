const AppError = require("../utils/AppError")

const restrictTo = (...roles) => async (req, res, next) => {
    if (roles.includes(req.user.role)) {
        next()
    } else {
        throw new AppError(403, "This route is protected for admins only")
    }
}



module.exports = restrictTo