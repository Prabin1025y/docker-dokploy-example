# stage build
FROM oven/bun:1.3.9 AS builder

WORKDIR /app

COPY package*.json bun.lock ./

RUN bun install

COPY . .
RUN bun run build

# stage run
FROM oven/bun:1.3.9

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json bun.lock ./

RUN bun install --production

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["bun", "run", "start"]