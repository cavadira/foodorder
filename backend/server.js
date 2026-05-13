const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

function connectWithRetry() {
    const db = mysql.createConnection({
        host: "mysql",
        user: "root",
        password: "root",
        database: "foodapp"
    });

    db.connect((err) => {
        if (err) {
            console.log("❌ Database gagal connect, retry dalam 3 detik...");
            setTimeout(connectWithRetry, 3000);
        } else {
            console.log("✅ Database connected!");
            startServer(db);
        }
    });
}

function startServer(db) {

    app.get("/", (req, res) => {
        res.json({ status: "Server jalan!", routes: ["/menu"] });
    });

    app.get("/menu", (req, res) => {
        console.log("📥 Request masuk ke /menu");
        db.query("SELECT * FROM menu", (err, result) => {
            if (err) {
                console.log("❌ Query error:", err);
                res.status(500).json({ error: err.message });
            } else {
                console.log("✅ Data ditemukan:", result.length, "item");
                res.json(result);
            }
        });
    });

    app.listen(3000, () => {
        console.log("🚀 Server jalan di port 3000");
        console.log("📌 Test: http://localhost:3000/menu");
    });
}

connectWithRetry();