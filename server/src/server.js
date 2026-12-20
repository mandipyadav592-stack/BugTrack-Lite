import dns from "node:dns";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import bugRoutes from "./routes/bugRoutes.js";

/* Fix MongoDB SRV DNS resolution on Windows */
dns.setServers(["8.8.8.8", "8.8.4.4"]);
/* Load environment variables */
dotenv.config();

/* Create Express application */
const app = express();

/* Set server port */
const PORT = process.env.PORT || 5000;

/* Middleware */
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
app.use(express.json({ limit: "10kb" }));
app.use(morgan("dev"));

/* Basic route */
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to BugTrack Lite API"
    });
});

/* Health check route */
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BugTrack Lite server is running",
        timestamp: new Date().toISOString()
    });
});

/* Bug routes */
app.use("/api/bugs", bugRoutes);

/* Handle unknown routes */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

/* Global error handler */
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

/* Start server */
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
};

startServer();