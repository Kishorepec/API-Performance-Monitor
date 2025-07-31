# Frontend - API Performance Monitor Dashboard

🚀 **API Performance Monitor - Frontend**

This is the React-based frontend for the **API Performance Monitor** project. It provides a user-friendly dashboard for registering APIs, viewing real-time summaries, generating SLA reports, and initiating manual proxy tests.

---

## 🖥️ Features

* 📋 Register backend APIs for monitoring
* 📈 View performance summaries for each API
* 📊 Generate SLA reports with uptime and latency metrics
* 🧪 Trigger manual proxy tests for APIs
* 🔍 Search and filter logs (coming soon)

---

## 💠 Tech Stack

* React (CRA)
* Axios for API communication
* React Router (if used)
* Tailwind CSS (optional styling)

---

## 📁 Folder Structure

```
frontend/
├── public/             # Static assets
├── src/
│   ├── components/     # UI components (Cards, Tables, Charts)
│   ├── pages/          # Route-level pages (Dashboard, Register, SLA Report)
│   ├── services/       # Axios API logic
│   ├── App.tsx         # App entry point
│   └── index.tsx       # ReactDOM.render()
├── package.json        # Dependencies and scripts
└── .env                # Frontend environment variables
```

---

## ⚙️ Setup Instructions

1. **Navigate to the frontend folder:**

```bash
cd frontend
```

2. **Install dependencies:**

```bash
npm install --legacy-peer-deps
```

3. **Configure environment variables:**
   Create a `.env` file in the root of the `frontend/` folder:

```env
REACT_APP_API_BASE_URL=http://your-ec2-ip-or-localhost:5000
```

4. **Start the development server:**

```bash
npm start
```

This runs the frontend on `http://localhost:3000`

---

## 🔗 API Integration

All requests are routed to the backend base URL defined in the `.env`:

Example usage in Axios:

```js
axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/all`);
```

---

## 🐳 Docker (Optional Production Build)

To build a production-optimized image:

1. **Build Docker Image:**

```bash
docker build -t api-monitor-frontend .
```

2. **Run Container:**

```bash
docker run -d -p 3000:80 api-monitor-frontend
```

---

## 📈 Future Enhancements

* WebSocket integration for real-time updates
* Graphical charts for response time trends
* Pagination, sorting, and filtering

---

## 🤝 Contributing

Pull requests are welcome! Open issues for suggestions.

---

## 📄 License

MIT License

---

## ✨ Acknowledgments

* Axios
* React
* CRA
* Tailwind CSS (if enabled)
