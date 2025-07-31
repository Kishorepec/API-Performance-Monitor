# Backend - API Performance Monitor

🚀 **API Performance Monitor - Backend**

This backend service is part of the **API Performance Monitor** project. It enables continuous monitoring of registered backend APIs, logs key performance metrics, sends real-time alerts on downtime or SLA violations, and provides summarized reports to help teams ensure high availability and performance.

---

## 🔧 Features

* ✅ Register APIs for monitoring
* 📊 Periodic API health checks using `node-cron`
* 📓 Store performance logs in DynamoDB
* 🔍 SLA tracking with uptime, latency, and error rate analysis
* 📨 Real-time email alerts for failures & SLA violations (via Nodemailer)
* 🧲 Manual proxy testing endpoint
* 📈 Summary and SLA report endpoints

---

## 💠 Tech Stack

* Node.js + Express.js
* AWS SDK v3 + DynamoDB
* Nodemailer
* node-cron
* dotenv

---

## 📁 Folder Structure

```
backend/
├── config/         # AWS DynamoDB client config
├── controllers/    # API route controllers
├── cron/           # Background monitoring job
├── routes/         # Express route definitions
├── services/       # Reusable logic (Dynamo, alerts, logging)
├── .env            # Environment variables (not committed)
├── server.js       # App entry point
└── package.json
```

---

## ⚙️ Setup Instructions

1. **Clone the repository:**

```bash
git clone https://github.com/your-username/api-performance-monitor.git
cd api-performance-monitor/backend
```

2. **Install dependencies:**

```bash
npm install
```

3. **Configure environment variables:**
   Create a `.env` file in the `backend/` folder:

```env
PORT=5000
AWS_REGION=your-region
API_TABLE=Registered_APIs
LOG_TABLE=Api_Logs
ALERT_EMAIL_USER=your.email@gmail.com
ALERT_EMAIL_PASS=your_app_password
ALERT_EMAIL_RECEIVER=recipient.email@example.com
```

✅ *For Gmail, you must use an App Password if 2FA is enabled.*

---

## 🔪 Running the Backend Server

```bash
npm start
```

*This also starts the automated monitoring cron job.*

---

## 📡 API Endpoints

| Method | Endpoint                 | Description             |
| ------ | ------------------------ | ----------------------- |
| POST   | `/api/register`          | Register a new API      |
| GET    | `/api/all`               | Get all registered APIs |
| GET    | `/api/proxy/:apiId`      | Manually test an API    |
| GET    | `/api/summary/:apiId`    | Get summary metrics     |
| GET    | `/api/sla-report/:apiId` | Get SLA report by range |

---

## 🧠 How It Works

* `monitorApis.js` runs every minute via `node-cron`
* It sends requests to all registered APIs
* Logs results to DynamoDB `Api_Logs` table
* On failure:

  * Sends alert emails (with cooldown logic)
* SLA check:

  * If uptime < target, it triggers a violation alert

---

## 📨 Email Alerts

You receive alerts for:

* ❌ API downtime or failure
* 📉 SLA violations (e.g., uptime < 99%)

✅ *Cooldown mechanism prevents spam.*

---

## 📊 Sample SLA Report Output

```json
{
  "apiId": "api_1753616659631",
  "totalRequests": 42,
  "successCount": 40,
  "errorCount": 2,
  "averageResponseTime": "55.45",
  "uptime": "95.24",
  "downtime": "4.76",
  "statusBreakdown": {
    "200": 40,
    "500": 2
  }
}
```

---

## 📈 Upcoming Enhancements

* Real-time dashboard (WebSocket or polling)
* Role-based access control
* Slack/Discord alert integration

---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first.

---

## 📄 License

MIT License

---

## ✨ Acknowledgments

* AWS SDK v3
* Nodemailer
* node-cron
