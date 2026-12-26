const Apperror = require("../utils/AppError");

const validate = (schema) => async (req, res, next) => {
    try {
        const validData = await schema.validate(req.body, {
            abortEarly: false,   //كل الأخطاء مرة واحدة
            stripUnknown: true,  //  يشيل أي حقل مش في السكيما
        });
        req.body = validData;
        next();
    } catch (error) {
        next(new Apperror(400, error?.errors?.join(", ") || error.message));
    }
};

module.exports = validate;