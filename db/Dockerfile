# Use Node.js LTS version
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Expose port (not needed for this service, but good practice)
EXPOSE 3000

# Default command
CMD ["npm", "run", "db:generate"]
