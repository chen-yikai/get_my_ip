# ---- Base image ----
# package.json requires Node >= 18; use a small LTS image.
FROM node:22-alpine

# Run in production mode
ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0

WORKDIR /app

# ---- Dependencies ----
# Copy only the manifests first so this layer is cached
# until package.json / package-lock.json change.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# ---- App source ----
# Copy only what the app needs (avoids copying node_modules, .git, etc.)
COPY src ./src
COPY public ./public

# ---- Security: don't run as root ----
# The official node image ships with a non-root "node" user.
USER node

EXPOSE 3000

# ---- Health check ----
# Alpine has wget (BusyBox) but not curl.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "src/server.js"]
