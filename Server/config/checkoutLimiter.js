const rateLimit = require("express-rate-limit");

const checkoutLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        success: false,
        message: "Too many checkout requests. Please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = checkoutLimiter;