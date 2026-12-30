// ========================================
// 1. IMPORT PACKAGES
// ========================================

const express = require("express");
const { rateLimit } = require("express-rate-limit");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const hpp = require("hpp");
const path = require("path");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import API routes
const router = require("./src/routes/api");

// ========================================
// 2. LOAD ENVIRONMENT VARIABLES
// ========================================

// Load variables from .env into process.env
dotenv.config();

// ========================================
// 3. CREATE EXPRESS APPLICATION
// ========================================

const app = express();

// ========================================
// 4. CONNECT TO MONGODB
// ========================================

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.error("MongoDB Connection Failed:", error);
  });

// ========================================
// 5. GLOBAL MIDDLEWARE
// ========================================

// Parse cookies from incoming requests
app.use(cookieParser());

// Configure CORS
// Only allow requests from trusted frontend origins
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3001"],
    credentials: true,
  }),
);

// Add security-related HTTP headers
app.use(helmet());

// Prevent HTTP Parameter Pollution
app.use(hpp());

// Parse incoming JSON request bodies
app.use(
  express.json({
    limit: "50mb",
  }),
);

// Parse URL-encoded form data
app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb",
  }),
);

// Express 5 exposes req.query as a getter, so the mongo-sanitize middleware
// (which assigns to req.query) is incompatible. Sanitize supported inputs in place.
app.use((req, res, next) => {
  [req.body, req.params, req.query].forEach((input) => {
    if (input) mongoSanitize.sanitize(input);
  });
  next();
});

// ==========================================
// 6. RATE LIMITING
// ==========================================

// Limit requests from a client
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 300, // Maximum 300 requests
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use(limiter);

// ==========================================
// 7. API ROUTES
// ==========================================

// All imported API routes start with /api/v1
app.use("/api/v1", router);

// ==========================================
// 8. STATIC FILES
// ==========================================

// Make the uploads folder accessible through a URL

// app.use("/api/v1/get-file", express.static(path.join(__dirname, "uploads")));

// Serve Frontend

// app.use(
//   "/super-admin",
//   express.static(path.join(__dirname, "frontend", "super-admin", "dist"), {
//     index: false, // important! prevent redirect 301
//   }),
// );

// app.get("/super-admin/*", (req, res) => {
//   res.sendFile(
//     (path.join(__dirname, "frontend", "super-admin", "dist", "index.html"),
//     {
//       index: false, // important! prevent redirect 301
//     }),
//   );
// });

// app.use(express.static(path.join(__dirname, "frontend", "ecommerce", "dist")));

// app.get("*", function (req, res) {
//   res.sendFile(
//     path.join(__dirname, "frontend", "ecommerce", "dist", "index.html"),
//   );
// });

// ==========================================
// 9. EXPORT APPLICATION
// ==========================================

// Export app so server.js can start it
module.exports = app;
