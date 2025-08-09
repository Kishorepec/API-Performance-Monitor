# Step 1: Build React frontend
FROM node:18 AS frontend

WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install --legacy-peer-deps
COPY frontend/ ./
RUN npm run build

# Step 2: Setup Node.js backend
FROM node:18

WORKDIR /app

COPY backend/package*.json ./backend/
RUN cd backend && npm install

COPY backend/ ./backend/
COPY --from=frontend /app/frontend/build/ ./frontend/build/

# Set working dir to backend
WORKDIR /app/backend

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "server.js"]
