FROM oven/bun:latest AS base
WORKDIR /app
COPY package.json bun.lock ./

FROM base AS install
RUN bun install --frozen-lockfile

FROM install AS development
COPY . .
EXPOSE 3000 9229
CMD ["bun", "run", "start:dev"]

FROM install AS builder
COPY . .
RUN bun run build

FROM base AS production
ENV NODE_ENV=production
RUN bun install --production --frozen-lockfile
COPY --from=builder /app/dist ./dist

EXPOSE 3000
CMD ["bun", "run", "dist/main.js"]
