// index.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const employeeRoutes = require("./routes/employeeRoutes");
const db = require("./config/db"); // ensures DB connects on startup

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Employee API is running"));

app.use("/api", employeeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
