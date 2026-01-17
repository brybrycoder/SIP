# Base image
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy root files for monorepo
COPY package.json package-lock.json ./
COPY turbo.json ./

# Copy app package.json files
COPY apps/api/package.json ./apps/api/package.json
COPY apps/web/package.json ./apps/web/package.json
COPY packages/shared/package.json ./packages/shared/package.json

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the API
RUN npx turbo run build --filter=api...

# Production image
FROM node:18-alpine AS runner
WORKDIR /app

# Copy built artifacts and node_modules
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/apps/api/package.json ./apps/api/package.json
COPY --from=builder /app/apps/api/prisma ./apps/api/prisma
COPY --from=builder /app/package.json ./package.json

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Expose port
EXPOSE 3000

# Start command
CMD ["node", "apps/api/dist/main"]
