const connect_database = require('../../config/connect');
const methodDelete = require('../../lib/methodDelete');
const methodGet = require('../../lib/methodGet');
const methodPatch = require('../../lib/methodPatch');
const methodPost = require('../../lib/methodPost');

const indexUser = async () => {
    const sql = methodGet('users', null, null);
    const [result] = await connect_database.query(sql);
    return result;
}

const insertData = async (object) => {
    const sql = methodPost('users', object);
    const result = await connect_database.query(sql);
    return result;
}

const isEmailExist = async (email) => {
    const sql = methodGet('users', null,`email = '${email}'`);
    const [result] = await connect_database.query(sql);
    return result.length > 0;
}
const AlterUser = async (id) => {
    const sql = methodGet('users', null, `id = ${id}`);
    const [result] = await connect_database.query(sql);
    return result;
}

const removeDataUser = async (id) => {
    const sql = methodDelete('users', `id = ${id}`);
    const result = await connect_database.query(sql);
    return result;
}

const updateModel = async (formData,id) => {
    const sql = methodPatch('users', formData, `id = ${id}`);
    const result = await connect_database.query(sql);
    return result;
}

const loginAccountModel = async (account) => {
    const sql = methodGet('users', null, `account = '${account}'`);
    const [result] = await connect_database.query(sql);
    return result;
}
module.exports = {
    insertData,
    isEmailExist,
    indexUser,
    removeDataUser,
    AlterUser,
    updateModel,
    loginAccountModel
};