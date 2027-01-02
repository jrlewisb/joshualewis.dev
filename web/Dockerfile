# Builds the site and packs it into the image that runs on the server.
#
# Two stages: Node builds the site, then only build/client/ goes into a small Caddy image.
# On the server, SITE_ADDRESS sets the domain. See the Caddyfile.

FROM --platform=$BUILDPLATFORM node:26-alpine AS build
WORKDIR /app
# Copied first, so packages are only installed again when they change.
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
# Compressed once here, which saves the small server memory and processor time.
RUN find build/client -type f -regex '.*\.\(html\|js\|css\|svg\|txt\)' -exec gzip -9 -k {} +

FROM caddy:2-alpine
# The Caddy image can lag behind Alpine's security fixes.
RUN apk --no-cache upgrade
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/build/client /srv
