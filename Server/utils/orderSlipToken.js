
const crypto = require("crypto");

const getSecret = () => {
    const secret = process.env.ORDER_SLIP_SECRET;

    if (!secret) {
        throw new Error("ORDER_SLIP_SECRET is missing in environment variables.");
    }

    return secret;
};

const createSlipToken = (orderNumber, expires) => {
    return crypto
        .createHmac("sha256", getSecret())
        .update(`${orderNumber}:${expires}`)
        .digest("hex");
};

const verifySlipToken = (orderNumber, expires, token) => {
    if (
        !orderNumber ||
        !expires ||
        !token ||
        !/^\d+$/.test(String(expires)) ||
        !/^[a-f0-9]{64}$/i.test(token)
    ) {
        return false;
    }

    if (Number(expires) < Date.now()) {
        return false;
    }

    const expectedToken = createSlipToken(orderNumber, expires);

    const tokenBuffer = Buffer.from(token, "hex");
    const expectedBuffer = Buffer.from(expectedToken, "hex");

    return crypto.timingSafeEqual(tokenBuffer, expectedBuffer);
};

module.exports = {
    createSlipToken,
    verifySlipToken
};