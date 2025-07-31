const express = require('express');
const router = express.Router();

const { registerApi } = require('../controllers/apiController');
const { proxyRequest } = require('../controllers/proxyController'); 
const { getAllApis } = require('../controllers/apiController');
const { getLogSummary } = require('../controllers/logController');
const { getSlaReport } = require('../controllers/slaController');

router.get('/sla-report/:apiId', getSlaReport);

//to get all registered APIs
router.get('/all', getAllApis);


// Register a new API
router.post('/register', registerApi);

// Proxy an API request and log its performance
router.post('/proxy/:apiId', proxyRequest); 

router.get('/proxy/:apiId', proxyRequest); 

router.get('/logs/:apiId/summary', getLogSummary);



module.exports = router;

