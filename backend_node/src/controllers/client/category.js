const { getListCompanyByCategoryModel } = require('../../model/client/categorys');
const getListCompanyByCategoryController = async (req, res) => {
    const { name_category } = req.params;
    const result = await getListCompanyByCategoryModel(name_category);
    return res.status(200).json(result);
}
module.exports = { getListCompanyByCategoryController };