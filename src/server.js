const path = require("path");
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapiSpec = require("./openapi");

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

const app = express();

// Trust X-Forwarded-For when running behind a reverse proxy / load balancer
// (e.g. Docker + nginx). Set TRUST_PROXY=false to disable.
app.set("trust proxy", process.env.TRUST_PROXY !== "false");

// Turn "::ffff:192.168.1.10" into "192.168.1.10"
function cleanIp(ip) {
  if (!ip) return "unknown";
  return ip.startsWith("::ffff:") ? ip.slice(7) : ip;
}

function getClientIp(req) {
  return cleanIp(req.ip || req.socket.remoteAddress);
}

function ipVersion(ip) {
  if (ip.includes(":")) return "IPv6";
  if (ip.includes(".")) return "IPv4";
  return "unknown";
}

// ---------- Web page ----------
app.use(express.static(path.join(__dirname, "..", "public")));

// ---------- API ----------

// 1. Your IP as JSON
app.get("/api/ip", (req, res) => {
  const ip = getClientIp(req);
  res.json({ ip });
});

// 2. Your IP as plain text (handy for `curl`)
app.get("/api/ip/text", (req, res) => {
  res.type("text/plain").send(getClientIp(req) + "\n");
});

// 3. Detailed info about the request
app.get("/api/info", (req, res) => {
  const ip = getClientIp(req);
  res.json({
    ip,
    version: ipVersion(ip),
    forwardedFor: req.headers["x-forwarded-for"] || null,
    userAgent: req.headers["user-agent"] || null,
    acceptLanguage: req.headers["accept-language"] || null,
    method: req.method,
    protocol: req.protocol,
    host: req.headers.host || null,
    timestamp: new Date().toISOString(),
  });
});

// ---------- API docs ----------
app.get("/docs/openapi.json", (req, res) => res.json(openapiSpec));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec, {
  customSiteTitle: "Get My IP - API Docs",
}));

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).json({ error: "Not Found", path: req.path });
});

app.listen(PORT, HOST, () => {
  console.log(`Get My IP is running on http://${HOST}:${PORT}`);
  console.log(`API docs available at http://${HOST}:${PORT}/docs`);
});
