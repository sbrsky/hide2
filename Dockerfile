# Build stage
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy the built app from previous stage
COPY --from=build /app/dist /usr/share/nginx/html

# Cloud Run defaults to port 8080
EXPOSE 8080

# The Cloud Run PORT environment variable may change dynamically.
# Using sed to replace the port in the nginx configuration before starting.
CMD sed -i -e 's/8080/'"$PORT"'/g' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'
