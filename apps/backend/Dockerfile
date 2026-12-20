FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/backend/package.json apps/backend/
RUN pnpm install --frozen-lockfile --filter @vabjosh-commerce/backend

FROM base AS builder
COPY --from=deps /app/node_modules node_modules
COPY --from=deps /app/apps/backend/node_modules apps/backend/node_modules
COPY . .
WORKDIR /app/apps/backend
RUN pnpm medusa build

FROM base AS runner
WORKDIR /app

COPY --from=deps /app/package.json /app/pnpm-lock.yaml /app/pnpm-workspace.yaml /app/.npmrc ./
COPY --from=deps /app/apps/backend/package.json apps/backend/package.json
RUN pnpm install --frozen-lockfile --filter @vabjosh-commerce/backend

ENV NODE_ENV=production
ENV DISABLE_MEDUSA_ADMIN=true

WORKDIR /app/apps/backend
COPY --from=builder /app/apps/backend/.medusa .medusa
COPY --from=builder /app/apps/backend/medusa-config.ts medusa-config.ts
COPY --from=builder /app/apps/backend/tsconfig.json tsconfig.json
COPY --from=builder /app/apps/backend/src src
COPY apps/backend/docker-entrypoint.sh docker-entrypoint.sh
RUN chmod +x docker-entrypoint.sh

EXPOSE 9000
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:9000/health || exit 1

ENTRYPOINT ["./docker-entrypoint.sh"]
