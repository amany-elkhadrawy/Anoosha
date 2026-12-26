


const Authservice = require("./auth.services");

exports.signup = async (req, res,next) => {
    const user = await Authservice.signup(req.body, req.file);
    res.status(201).json({
        sucess: true,
        message: "user is signed up sucessfully",
        data: user,
    });
};






exports.confirmEmail = async (req, res) => {
    const message = await Authservice.confirmEmail(req.body);
    res.status(200).json({
        sucess: true,
        message
    });
};




exports.resendOTP = async (req, res) => {
    const message = await Authservice.resendOTP(req.body);
    res.status(200).json({
        sucess: true,
        message
    });
};



exports.login = async (req, res) => {
    const token = await Authservice.login(req.body);
    res.status(200).json({
        sucess: true,
        message: "user is logged in sucessfully",
        data: token,
    });
};


exports.getMe = async (req, res) => {
    const user = await Authservice.getMe(req.user._id);
    res.status(200).json({
        sucess: true,
        data: user,
    });
};


exports.forgetPassword = async (req, res) => {
    const message = await Authservice.forgetPassword(req.body);
    res.status(200).json({
        sucess: true,
        message,
    });
};




exports.resetPassword = async (req, res, next) => {
    const message = await Authservice.resetPassword(req);
    res.status(200).json({
        success: true,
        message,
    });
};




