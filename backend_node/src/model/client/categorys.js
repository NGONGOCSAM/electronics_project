const connect_database = require("../../config/connect");
const methodGet = require("../../lib/methodGet");

const getListCompanyByCategoryModel = async (name_category) => {
    const sqlQueryNameCategory = methodGet('categorys', null, `name_category = '${name_category}'`);
    const [recordByNameCategory] = await connect_database.query(sqlQueryNameCategory);
    const sqlQueryCategoryCompany = methodGet('company', null, `category_id = ${recordByNameCategory[0].id}`);
    const [result] = await connect_database.query(sqlQueryCategoryCompany);
    return result;
}

module.exports = { getListCompanyByCategoryModel }