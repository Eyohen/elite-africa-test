# Turborepo prune stage - removes unused workspace packages
FROM node:22-alpine AS pruner
RUN apk add --no-cache libc6-compat
RUN npm install -g turbo@2.5.6 pnpm@9.0.0
WORKDIR /app

# Copy entire monorepo
COPY . .

# Prune the monorepo to only include the web app and its dependencies
RUN turbo prune web --docker

# Installer stage - installs dependencies
FROM node:22-alpine AS installer
RUN apk add --no-cache libc6-compat
RUN npm install -g pnpm@9.0.0
WORKDIR /app

# Copy pruned lockfile and workspace config
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=pruner /app/out/pnpm-workspace.yaml ./pnpm-workspace.yaml

# Copy .npmrc with hoisted configuration (critical for Azure)
COPY .npmrc .npmrc

# Copy pruned package.json files
COPY --from=pruner /app/out/json/ .

# Copy workspace packages source (needed for pnpm workspace resolution)
COPY --from=pruner /app/out/full/packages ./packages

# Install dependencies (production + dev for build)
RUN pnpm install --frozen-lockfile --prod=false

# Builder stage - builds the Next.js application
FROM node:22-alpine AS builder
RUN apk add --no-cache libc6-compat
RUN npm install -g pnpm@9.0.0 turbo@2.5.6
WORKDIR /app

# Copy installed dependencies and workspace packages
COPY --from=installer /app/ .

# Copy source code
COPY --from=pruner /app/out/full/ .

# Build arguments for Turbo Remote Cache (optional)
ARG TURBO_TEAM
ARG TURBO_TOKEN
ENV TURBO_TEAM=$TURBO_TEAM
ENV TURBO_TOKEN=$TURBO_TOKEN

# Build the Next.js app with Turbo
RUN turbo run build --filter=web

# Runner stage - production image
FROM node:22-alpine AS runner
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Don't run production as root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy standalone build (Next.js standalone output mode)
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./

# Copy static files
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

# Copy public folder
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Set environment variables
ENV PORT=3000
ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"

# Start the Next.js server
CMD ["node", "apps/web/server.js"]
