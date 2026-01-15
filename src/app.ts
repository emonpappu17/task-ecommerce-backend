import express, { Application } from "express";

const app: Application = express();

// Global middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

export default app;
