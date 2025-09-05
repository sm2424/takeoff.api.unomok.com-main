#!/bin/bash
set -e

# Wait for Backend to be ready
echo "waiting for Backend..."

npm i pnpm -g

pnpm install

cp apps/frontend/.env.production apps/frontend/.env

cd apps/frontend

pnpm run build


echo "Starting Frontend application..."

pnpm start

