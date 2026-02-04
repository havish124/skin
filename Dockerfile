# Multi-stage build for production
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./
COPY frontend/package.json frontend/package-lock.json* ./frontend/
COPY backend/package.json backend/package-lock.json* ./backend/
COPY shared/package.json shared/package-lock.json* ./shared/

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Build shared package
FROM base AS shared-builder
WORKDIR /app/shared
COPY shared/package.json shared/package-lock.json* ./
RUN npm ci
COPY shared/ ./
RUN npm run build

# Build frontend
FROM base AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json* ./
RUN npm ci
COPY shared/ ../shared/
COPY frontend/ ./
RUN npm run build

# Build backend
FROM base AS backend-builder
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json* ./
RUN npm ci
COPY shared/ ../shared/
COPY backend/ ./
COPY --from=shared-builder /app/shared/dist ./shared/dist
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Install production dependencies
COPY package.json package-lock.json* ./
COPY backend/package.json backend/package-lock.json* ./backend/
RUN npm ci --only=production && npm cache clean --force

# Copy built applications
COPY --from=frontend-builder /app/frontend/dist ./public
COPY --from=backend-builder /app/backend/dist ./backend/dist
COPY --from=shared-builder /app/shared/dist ./shared/dist

# Copy Prisma schema
COPY backend/prisma ./backend/prisma

# Generate Prisma client
WORKDIR /app/backend
RUN npx prisma generate

# Set permissions
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# Start the application
CMD ["node", "backend/dist/index.js"]
