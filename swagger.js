const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

// إعدادات Swagger
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Kamalfy API",
      version: "1.0.0",
      description: "تجربة Swagger مع Express",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const specs = swaggerJsDoc(options);

module.exports = { swaggerUi, specs };