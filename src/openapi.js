// OpenAPI 3 specification served by Swagger UI at /docs
module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Get My IP API",
    version: "1.0.0",
    description: "A tiny API that tells you the public IP address you are connecting from.",
  },
  servers: [{ url: "/" }],
  tags: [{ name: "IP", description: "Find out your IP address" }],
  paths: {
    "/api/ip": {
      get: {
        tags: ["IP"],
        summary: "Get your IP address (JSON)",
        responses: {
          200: {
            description: "Your IP address",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { ip: { type: "string", example: "203.0.113.42" } },
                },
              },
            },
          },
        },
      },
    },
    "/api/ip/text": {
      get: {
        tags: ["IP"],
        summary: "Get your IP address (plain text)",
        description: "Useful from the command line: `curl http://localhost:3000/api/ip/text`",
        responses: {
          200: {
            description: "Your IP address followed by a newline",
            content: { "text/plain": { schema: { type: "string", example: "203.0.113.42\n" } } },
          },
        },
      },
    },
    "/api/info": {
      get: {
        tags: ["IP"],
        summary: "Get detailed information about your request",
        responses: {
          200: {
            description: "IP address plus request details",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    ip: { type: "string", example: "203.0.113.42" },
                    version: { type: "string", enum: ["IPv4", "IPv6", "unknown"], example: "IPv4" },
                    forwardedFor: { type: "string", nullable: true, example: "203.0.113.42, 10.0.0.1" },
                    userAgent: { type: "string", nullable: true, example: "curl/8.5.0" },
                    acceptLanguage: { type: "string", nullable: true, example: "en-US,en;q=0.9" },
                    method: { type: "string", example: "GET" },
                    protocol: { type: "string", example: "http" },
                    host: { type: "string", nullable: true, example: "localhost:3000" },
                    timestamp: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};
