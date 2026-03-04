const {
    getListProductSearchModel,
    getListProductByFunctionModel,
    getProductDetailModel,

} = require('../../model/client/product');


const getListProductSearchController = async (req,res) => {
    const { searchProduct } = req.params;
    const result = await getListProductSearchModel(searchProduct);
    return res.status(200).json(result);
}

const getListProductByFunctionController = async (req,res) => {
    const { category_id, brand, sort } = req.query;
    const result = await getListProductByFunctionModel(category_id, brand, sort);
    return res.status(200).json(result);
}

const getProductDetailController = async (req, res) => {
    let sub_images = [];
    let object;
    const { categorySlug, productSlug } = req.params;
    const result = await getProductDetailModel(categorySlug, productSlug);
    for (let i = 0; i < result.length; i++) {
        object = {
            id: result[i].id,
            name_product: result[i].name_product,
            price_product: result[i].price_product,
            price_product: result[i].price_product,
            discount: result[i].discount,
            percent: result[i].percent,
            img_product: result[i].img_product,
            quantity: result[i].quantity,
        },
        sub_images.push(result[i].images_url, result[i].img_product);
    } 
    return res.status(200).json({ object, sub_images });
}

module.exports = {
    getListProductSearchController,
    getListProductByFunctionController,
    getProductDetailController,
};