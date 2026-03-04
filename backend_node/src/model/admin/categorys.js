const connect_database = require('../../config/connect');
const methodGet = require('../../lib/methodGet');
const methodPost = require('../../lib/methodPost');
const getListCategoryModel = async () => {
    const sql = methodGet('categorys', null, null);
    const [result] = await connect_database.query(sql);
    return result;
}
const addCategoryModel = async (formData) => {
    const sql = methodPost('categorys', formData);
    const result = await connect_database.query(sql);
    return result;
}

const addCompanyModel = async (formData) => {
    const sql = methodPost('company', formData);
    const result = await connect_database.query(sql);
    return result;
}

module.exports = { getListCategoryModel, addCategoryModel, addCompanyModel };
