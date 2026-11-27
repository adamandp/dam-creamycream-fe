FROM node:24-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci


FROM node:24-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG CORE_SERVICE_URL
ENV CORE_SERVICE_URL=$CORE_SERVICE_URL
ENV NEXT_PUBLIC_API_MOCKING=disabled
ARG ACCOUNTS_API_URL
ENV ACCOUNTS_API_URL=$ACCOUNTS_API_URL
RUN npm run build

FROM node:24-alpine AS runner
ARG CORE_SERVICE_URL
ENV CORE_SERVICE_URL=$CORE_SERVICE_URL
ARG ACCOUNTS_API_URL
ENV ACCOUNTS_API_URL=$ACCOUNTS_API_URL
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "server.js"]
