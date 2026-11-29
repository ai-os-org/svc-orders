FROM node:22-alpine AS base
RUN apk add --no-cache curl
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src

FROM base AS test
COPY test ./test
RUN node --test

FROM base AS runtime
ENV NODE_ENV=production
USER node
EXPOSE 8080
CMD ["node", "src/server.js"]
