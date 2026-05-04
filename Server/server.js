// ==============================
// BACKEND SERVER (Node.js + Express)
// ==============================

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// ==============================
// MIDDLEWARE
// ==============================
app.use(cors());
app.use(express.json());

// ==============================
// SERVE FRONTEND
// ==============================

// Serve static files (CSS, JS, etc.)
app.use(express.static(path.join(__dirname, "../public")));

// Default route → Dashboard
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/pages/dashboard.html"));
});

// ==============================
// API: CURRENCY CONVERSION
// ==============================
app.post("/convert", async (req, res) => {

    const { amount, from, to } = req.body;

    // Validation
    if (!amount || !from || !to) {
        return res.status(400).json({
            error: "Missing required fields"
        });
    }

    if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({
            error: "Invalid amount"
        });
    }

    try {
        // Fetch live exchange rates
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${from}`
        );

        const data = await response.json();

        // Check currency exists
        if (!data.rates || !data.rates[to]) {
            return res.status(400).json({
                error: "Invalid currency code"
            });
        }

        const rate = data.rates[to];

        // Accurate conversion
        const result = (parseFloat(amount) * rate).toFixed(6);

        res.json({
            amount,
            from,
            to,
            rate,
            result
        });

    } catch (error) {
        console.error("Conversion error:", error);

        res.status(500).json({
            error: "Server error during conversion"
        });
    }
});

// ==============================
// 404 HANDLER
// ==============================
app.use((req, res) => {
    res.status(404).send("404 - Page Not Found");
});

// ==============================
// START SERVER
// ==============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});