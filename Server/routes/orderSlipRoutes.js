const express = require("express");
const router = express.Router();

const {
    generateOrderSlip,
} = require("../controllers/orderSlipController");

router.get("/:orderNumber/slip", generateOrderSlip);

module.exports = router;