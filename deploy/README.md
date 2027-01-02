# Deploying the site

CI publishes an image for every commit on `main`, named after the commit ID. The server runs one of them.

```sh
deploy/deploy.sh             # the latest commit on main
deploy/deploy.sh 908023d     # a particular commit, such as to roll back
```

A new server needs Docker, ports 80 and 443 open, and `joshualewis.dev` pointing at it. Its first deploy can fail the
test at the end while Caddy is still getting an HTTPS certificate. Run the test again after a minute:

```sh
web/scripts/smoke-test.sh https://joshualewis.dev
```
