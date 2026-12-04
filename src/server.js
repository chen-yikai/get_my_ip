const path = require("path");
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const ipRoutes = require("./routes/ip");
const healthRoutes = require("./routes/health");

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

const app = express();

// Trust X-Forwarded-For when running behind a reverse proxy / load balancer
// (e.g. Docker + nginx). Set TRUST_PROXY=false to disable.
app.set("trust proxy", process.env.TRUST_PROXY !== "false");

// ---------- Web page ----------
app.use(express.static(path.join(__dirname, "..", "public")));

// ---------- API ----------
app.use("/api/health", healthRoutes);
app.use("/api", ipRoutes);

// ---------- API docs (Swagger) ----------
app.get("/docs/openapi.json", (req, res) => res.json(swaggerSpec));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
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
