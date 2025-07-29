// backend/controllers/apiController.js
const { saveApi } = require('../services/dynamoService');
const { getAllApis } = require('../services/dynamoService');

exports.registerApi = async (req, res) => {
  const { name, url, method,expectedUptime } = req.body;

  if (!name || !url || !method ||!expectedUptime) {
    return res.status(400).json({ message: 'Name, URL, and Method are required.' });
  }

  try {
    await saveApi({ name, url, method,expectedUptime });
    res.status(201).json({ message: 'API registered successfully.' });
  } catch (err) {
    console.error('Error registering API:', err);
    res.status(500).json({ message: 'Failed to register API.' });
  }
};

// Get all registered APIs
exports.getAllApis = async (req, res) => {
  try {
    console.log("Fetching all APIs...");
    const apis = await getAllApis();
    console.log("APIs fetched:", apis);
    res.json(apis);
  } catch (err) {
    console.error('❌ Error fetching APIs:', err);
    res.status(500).json({ message: 'Failed to fetch APIs' });
  }
};



