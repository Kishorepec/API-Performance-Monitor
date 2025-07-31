// backend/controllers/proxyController.js
const axios = require('axios');
const { getApiById } = require('../services/dynamoService');
const { saveLog } = require('../services/logService');

exports.proxyRequest = async (req, res) => {
  const { apiId } = req.params;

  try {
    const api = await getApiById(apiId);
    if (!api) return res.status(404).json({ message: 'API not found' });

    // ✅ Log the proxy URL and method
    console.log(`Proxying request to: ${api.method.toUpperCase()} ${api.url}`);

    const start = Date.now();
    const response = await axios({
      method: api.method.toLowerCase(),
      url: api.url
    });
    const duration = Date.now() - start;

    await saveLog({
      apiId,
      statusCode: response.status,
      responseTime: duration,
      success: true,
      timestamp: new Date().toISOString()
    });

    res.json({ message: 'Request proxied successfully', data: response.data });
  } catch (err) {
    console.error('Proxy error:', err.message);

    await saveLog({
      apiId,
      statusCode: err.response?.status || 500,
      responseTime: 0,
      success: false,
      timestamp: new Date().toISOString()
    });

    res.status(500).json({ message: 'API request failed', error: err.message });
  }
};
