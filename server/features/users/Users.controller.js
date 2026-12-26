const UserServices = require("./Users.services");

exports.getAllUsers = async (req, res) => {
    const { users, usersCount } = await UserServices.getAllUsers(req.query);
    res.status(200).json({
        sucess: true,
        usersCount,
        results: users.length,
        data: users,
    });
};

exports.getDeletedUsers = async (req, res) => {
    const users = await UserServices.getDeletedUsers();
    res.status(200).json({
        sucess: true,
        usersCount: users.length,
        data: users,
    });
};

exports.getOneUser = async (req, res) => {
    const user = await UserServices.getOneUser(req.params.id);
    res.status(200).json({
        sucess: true,
        data: user,
    });
};

// exports.createUser = async (req, res) => {
//     req.body.image = req.file
//         ? { url: req.file.path, public_id: req.file.filename }
//         : undefined;
//     const user = await UserServices.createUser(req.body, req.file);
//     res.status(201).json({
//         sucess: true,
//         message: "user is created sucessfully",
//         data: user,
//     });
// };

exports.updateUser = async (req, res) => {
    const user = await UserServices.updateUser(req.params.id, req.body, req.file);
    res.status(200).json({
        sucess: true,
        message: "user is updated sucessfully",
        data: user,
    });
};

exports.softDelete = async (req, res) => {
    const user = await UserServices.softDelete(req.params.id);
    res.status(200).json({
        sucess: true,
        message: "user is deleted sucessfully",
        data: user,
    });
};

exports.deleteUser = async (req, res) => {
    await UserServices.deleteUser(req.params.id);
    res.status(204).send();
};