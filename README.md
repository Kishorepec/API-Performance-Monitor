# 🔍 API Performance Monitor

This project helps you **monitor API uptime and performance** in real time. It provides a backend service for continuous API monitoring and a frontend dashboard to visualize API health, response times, and SLA compliance.

---

## 🌐 Live Overview

* **Frontend**: React-based dashboard to register and view APIs
* **Backend**: Node.js + Express service for monitoring and reporting
* **Database**: AWS DynamoDB
* **Alerts**: Email notifications for downtime and SLA violations
* **Deployment**: Docker + EC2 (optional GitHub Actions CI/CD)

---

## 🧩 Project Structure

```
api-performance-monitor/
├── backend/          # Express server, API monitoring, SLA logic
├── frontend/         # React dashboard to register/view APIs
├── .github/workflows # GitHub Actions CI/CD (optional)
├── README.md         # Root-level documentation
├── Dockerfile        # (optional, if monolithic container)
└── ...
```

---

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install
# Add your .env file (see backend/README.md for full setup)
npm start
```

### Frontend Setup

```bash
cd frontend
npm install --legacy-peer-deps
# Create .env with API base URL
npm start
```

---

## 🐳 Docker Deployment

### Build and run backend container:

```bash
cd backend
docker build -t api-performance-monitor .
docker run -d -p 5000:5000 --name api-monitor-backend api-performance-monitor
```

### Build and run frontend container (optional):

```bash
cd frontend
docker build -t api-monitor-frontend .
docker run -d -p 3000:80 api-monitor-frontend
```

---

## 📦 CI/CD (Optional GitHub Actions)

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) for **automated EC2 deployment**. It:

* Connects to EC2 via SSH
* Pulls latest code
* Rebuilds and restarts Docker container

To enable:

1. Add the following GitHub Secrets:

   * `EC2_KEY` – your SSH private key
   * `EC2_USER` – e.g., `ubuntu`
   * `EC2_HOST` – your EC2 public IP

2. Push to `main` to trigger deployment.

---

## 📁 Individual READMEs

* [`frontend/README.md`](./frontend/README.md) – React setup, Docker, and API config
* [`backend/README.md`](./backend/README.md) – API routes, cron job, environment setup

---

## 📊 Example Use Case

* Register your services’ health-check URLs
* Monitor API uptime and average response time
* Trigger alerts if response fails or uptime drops below SLA
* View reports with error rates and status code breakdown

---

## 📌 Requirements

* Node.js (v18+ recommended)
* AWS Account with DynamoDB
* Gmail account for sending alerts (with App Password)

---
