const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// DB TEST
app.get('/api/db-test', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS ok");
        res.json({ status: "success", db: rows[0] });
    } catch (err) {
        console.error(err);
        res.json({ status: "error", message: err.message });
    }
});

// AUTH ROUTES
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// INTERNSHIP ROUTES
app.use("/api/internships", require("./routes/internships"));
//APPLICATION ROUTES
app.use("/api/applications", require("./routes/applications"));
//sTUDENT routes
app.use("/api/student", require("./routes/student"));

app.use("/api/admin", require("./routes/admin"));


// HEALTH CHECK
app.get("/api/health", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS ok");
        res.json({ status: "ok", db: rows[0].ok });
    } catch (err) {
        console.error("DB ERROR:", err);
        res.status(500).json({ status: "error", message: "DB connection failed" });
    }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`VIMP backend running at http://localhost:${PORT}`);
});
