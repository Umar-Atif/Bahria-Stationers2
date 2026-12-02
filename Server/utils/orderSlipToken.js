const crypto = require("crypto");

const createSlipToken = (orderNumber, expires) => {
    return crypto
        .createHmac("sha256", process.env.ORDER_SLIP_SECRET)
        .update(`${orderNumber}:${expires}`)
        .digest("hex");
};

const verifySlipToken = (orderNumber, expires, token) => {
    if (!expires || !token || Number(expires) < Date.now()) {
        return false;
    }

    const expectedToken = createSlipToken(orderNumber, expires);

    const tokenBuffer = Buffer.from(token, "hex");
    const expectedBuffer = Buffer.from(expectedToken, "hex");

    if (tokenBuffer.length !== expectedBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(tokenBuffer, expectedBuffer);
};

module.exports = { createSlipToken, verifySlipToken };