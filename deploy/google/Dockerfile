# syntax=docker/dockerfile:1.7
#
# One DSD People, Access and Culture, as a container for Google Cloud Run.
# Railway does not use this file: it builds with Railpack (railpack.json). Keep it in deploy/google/.
# Railway builds from any Dockerfile at the repository root, and one there once failed a production deploy.
# Its ignore list is Dockerfile.dockerignore beside it.
#
# NOT YET BUILT. It was written without Docker available, from what the Railway build is known to do.
# Treat the first build as a test of this file. docs/GOOGLE-CLOUD-MIGRATION.md has the steps.
#
# The build needs the same settings the running service has: it restores about 7,700 release assets
# from the asset store and compiles the NEXT_PUBLIC_ values into the pages. They are passed as one
# environment file, mounted for the build step only. Nothing in it is written into the image.
#
#   docker build -f deploy/google/Dockerfile --secret id=build_env,src=build.env -t one-dsd-pac .

FROM node:24.14.0-bookworm-slim AS build
# Debian rather than Alpine: onnxruntime-node, which runs the search model, needs glibc.
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install -g npm@11.9.0

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

COPY . .
# The accessible-assets cache is the one Railpack keeps between builds (railpack.json).
RUN --mount=type=secret,id=build_env,required=true \
    --mount=type=cache,target=/app/.cache/accessible-static-assets \
    set -a && . /run/secrets/build_env && set +a && npm run build

FROM node:24.14.0-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=8080
# Development dependencies are kept: whether `next start` needs any of them to read next.config.ts has
# not been tested, and a larger image is the safer mistake. Prune once a build has been proven.
COPY --from=build --chown=node:node /app /app
USER node
EXPOSE 8080
# The same start as Railway: the deployment gate first, then the server. Cloud Run supplies PORT.
CMD ["sh", "-c", "node scripts/verify-clone-agent-pilot.mjs && exec node node_modules/next/dist/bin/next start --hostname 0.0.0.0 --port ${PORT}"]
