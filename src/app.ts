import dotenv from "dotenv";
dotenv.config();

import express from "express";
import setupSwagger from "./config/swagger";
import resourceRoutes from "./api/v1/routes/resourceRoutes";
import { getHelmetConfig } from "./config/helmetConfig";

const app = express();

app.use(getHelmetConfig());

app.use(express.json());


app.use("/api/v1", resourceRoutes);

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

// Setup Swagger
setupSwagger(app);

export default app;