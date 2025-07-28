// backend/cron/monitorApis.js
const cron = require('node-cron');
const axios = require('axios');
const { getAllApis } = require('../services/dynamoService');
const { saveLog } = require('../services/logService');
const { sendAlertEmail } = require('../services/alertService'); // 👈 New import

const monitorApis = () => {
  // Runs every 1 minute
  cron.schedule('* * * * *', async () => {
    console.log(`[Monitor] 🔄 Monitoring started at ${new Date().toISOString()}`);

    const apis = await getAllApis();

    for (const api of apis) {
      const start = Date.now();
      try {
        const response = await axios({ method: api.method.toLowerCase(), url: api.url });
        const duration = Date.now() - start;

        await saveLog({
          apiId: api.id,
          statusCode: response.status,
          responseTime: duration,
          success: true,
          timestamp: new Date().toISOString()
        });

        console.log(`[Monitor] ✅ ${api.name} responded with ${response.status} in ${duration}ms`);

      } catch (err) {
        const statusCode = err.response?.status || 500;

        await saveLog({
          apiId: api.id,
          statusCode,
          responseTime: 0,
          success: false,
          timestamp: new Date().toISOString()
        });

        console.error(`[Monitor] ❌ ${api.name} failed: ${err.message}`);

        // 📧 Send email alert
        await sendAlertEmail({
          apiName: api.name,
          statusCode,
          error: err.message
        });
      }
    }
  });
};

module.exports = monitorApis;
