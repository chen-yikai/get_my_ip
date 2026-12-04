const path = require("path");
const swaggerJsdoc = require("swagger-jsdoc");

// Swagger builds the OpenAPI spec from this definition plus the
// `@openapi` JSDoc comments found in the route files listed in `apis`.
const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Get My IP API",
      version: "1.0.0",
      description: "A tiny API that tells you the IP address you are connecting from.",
    },
    servers: [{ url: "/" }],
    tags: [
      { name: "IP", description: "Find out your IP address" },
      { name: "Health", description: "Service health" },
    ],
  },
  apis: [path.join(__dirname, "routes", "*.js")],
};

module.exports = swaggerJsdoc(options);
