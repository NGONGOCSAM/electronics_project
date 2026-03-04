const { addProductModel, getAllListProductModel,
    updateProductModel, deleteProductModel, getProductByIdModel } = require('../../model/admin/product');
const generateSlug = require('../../utils/slug');
const getAllListProductController = async (req, res) => {
    const result = await getAllListProductModel();
    return res.status(200).json(result);
}

const getProductByIdController = async (req, res) => {
    const { id } = req.params;
    const result = await getProductByIdModel(id);
    return res.status(200).json(result);
}

const addProductController = async (req, res) => {
    const mainImage = req.files?.img_product?.[0].path;
    const subImages = req.files?.["sub_images[]"];

    let slug;
    const {
        name_product, price_product,
        discount, percent, quantity,
        description, category_id
    
    } = req.body;
    
    slug = generateSlug(name_product);

    const formData = {
        name_product, price_product,
        discount, percent, quantity,
        img_product: mainImage,
        description, slug: slug,
        category_id
    }

    await addProductModel(formData, subImages);
    return res.status(200).json({ message: "Thêm sản phẩm thành công" });
}


const updateProductController = async (req, res) => {
    const { id } = req.params;
    const fileImg = req.file.path;
    const {
        name_product, price_product,
        discount, percent, quantity,
        description, category_id
    } = req.body;

    const formData = {
        name_product, price_product,
        discount, percent, quantity, img_product: fileImg,
        description, category_id
    }
    const result = await updateProductModel(formData, id);
    return res.status(200).json({ message: "Cập nhật thành công", result });
}

const deleteProductController = async (req,res) => {
    const { id } = req.params;
    await deleteProductModel(id);
    return res.status(200).json({ message: "Xóa thành công" });
}

module.exports = {
    addProductController, getAllListProductController,
    updateProductController,
    deleteProductController,
    getProductByIdController
};

