# Build on Debian (glibc) so any native modules in the standalone output match the
# distroless runtime below.
FROM node:26-slim AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

COPY . .

RUN npm run build

# Distroless runtime: only node + glibc/libstdc++/openssl, no shell, no package
# managers, no busybox/util-linux.
# The :nonroot tag runs as uid/gid 65532, and the entrypoint is node itself.
FROM gcr.io/distroless/nodejs26-debian13:nonroot AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# .next must be writable by the runtime user (Next creates .next/cache on demand).
COPY --from=builder --chown=nonroot:nonroot /app/.next/standalone ./
COPY --from=builder --chown=nonroot:nonroot /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["server.js", "-p", "3000", "-H", "0.0.0.0"]
