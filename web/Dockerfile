# Stage 1: Build React app ด้วย Vite
FROM node:24-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# ใช้ npx โดยตรง แทน npm run build
# เพราะ npm run build เรียก use-repo-node.sh ซึ่งต้องการ nvm ที่ไม่มีใน container
RUN npx tsc -b && npx vite build

# Stage 2: Serve static files ด้วย nginx
FROM nginx:alpine AS production
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
