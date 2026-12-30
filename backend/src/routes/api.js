const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');

//! ======== Super Admin ========
router.post('/admin-register', adminController.register);

module.exports = router;
