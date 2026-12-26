const { cloudinary } = require("../../config/cloudinary");
const ApiFeature = require("../../utils/ApiFeature");
const Apperror = require("../../utils/AppError");
const cleanUpImage = require("../../utils/cleanUpImage");
const User = require("./Users.model");
const bcrypt = require("bcryptjs");

class UserServices {
    static allowFields(obj, ...fields) {
        const newObj = {};
        fields.forEach((f) => (newObj[f] = obj[f]));
        return newObj;
    }

    static async getAllUsers(query) {
        const features = new ApiFeature(User.find(), query)
            .filter()
            .sort()
            .fields()
            .search()
            .pagination();
        const users = await features.query;
        const usersCount = await User.countDocuments({
            isDeleted: false,
            ...features.filterQery,
            ...features.searchQuery,
        });
        return { users, usersCount };
    }

    static async getDeletedUsers() {
        const users = await User.find({ isDeleted: true });
        return users;
    }

    static async getOneUser(id) {
        const user = await User.findById(id);
        if (!user) throw new Apperror(404, `No user found with this id ${id}`);
        return user;
    }

    // static async createUser(body, file) {
    //     const userData = this.allowFields(body, "name", "email", "password", "image");
    //     if (file) userData.image = { url: file.path, public_id: file.filename };
    //     const user = await User.create(userData);
    //     user.isDeleted = undefined;
    //     return user;
    // }

    static async updateUser(id, body, file) {
        const findUser = await User.findById(id);
        if (!findUser) throw new Apperror(404, `No user found with this id ${id}`);

        const userData = this.allowFields(body, "name", "email", "password");
        if (userData.password) {
              userData.password = await bcrypt.hash(userData.password, +process.env.SALT_ROUNDS)}
        if (!file) {
            return await User.findByIdAndUpdate(id, userData, {
                returnDocument: "after",
                runValidators: true,
            });
        }

        try {
            const old_public_id = findUser.image?.public_id;
            userData.image = { url: file.path, public_id: file.filename };
            const user = await User.findByIdAndUpdate(id, userData, {
                returnDocument: "after",
                runValidators: true,
            });
            if (old_public_id) {
                try {
                    await cloudinary.uploader.destroy(old_public_id);
                } catch (error) {
                    console.log(`Can't delete old image :${error}`);
                }
            }
            return user;
        } catch (error) {
            await cleanUpImage({ file });
            console.log(`Can't delete new image :${error}`);
            throw error;
        }
    }

    static async softDelete(id) {
        const user = await User.findByIdAndUpdate(
            id,
            { isDeleted: true },
            { returnDocument: "after" }
        ).select("+isDeleted");
        if (!user) throw new Apperror(404, `No user found with this id ${id}`);
        return user;
    }

    static async deleteUser(id) {
        const findUser = await User.findById(id);
        if (!findUser) throw new Apperror(404, `No user found with this id ${id}`);
        await User.findByIdAndDelete(id);
        if (findUser.image?.public_id) {
            await cloudinary.uploader.destroy(findUser.image.public_id);
        }
    }
}

module.exports = UserServices;