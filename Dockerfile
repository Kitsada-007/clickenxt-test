# Stage 1: Build Vue application
FROM node:22-alpine AS build-stage

WORKDIR /app

# Copy package dependency manifests
COPY package*.json ./

# Install dependencies cleanly
RUN npm ci

# Copy source code and build project
COPY . .
RUN npm run build

# Stage 2: Serve application with Nginx
FROM nginx:stable-alpine AS production-stage

# Remove default Nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy build output from build-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Copy Nginx SPA configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
