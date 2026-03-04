const {
    insertData,
    isEmailExist,
    indexUser,
    removeDataUser,
    AlterUser,
    updateModel,
    loginAccountModel
} = require('../../model/admin/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const getAllListUser = async (req, res) => {
    const data = await indexUser();
    if (data.length > 0) return res.status(200).json({ data });
    else return res.send({ message: "Danh sách người dùng đang trống" });
}
const EditUser = async (req, res) => {
    const id = req.params.id;
    const recordById = await AlterUser(id);
    return res.status(200).json(recordById);
}
const updateUserByIdController = async (req, res) => {
    const { full_name, email, phone_number, gender } = req.body;
    const formData = { full_name, email, phone_number, gender };
    const { id } = req.params;
    await updateModel(formData, id);
    return res.status(200).json({ message: "Cập nhật người dùng thành công" });
}
const addDataUser = async (req, res) => {
    const {
        full_name, phone_number,
        gender, account, email, password
    } = req.body;

    const passwordEncryption = await bcrypt.hash(password, 10)

    const dataUser = {
        full_name, phone_number,
        gender, account, email, password: passwordEncryption
    }
    
    await insertData(dataUser);
    return res.status(200).json({ message: "Thêm người dùng thành công" });
}

const checkEmailExist = async (req, res) => {
    const { email } = req.body;
    const emailExist = await isEmailExist(email);
    if (emailExist)
        return res.status(200).json({ message: "Email đã tồn tại trên hệ thống" });
    else
        return res.status(200).json({ message: false });
}

const deleteDataUser = async (req, res) => {
    const id = req.params.id;
    const data = await removeDataUser(id);
    return res.status(200).json({ message: "Xóa thành công", data });
}

const loginAccountController = async (req, res) => {
    const { account, password } = req.body;

    const [user] = await loginAccountModel(account);
    if (!user) {
        return res.status(401).json({message: "Tài khoản hoặc mật khẩu không đúng"});
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ message: "Tài khoản hoặc mật khẩu không đúng" });
    }

    const payload = { account, id: user.id };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });

    return res.status(200).json({
        message: "Đăng nhập thành công",
        infoUser: user.account,
        accessToken: token
    });
}

module.exports = {
    addDataUser,
    checkEmailExist,
    getAllListUser,
    deleteDataUser,
    EditUser,
    updateUserByIdController,
    loginAccountController
};
