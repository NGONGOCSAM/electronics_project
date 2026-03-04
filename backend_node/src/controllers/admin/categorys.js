const { getListCategoryModel, addCategoryModel, addCompanyModel } = require("../../model/admin/categorys");

const getListCategoryController = async (req, res) => {
    const result = await getListCategoryModel();
    if (result.length > 0) return res.status(200).json(result);
    else return res.send({ message: "Danh sách danh mục đang trống" });
}
const addCategoryController = async (req, res) => {
    const { name_category, description } = req.body;
    const formData = { name_category, description };
    const result = await addCategoryModel(formData);
    return res.status(200).json({ message: "Thêm danh mục thành công", result });
}
const addCompanyController = async (req, res) => {
    const { name_company, category_id } = req.body;
    const formData = { name_company, category_id };
    await addCompanyModel(formData);
    return res.status(200).json(
        { message: "Thêm hãng theo danh mục thành công" }
    );
}

module.exports = { addCategoryController, getListCategoryController, addCompanyController };