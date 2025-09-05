#!/bin/sh
# apps/backend/start.sh

echo "Installing workspace dependencies..."
cd /app/..
pnpm install --frozen-lockfile --prod

echo "Starting backend application..."
cd /app
pnpm start