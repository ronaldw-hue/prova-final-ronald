
FROM node:20-alpine AS builder
WORKDIR /app
COPY index.html app.ts tsconfig.json ./
RUN npm install -g typescript && tsc


FROM nginx:alpine
COPY --from=builder /app/index.html /usr/share/nginx/html/
COPY --from=builder /app/app.js /usr/share/nginx/html/
EXPOSE 80
