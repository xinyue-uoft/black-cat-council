# Terminal Cat

A tiny Cloudflare Worker living at [`cat.onirika.cc`](https://cat.onirika.cc/).

```sh
curl https://cat.onirika.cc
```

Each `GET /` or `GET /cat` selects one of the terminal cat's plain-text replies using rejection-sampled `crypto.getRandomValues()`. Responses are UTF-8, CORS-readable, and explicitly marked `no-store` at both browser and CDN layers.

`HEAD /` returns the same headers without a body. `GET /healthz` returns `ok`. Other paths return `404`; methods other than `GET` and `HEAD` return `405`.

## Development

```sh
npm ci
npm test
npm run dev
```

## Deployment

The custom domain is declared in `wrangler.jsonc`. After authenticating Wrangler with the Cloudflare account that owns `onirika.cc`:

```sh
npm run deploy
```
