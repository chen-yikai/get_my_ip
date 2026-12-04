const express = require("express");

const router = express.Router();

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

/**
 * @openapi
 * /api/ip:
 *   get:
 *     tags: [IP]
 *     summary: Get your IP address (JSON)
 *     responses:
 *       200:
 *         description: Your IP address
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Ip'
 */
router.get("/ip", (req, res) => {
  res.json({ ip: getClientIp(req) });
});

/**
 * @openapi
 * /api/health:
 *   get:
 *     tags: [Health]
 *     summary: Health check
 *     description: Returns 200 when the service is up. Use it for container or load balancer health checks.
 *     responses:
 *       200:
 *         description: The service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Health'
 */
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

/**
 * @openapi
 * /api/info:
 *   get:
 *     tags: [IP]
 *     summary: Get detailed information about your request
 *     responses:
 *       200:
 *         description: IP address plus request details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Info'
 */
router.get("/info", (req, res) => {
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

/**
 * @openapi
 * components:
 *   schemas:
 *     Health:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: ok
 *         uptime:
 *           type: integer
 *           description: Seconds since the server started
 *           example: 42
 *         timestamp:
 *           type: string
 *           format: date-time
 *     Ip:
 *       type: object
 *       properties:
 *         ip:
 *           type: string
 *           example: 203.0.113.42
 *     Info:
 *       type: object
 *       properties:
 *         ip:
 *           type: string
 *           example: 203.0.113.42
 *         version:
 *           type: string
 *           enum: [IPv4, IPv6, unknown]
 *           example: IPv4
 *         forwardedFor:
 *           type: string
 *           nullable: true
 *           example: 203.0.113.42, 10.0.0.1
 *         userAgent:
 *           type: string
 *           nullable: true
 *           example: curl/8.5.0
 *         acceptLanguage:
 *           type: string
 *           nullable: true
 *           example: en-US,en;q=0.9
 *         method:
 *           type: string
 *           example: GET
 *         protocol:
 *           type: string
 *           example: http
 *         host:
 *           type: string
 *           nullable: true
 *           example: localhost:3000
 *         timestamp:
 *           type: string
 *           format: date-time
 */

module.exports = router;
