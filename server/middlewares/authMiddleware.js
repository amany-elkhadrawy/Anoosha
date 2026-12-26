const AppError = require("../utils/AppError")
const { promisify } = require("util")
const jwt = require("jsonwebtoken")
const User = require("../features/users/Users.model")
const jwtVerify = promisify(jwt.verify)

const auth = async (req, res, next) => {
    // Bearer token
    if (req.headers.authorization) {
        if (!req.headers.authorization.startsWith("Bearer"))
            throw new AppError(401, "Invalid token please login again !")
        const token = req.headers.authorization.split(" ")[1]
        const payload = await jwtVerify(token, process.env.SECRET_KEY)
        const user = await User.findById(payload._id)
        if (!user) throw new AppError(404, "user not found")
        req.user = user
        next()
    } else {
        throw new AppError(401, "You are not authenticated please login")
    }
}

module.exports = auth