import "dotenv/config";

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";

const app = express();

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Little Canvas Backend is running 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/gallery", galleryRoutes);

/* 🔥 CONNECT DB ONCE */
await connectDB();

export default app;
