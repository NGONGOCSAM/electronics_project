const connect_database = require("../../config/connect");
const methodGet = require("../../lib/methodGet");
const methodPost = require("../../lib/methodPost");

const checkEmailCustomerModel = async (email) => {
    const sqlQueryCheckEmail = await methodGet('customer', null, `email = '${email}'`);
    const [result] = await connect_database.query(sqlQueryCheckEmail);
    return result.length;
}

const signUpCustomerModel = async (formData) => {
    const sqlQuerySignUp = await methodPost('customer', formData);
    const result = await connect_database.query(sqlQuerySignUp);
    return result[0].affectedRows;
}

const signInCustomerModel = async (email) => {
    const sqlQuerySignIn = await methodGet('customer', null, `email = '${email}'`);
    const [result] = await connect_database.query(sqlQuerySignIn);
    return result
}

module.exports = {
    checkEmailCustomerModel,
    signUpCustomerModel,
    signInCustomerModel
}