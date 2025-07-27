const express = require('express');
const router = express.Router();

const { registerApi } = require('../controllers/apiController');
const { proxyRequest } = require('../controllers/proxyController'); // ⬅️ Add this line

// Register a new API
router.post('/register', registerApi);

// Proxy an API request and log its performance
router.post('/proxy/:apiId', proxyRequest); // ⬅️ Add this route

module.exports = router;

