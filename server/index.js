import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

// load environment variables
dotenv.config();

const app = express();

// connect DB
connectDB(process.env.MONGO_URI);

// middleware
app.use(cors());
app.use(express.json());


// routes
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
