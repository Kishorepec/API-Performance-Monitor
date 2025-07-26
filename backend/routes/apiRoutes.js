const express = require('express');
const router = express.Router();
const { registerApi } = require('../controllers/apiController');

router.post('/register', registerApi);

module.exports = router;
