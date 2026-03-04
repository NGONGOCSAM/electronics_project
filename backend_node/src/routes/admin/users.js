const express = require('express');
const router = express.Router();
const {
    addDataUser,
    checkEmailExist, getAllListUser,
    deleteDataUser, EditUser,
    updateUserByIdController, loginAccountController
} = require('../../controllers/admin/users');

router.get('/getAllListUser', getAllListUser);
router.get('/getRecordById/:id', EditUser);
router.post('/loginAccount', loginAccountController);
router.post('/addDataUser', addDataUser);
router.post('/checkEmailExist', checkEmailExist);
router.delete('/deleteUser/:id', deleteDataUser);
router.patch('/updateUser/:id', updateUserByIdController);


module.exports = router;