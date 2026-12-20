const helmet = require("helmet");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pricing = require("./config/pricing");
const connectDB = require("./config/db");

const checkoutRoutes = require("./routes/checkoutRoutes");
const orderSlipRoutes = require("./routes/orderSlipRoutes");

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "*",
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "BAHRIA STATIONERS API is running!",
    });
});

// Database middleware BEFORE API routes
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed",
        });
    }
});

app.get("/api/pricing", (req, res) => {
    res.json({
        success: true,
        pricing: {
            deliveryCharge: pricing.deliveryCharge,
            discountPercentage: pricing.discountPercentage,
        },
    });
});

app.use("/api/checkout", checkoutRoutes);
app.use("/api/orders", orderSlipRoutes);

// Local development
if (require.main === module) {
    const PORT = process.env.PORT || 5000;

    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch((error) => {
            console.error("Server startup failed:", error.message);
        });
}

module.exports = app;
