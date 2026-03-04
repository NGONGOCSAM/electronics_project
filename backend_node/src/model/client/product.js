const connect_database = require("../../config/connect");
const methodGet = require("../../lib/methodGet");

const getListProductSearchModel = async (searchProduct) => {
    const sql = `
        SELECT
            name_product,
            price_product,
            discount,
            percent,
            quantity,
            img_product,
            slug,
            name_category
        FROM list_product JOIN categorys ON list_product.category_id = categorys.id
        WHERE name_product LIKE '%${searchProduct}%'
        LIMIT 5
    `;
    const [result] = await connect_database.query(sql);
    return result;
}

const getListProductByFunctionModel = async (name_category, brand, sort) => {
    let where = [], orderBy = "";

    const sqlQueryNameCategory = methodGet('categorys', null, `name_category = '${name_category}'`);
    const [recordByNameCategory] = await connect_database.query(sqlQueryNameCategory);

    if (name_category) {
        where.push(`category_id = ${recordByNameCategory[0].id}`);  
    }

    if (brand) {
        where.push(`name_product LIKE '%${brand}%' `);
    }

    switch (sort) {
        case 'lastest':
            orderBy += "ORDER BY created_at DESC"
            break;
        case 'discount':
            where.push("discount > 0");
            break;
        case 'SortAscending':
            orderBy += "ORDER BY price_product ASC"
            break;
        case 'SortDescending':
            orderBy += "ORDER BY price_product DESC"
            break;
        default:
            orderBy = "";
            break;
    }

    const whereSql = where.length ? where.join(" && ") : null;
    const sql = methodGet('list_product', null, whereSql ? `${whereSql} ${orderBy}` : null);
    const [result] = await connect_database.query(sql);
    return result;
}

const getProductDetailModel = async (categorySlug, productSlug) => {
    const where = [];
    const sqlQueryNameCategory = methodGet('categorys', null, `name_category = '${categorySlug}'`);
    const [recordByNameCategory] = await connect_database.query(sqlQueryNameCategory);

    where.push(`category_id = ${recordByNameCategory[0].id}`, `slug = '${productSlug}'`);

    const sqlQueryGetProductDetail = `
        SELECT images_url, list_product.id, name_product, price_product, discount, percent, img_product, quantity
        FROM list_product
        INNER JOIN product_images
        ON list_product.id = product_images.product_id
        WHERE ${where.join(" && ")}  
    `
    const [result] = await connect_database.query(sqlQueryGetProductDetail);
    return result;
}

module.exports = {
    getListProductSearchModel,
    getListProductByFunctionModel,
    getProductDetailModel,
};