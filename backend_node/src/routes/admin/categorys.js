const express = require('express');
const router = express.Router();

const { getListCategoryController, addCategoryController, addCompanyController } = require('../../controllers/admin/categorys');
router.get('/getListCategory', getListCategoryController);
router.post('/addCategory', addCategoryController);
router.post('/addCompany', addCompanyController);
module.exports = router;