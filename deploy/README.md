# Deploying the site

CI publishes an image for every commit on `main`, named after the commit ID. The server runs one of them.

## Set up a server

It needs Docker, ports 80 and 443 open, and `joshualewis.dev` pointing at it.

From the root of this repo:

```sh
ssh you@server 'mkdir -p ~/joshualewisdev'
scp deploy/compose.yaml you@server:joshualewisdev/
```

Then release a version.

## Release a version, or roll back to one

On the server, in `~/joshualewisdev`:

```sh
echo "TAG=<commit ID>" > .env
docker compose pull
docker compose up -d
```

Then check it, from `web/` in this repo:

```sh
scripts/smoke-test.sh https://joshualewis.dev
```
