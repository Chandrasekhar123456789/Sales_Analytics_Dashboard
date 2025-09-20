# Build frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build && npm run export

# Backend image
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production
COPY backend ./backend
COPY --from=frontend-build /app/frontend/out ./backend/public
ENV PORT=8080
EXPOSE 8080
WORKDIR /app/backend
CMD ["node", "server.js"]
