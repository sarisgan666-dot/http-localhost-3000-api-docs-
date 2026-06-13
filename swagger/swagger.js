const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUI = require("swagger-ui-express");

const options = {
    definition:{
        openapi: "3.0.0",
        info:{
            title: "express API with Swagger",
            version: "1.0.0"
        }
    },
    apis: ['./Routes/*.js', './routes/*.js']
}

const swaggerSpec= swaggerJSDoc(options)

const setupSwagger = (app)=>{
    app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec))

}

module.exports = setupSwagger