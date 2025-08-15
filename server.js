// ENTRY POINT: SETUP EXPRESS, MIDDLEWARE, ROUTES, AND START SERVER

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// LOAD ENV VARIABLES FROM .ENV
dotenv.config();

const app = express();

// MIDDLEWARE: JSON PARSING AND CORS
app.use(express.json()); // PARSE JSON BODIES
app.use(cors());        // ENABLE CORS FOR ALL ORIGINS (SIMPLE DEV SETUP)

// SIMPLE HEALTH CHECK
app.get("/", (req, res) => {
  res.json({ message: process.env.APP_NAME || "APP", status: "ok" });
});

// MOUNT PROJECT ROUTES
const projectRoutes = require("./routes/projectRoutes");
app.use("/api/projects", projectRoutes);

// START SERVER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`${process.env.APP_NAME || "APP"} LISTENING ON PORT ${PORT}`);
});
