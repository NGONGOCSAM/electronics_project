const express = require('express');
const router = express.Router();
const { getListCompanyByCategoryController } = require('../../controllers/client/category');
router.get('/getListCompanyByCategory/:name_category', getListCompanyByCategoryController);

module.exports = router;
