const connect_database = require("../../config/connect");
const methodPost = require("../../lib/methodPost");
const methodGet = require('../../lib/methodGet');
const methodPatch = require("../../lib/methodPatch");
const methodDelete = require('../../lib/methodDelete');
const addProductModel = async (formData, subImages) => {
    const sql = methodPost('list_product', formData);
    const [result] = await connect_database.query(sql);
    const productIdInsert = result.insertId;
    const value = subImages.map((img, index) => ([
        productIdInsert,
        img.path,
        0,
        index + 1
    ]));
    await connect_database.query(
        `INSERT INTO product_images (product_id, images_url, is_main, sort_order) VALUES ?`, [value]
    )
}

const getAllListProductModel = async () => {
    const sql = methodGet('list_product', null, null);
    const [result] = await connect_database.query(sql);
    return result;
}


const getProductByIdModel = async (id) => {
    const sql = methodGet('list_product', null, `id = ${id}`);
    const [result] = await connect_database.query(sql);
    return result;
}

const getProductByCategoryModel = async (name_category) => {
    const sqlQueryNameCategory = methodGet('categorys', null, `name_category = '${name_category}'`);
    const [recordByNameCategory] = await connect_database.query(sqlQueryNameCategory);
    const sqlQueryProductByCategory = methodGet('list_product', null, `category_id = ${recordByNameCategory[0].id}`);
    const [result] = await connect_database.query(sqlQueryProductByCategory);
    return result;
}

const updateProductModel = async (object, id) => {
    const sql = methodPatch('list_product', object, `id = ${id}`);
    const result = await connect_database.query(sql);
    return result;
}

const deleteProductModel = async (id) => {
    const sql = methodDelete('list_product', `id = ${id}`);
    const result = await connect_database.query(sql);
    return result;
}

module.exports = {
    addProductModel, getAllListProductModel,
    getProductByCategoryModel, updateProductModel,
    deleteProductModel, getProductByIdModel
}