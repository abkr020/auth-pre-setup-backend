import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes";

const app: Application = express();

// Middleware
app.use(express.json());
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true,
    })
);
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);

// Health Check
app.get("/", (_, res) => res.json({ message: "API is running 🚀" }));

export default app;
