
FROM node:20-alpine AS builder
WORKDIR /app
COPY html.html app.ts tsconfig.json ./
RUN npm install -g typescript && tsc


FROM nginx:alpine
COPY --from=builder /app/html.html /usr/share/nginx/html/index.html
COPY --from=builder /app/dist/app.js /usr/share/nginx/html/
EXPOSE 80
