# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

COPY backend/package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY backend/ .

RUN npx prisma generate
RUN npm run build

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci --only=production
RUN npx prisma generate

COPY --from=builder /app/dist ./dist

# Expose the application port
EXPOSE 4000

# Optimize for 512MB container
ENV NODE_OPTIONS="--max-old-space-size=460"

# Start the application
CMD ["npm", "run", "start:prod"]
