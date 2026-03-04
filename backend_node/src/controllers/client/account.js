const { checkEmailCustomerModel, signUpCustomerModel, signInCustomerModel } = require("../../model/client/account");
const bcrypt = require('bcrypt');

const signUpCustomerController = async (req, res) => {
    const { full_name, phone_number, email, password, address } = req.body;
    const checkEmail = await checkEmailCustomerModel(email);

    if (checkEmail) return res.status(400).json({ message: "Email đã tồn tại" });

    const passwordEncryption = await bcrypt.hash(password, 10);

    const formData = { full_name, phone_number, email, password: passwordEncryption, address };
    const result = await signUpCustomerModel(formData);

    if (result) return res.status(200).json({ message: "Đăng ký thành công" });
    else return res.status(500).json({ message: "Đăng ký thất bại" });
}

const signInCustomerController = async (req, res) => {
    const { email, password } = req.body;
    const [customer] = await signInCustomerModel(email);
    if (!customer) return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });

    const isMatch = await bcrypt.compare(password, customer.password);

    if (!isMatch) return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });

    return res.status(200).json({
        message: "Đăng nhập thành công",
        infoCustomer: {
            full_name: customer.full_name,
            email: customer.email,
            phone_number: customer.phone_number,
            address: customer.address
        }
    })
}

module.exports = {
    signUpCustomerController,
    signInCustomerController
}