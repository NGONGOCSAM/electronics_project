const express = require('express');
const router = express.Router();
const
    { addProductController, getAllListProductController,
        updateProductController,
        deleteProductController,
        getProductByIdController
    } = require('../../controllers/admin/product');
    
const upload = require('../../config/multer');
router.post('/addProduct', upload.fields([
    {name: "img_product", maxCount: 1},
    {name: "sub_images[]", maxCount: 6}
]), addProductController);
router.patch('/updateProduct/:id', upload.single('img_product'), updateProductController);
router.get('/getAllListProduct', getAllListProductController);
router.get('/getProductById/:id', getProductByIdController);
router.delete('/deleteProduct/:id', deleteProductController);

router.get('/test-middleware', function (req, res, next) {
    
})
module.exports = router;    