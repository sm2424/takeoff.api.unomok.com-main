# apps/backend/Dockerfile
FROM node:20-alpine

# Install system packages and pnpm
RUN apk add --no-cache ghostscript graphicsmagick && \
    npm install -g pnpm

WORKDIR /app

# Copy built code and package files from backend
COPY apps/backend/dist/ ./dist/
COPY apps/backend/prisma/ ./prisma/
COPY apps/backend/package.json ./

# Copy workspace root files for workspace dependencies
COPY package.json ../package.json
COPY pnpm-lock.yaml ../pnpm-lock.yaml
COPY pnpm-workspace.yaml ../pnpm-workspace.yaml

# Copy workspace packages (adjust paths as needed)
COPY packages/ ../packages/

EXPOSE 3000

CMD ["sh", "-c", "cd .. && pnpm install --frozen-lockfile --prod && cd app && pnpm start"]