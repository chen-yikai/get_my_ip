const express = require("express");

const router = express.Router();

// Simulated health state. Flip it with the buttons on the web page (or the
// POST endpoints below) to see Docker's HEALTHCHECK report "unhealthy".
let healthy = true;

function healthBody() {
  return {
    status: healthy ? "ok" : "unhealthy",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  };
}

/**
 * @openapi
 * /api/health:
 *   get:
 *     tags: [Health]
 *     summary: Health check
 *     description: >
 *       Returns 200 when the service is healthy and 503 when it has been made
 *       unhealthy. Use it for container or load balancer health checks.
 *     responses:
 *       200:
 *         description: The service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Health'
 *       503:
 *         description: The service is unhealthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Health'
 *             example:
 *               status: unhealthy
 *               uptime: 120
 *               timestamp: "2026-12-04T08:00:00.000Z"
 */
router.get("/", (req, res) => {
  res.status(healthy ? 200 : 503).json(healthBody());
});

/**
 * @openapi
 * /api/health/fail:
 *   post:
 *     tags: [Health]
 *     summary: Make the app unhealthy
 *     description: For practice only. After this, `GET /api/health` returns 503.
 *     responses:
 *       200:
 *         description: The app is now unhealthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Health'
 */
router.post("/fail", (req, res) => {
  healthy = false;
  console.log("Health set to UNHEALTHY");
  res.json(healthBody());
});

/**
 * @openapi
 * /api/health/recover:
 *   post:
 *     tags: [Health]
 *     summary: Make the app healthy again
 *     description: After this, `GET /api/health` returns 200 again.
 *     responses:
 *       200:
 *         description: The app is healthy again
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Health'
 */
router.post("/recover", (req, res) => {
  healthy = true;
  console.log("Health set to HEALTHY");
  res.json(healthBody());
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
 *           enum: [ok, unhealthy]
 *           example: ok
 *         uptime:
 *           type: integer
 *           description: Seconds since the server started
 *           example: 42
 *         timestamp:
 *           type: string
 *           format: date-time
 */

module.exports = router;
