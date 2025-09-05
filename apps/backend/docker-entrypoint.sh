#!/bin/bash
set -e

# Wait for MySQL to be ready
echo "waiting for MySQL..."

# sleep 10


ls -lah

cd /app/apps/backend

cp .env.production .env

# Run migrations
pnpx prisma migrate deploy

echo "migration done."

# Start the backend app
# pnpm run start:prod

npm i -g pnpm

cd /app

rm -rf ./node_modules

pnpm install

pnpm run build-backend

cd apps/backend

echo "Starting application with verbose output..."

echo "Attempting to start Node.js..."
if node dist/main.js; then
    echo "Node.js started successfully"
else
    echo "Node.js failed with exit code: $?"
    echo "Keeping container alive for debugging..."
    tail -f /dev/null  # This keeps the container running
fi