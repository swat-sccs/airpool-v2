FROM node:22-alpine AS base
# Prisma's query engine needs OpenSSL on Alpine.
RUN apk add --no-cache openssl
WORKDIR /usr/src/app
ENV NEXT_TELEMETRY_DISABLED=1


FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci


FROM base AS build
COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY . .
RUN npx prisma generate && npm run build


FROM base AS runner
ENV NODE_ENV=production
COPY --from=build --chown=node:node /usr/src/app ./
USER node
EXPOSE 3000
# Apply pending migrations, then serve the prebuilt app.
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
