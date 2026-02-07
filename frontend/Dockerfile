# Multi-stage build for Next.js frontend
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine AS runner

# Copy the exported static files to nginx html directory
COPY --from=builder --chown=nginx:nginx /app/out /usr/share/nginx/html

# Copy custom nginx configuration if available (optional)
RUN if [ -f "/app/nginx.conf" ]; then cp /app/nginx.conf /etc/nginx/nginx.conf; fi

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]