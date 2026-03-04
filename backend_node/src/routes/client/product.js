const express = require('express');
const router = express.Router();
const {
    getListProductSearchController,
    getListProductByFunctionController,
    getProductDetailController,
} = require('../../controllers/client/product');
router.get('/getListProductSearch/:searchProduct', getListProductSearchController);
router.get('/getListProductByFunction', getListProductByFunctionController);
router.get('/getProductDetail/:categorySlug/:productSlug', getProductDetailController);

module.exports = router;