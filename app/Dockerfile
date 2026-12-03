FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
COPY public ./public
ARG VERSION=dev
ENV APP_VERSION=${VERSION}
USER node
EXPOSE 8080
CMD ["node", "src/index.js"]
