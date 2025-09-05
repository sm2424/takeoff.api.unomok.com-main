# Use official Node.js image as base
FROM node:20-bullseye

# Install system dependencies
RUN apt-get update && \
    apt-get install -y ghostscript graphicsmagick && \
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package manager files
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy all files
COPY . .

# Generate Prisma client
RUN pnpx prisma generate

# Deploy Prisma migrations
RUN pnpx prisma migrate deploy

# Build the project
RUN pnpm run build

# Expose default ports (adjust as needed)
EXPOSE 3000 4000

# Default command (adjust as needed)
CMD ["pnpm", "start"]
