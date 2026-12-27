FROM node:22-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY package.json tsconfig.json ./
COPY server ./server
COPY index.html styles.css app.js favicon.svg manifest.webmanifest robots.txt sitemap.xml ./
COPY assets ./assets
COPY blog ./blog

RUN mkdir -p /app/data && chown -R node:node /app
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "--experimental-strip-types", "server/index.ts"]
