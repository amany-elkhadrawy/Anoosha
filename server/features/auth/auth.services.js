const Apperror = require("../../utils/AppError")
const User = require("../users/Users.model")
const {customAlphabet}=require("nanoid")
const bcrypt =require("bcryptjs")
const sendEmail = require("../../utils/sendEmail")
const crypto =require("crypto")

// Emails are compared by value, so a stray space or capital must not lock a user out.
const normaliseEmail = (email) => String(email || "").trim().toLowerCase()
class Authservice {
    static async signup(body,file){
        const {name,password}=body
        const email = normaliseEmail(body.email)
        //check if email exit
        const findUser = await User.findOne({email})
        if(findUser) throw new Apperror(409,`This email is already exists`)
        //generate OTP
        const OTP = customAlphabet("0123456789",6)()
        //hash password
        const confirmOTP=await bcrypt.hash(OTP,+process.env.SALT_ROUNDS)
        const confirmOTPExpired = new Date(Date.now()+10*60*1000)
        //save user
        const user = await User.create({name,email,password,confirmOTP,confirmOTPExpired})
        //send OTP to user
        await sendEmail(user.email,"Your Anoosha verification code",user.name,OTP)
        return user
    }



   
    

    static async confirmEmail(body) {
        const { confirmOTP } = body;
        const email = normaliseEmail(body.email);
        //check if email exists
        const user = await User.findOne({ email });
        if (!user) throw new Apperror(404, `No user found with this email`);
        //check if email is confirmed
        if (user.isConfirmed) throw new Apperror(400, `This email is already confirmed`);
        //compare otp match hash
        if (!user.confirmOTP || !user.confirmOTPExpired) {
            throw new Apperror(400, `No OTP found, please sign up again`);
        }

        if (user.confirmOTPExpired < new Date()) {
            throw new Apperror(400, `OTP is expired`);
        }
        
        const isMatch = await bcrypt.compare(confirmOTP, user.confirmOTP);
        if (!isMatch) throw new Apperror(400, `Invalid OTP`);

        user.isConfirmed = true;
        user.confirmOTP = undefined;
        user.confirmOTPExpired = undefined;
        await user.save();

        return `User is confirmed please login`;
    }


    static async resendOTP(body) {
        const email = normaliseEmail(body.email);

        const user = await User.findOne({ email });
        if (!user) throw new Apperror(404, `No user found with this email`);

        if (user.isConfirmed) throw new Apperror(400, `This email is already confirmed`);

        const OTP = customAlphabet("0123456789", 6)();
        user.confirmOTP = await bcrypt.hash(OTP, +process.env.SALT_ROUNDS);
        user.confirmOTPExpired = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        await sendEmail(user.email, "Your new Anoosha verification code", user.name, OTP);

        return  `new OTP send to your email`;
    }




    static async login(body) {
        const { password } = body
        const email = normaliseEmail(body.email)
        //check if email exists
        const user = await User.findOne({ email }).select("+password")
        if (!user) throw new Apperror(401, `Invalid email or password`)
        //check if email is confirmed
        if (!user.isConfirmed) throw new Apperror(400, `Please confirm your email first`)
        //compare password with the hashed one
        if(! await user.comparePassword(password)) throw new Apperror(400, `Invalid email or password`)
        //generate token 
        const token =await user.generateToken()
        return token
    }




    static async getMe(id) {
        const user = await User.findById(id)
        if (!user) throw new Apperror(404, `user not found`)
        return user
    }

    static async updateMe(id, body) {
        const user = await User.findById(id)
        if (!user) throw new Apperror(404, `user not found`)
        const name = typeof body?.name === "string" ? body.name.trim() : ""
        if (!name) throw new Apperror(400, `Name cannot be empty`)
        user.name = name
        await user.save()
        return user
    }



    
    static async forgetPassword(body) {
        const email = normaliseEmail(body.email);
        //check if email exist
        const findUser = await User.findOne({ email });
        if (!findUser)
            return `Reset link is sent to your email , please check your email`;
        //generate reset link
        const reset = crypto.randomBytes(32).toString("hex");
        const resetToken = crypto.createHash("sha256").update(reset).digest("hex");
        const resetTokenExpired = new Date(Date.now() + 10 * 60 * 1000);
        findUser.resetToken = resetToken;
        findUser.resetTokenExpired = resetTokenExpired;
        await findUser.save();
        const link = `${process.env.FRONTEND_LINK}/auth/reset-password/${reset}`;
        await sendEmail(findUser.email, "Reset password", findUser.name, link);
        return `Reset link is sent to your email , please check your email`;
    }




    static async resetPassword({ body, params }) {
    const { password } = body;
    const { token } = params;
    const resetToken = crypto.createHash("sha256").update(token).digest("hex");

    const findUser = await User.findOne({ resetToken });
    if (!findUser || !findUser.resetTokenExpired || findUser.resetTokenExpired.getTime() < Date.now())
        throw new Apperror(400, "Invalid or Expired Token");

    if (password.length < 6) throw new Apperror(400, "password must be 6 char or more");

    findUser.password = password;
    findUser.resetTokenExpired = undefined;
    await findUser.save();

    return "Password reset successfully";
}



}

module.exports=Authservice
