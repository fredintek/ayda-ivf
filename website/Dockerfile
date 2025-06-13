# Base Stage (for dependencies caching)
FROM node:22 AS base
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install

# set env variables for development
ENV NEXT_PUBLIC_BASE_URL=http://192.168.129.223:5262
ENV NEXT_PUBLIC_API_UPLOADS=http://192.168.129.223:5262/uploads/
ENV NEXT_PUBLIC_BASE_URL_DOCKER=http://backend:5262

# set env variables for production
# ENV NEXT_PUBLIC_BASE_URL=
# ENV NEXT_PUBLIC_API_UPLOADS=

# Development Stage
FROM base AS development
COPY . .
EXPOSE 7776
CMD ["npm", "run", "dev"]

# Build Stage (for production)
FROM base AS builder
COPY . .
RUN npm run build

# Production Stage
FROM node:22 AS production
WORKDIR /usr/src/app
COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package.json ./package.json

EXPOSE 7776
CMD ["npm", "start"]