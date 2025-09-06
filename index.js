const express = require("express");
const sequelize = require("./config/db");
const doctorRoutes = require("./routes/doctorRoutes");
require("dotenv").config();
const mappingRoutes = require("./routes/mappingRoutes");

const app = express();
app.use(express.json());






// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/patients", require("./routes/patientRoutes"));
app.use("/api/doctors", doctorRoutes);
app.use("/api/mappings", mappingRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Healthcare Backend Running ✅");
});

// Sync DB
sequelize
  .sync()
  .then(() => console.log("✅ Database & Models synced"))
  .catch((err) => console.error("❌ Sync error:", err));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
