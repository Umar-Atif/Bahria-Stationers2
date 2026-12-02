const express = require("express");
const router = express.Router();

const { createCheckout } = require("../controllers/checkoutController");
const checkoutLimiter = require("../config/checkoutLimiter");

router.post("/", checkoutLimiter, createCheckout);

module.exports = router;