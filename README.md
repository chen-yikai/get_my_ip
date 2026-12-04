# Get My IP

A tiny Node.js (Express) service that tells you the IP address you are connecting from.

This project intentionally ships **without a `Dockerfile`** — your exercise is to write one.

## Features

| Route           | Description                                   |
| --------------- | --------------------------------------------- |
| `/`             | Web page showing your IP and request details  |
| `/api/ip`       | Your IP as JSON: `{ "ip": "203.0.113.42" }`   |
| `/api/ip/text`  | Your IP as plain text (great with `curl`)     |
| `/api/info`     | IP, IP version, user agent, headers, time…    |
| `/docs`         | Interactive API docs (Swagger UI)             |
| `/docs/openapi.json` | Raw OpenAPI 3 spec                       |

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm start
```

Open http://localhost:3000.

### Configuration (environment variables)

| Variable      | Default   | Description                                        |
| ------------- | --------- | -------------------------------------------------- |
| `PORT`        | `3000`    | Port to listen on                                  |
| `HOST`        | `0.0.0.0` | Interface to bind to                               |
| `TRUST_PROXY` | `true`    | Read client IP from `X-Forwarded-For` behind a proxy. Set to `false` to disable. |

## Project structure

```
.
├── package.json
├── public/
│   └── index.html     # web page served at /
└── src/
    ├── server.js      # Express app and API routes
    └── openapi.js     # OpenAPI spec for /docs
```

## Exercise: containerize it

Write a `Dockerfile` (and a `.dockerignore`) for this project. Things to think about:

1. Which base image should you use? (Hint: look at `engines` in `package.json`.)
2. How do you install dependencies so that Docker layer caching works well?
3. Which files should **not** be copied into the image?
4. Which port does the app listen on, and how do you expose it?
5. What command starts the app?
6. Bonus: run the container as a non-root user, keep the image small, add a `HEALTHCHECK`.

When you're done, this should work:

```bash
docker build -t get-my-ip .
docker run -p 3000:3000 get-my-ip
curl http://localhost:3000/api/ip/text
```

> Note: inside Docker on your own machine you will usually see the Docker bridge
> gateway IP (e.g. `172.17.0.1`) rather than your public IP. That is expected —
> it is the address the container sees the request coming from.
