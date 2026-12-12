FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/storefront/package.json apps/storefront/
RUN pnpm install --frozen-lockfile --filter @b2b-starter/storefront

FROM base AS builder
COPY --from=deps /app/node_modules node_modules
COPY --from=deps /app/apps/storefront/node_modules apps/storefront/node_modules
COPY . .
WORKDIR /app/apps/storefront
RUN pnpm build

FROM base AS runner
ENV NODE_ENV=production
WORKDIR /app/apps/storefront

COPY --from=builder /app/apps/storefront/.next/standalone ./
COPY --from=builder /app/apps/storefront/.next/static .next/static
COPY --from=builder /app/apps/storefront/public public

EXPOSE 8000
ENV PORT=8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8000/ || exit 1

CMD ["node", "server.js"]
