const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const mineRoutes = require("./routes/mineRoutes");
const inspectionRoutes = require("./routes/inspectionRoutes");
const complianceRoutes = require("./routes/complianceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    service: "CoalX Governance API",
    status: "running",
    version: "1.0.0"
  });
});
app.use("/api/auth", authRoutes);
app.use("/api/mines", mineRoutes);
app.use("/api/inspections", inspectionRoutes);
app.use("/api/compliance", complianceRoutes);
app.use("/api/dashboard", dashboardRoutes);
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CoalX server running at http://localhost:${PORT}`);
  });
}

 module.exports = app;



