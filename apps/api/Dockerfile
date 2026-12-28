FROM node:24-bookworm-slim AS builder
RUN apt-get update && apt-get install -y openssl
RUN npm install -g pnpm@9.3.0

RUN mkdir /app
WORKDIR /app

COPY . .

ENV ENV="(unknown)"
ENV GIT_BRANCH="(unknown)"
ENV GIT_COMMIT_HASH="(unknown)"
RUN pnpm --filter=api... i --frozen-lockfile

ENV NODE_ENV=production
RUN pnpm --filter=api... build

LABEL fly_launch_runtime="nodejs"

ENV PORT=3000
CMD [ "pnpm", "--filter=api", "run", "start" ]
