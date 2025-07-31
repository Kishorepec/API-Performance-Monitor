const cron = require('node-cron');
const axios = require('axios');
const { getAllApis } = require('../services/dynamoService');
const { saveLog } = require('../services/logService');
const { sendAlertEmail } = require('../services/alertService');
const { checkSlaViolations } = require('../services/slaService'); // ✅ Add SLA check

const alertCache = {};
const ALERT_COOLDOWN_MINUTES = 10;

const monitorApis = () => {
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

        if (alertCache[api.id]) {
          delete alertCache[api.id];
        }

      } catch (err) {
        const statusCode = err.response?.status || 500;
        const now = Date.now();

        await saveLog({
          apiId: api.id,
          statusCode,
          responseTime: 0,
          success: false,
          timestamp: new Date().toISOString()
        });

        console.error(`[Monitor] ❌ ${api.name} failed: ${err.message}`);

        const lastAlertTime = alertCache[api.id];

        if (!lastAlertTime || now - lastAlertTime > ALERT_COOLDOWN_MINUTES * 60 * 1000) {
          await sendAlertEmail({
            apiName: api.name,
            statusCode,
            error: err.message
          });
          alertCache[api.id] = now;
        } else {
          console.log(`[Monitor] ⏳ Skipping alert for ${api.name} (cooldown active)`);
        }
      }
    }

    // ✅ Run SLA check after all APIs are monitored
    await checkSlaViolations();

  });
};

module.exports = monitorApis;

