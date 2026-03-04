const express = require('express');
const { signUpCustomerController, signInCustomerController } = require('../../controllers/client/account');
const router = express.Router();

router.post('/sign-up', signUpCustomerController);
router.post('/sign-in', signInCustomerController);

module.exports = router;