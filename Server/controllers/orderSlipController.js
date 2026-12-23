const Order = require("../models/Order");
const { verifySlipToken } = require("../utils/orderSlipToken");

const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[char]);

const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-PK");

const generateOrderSlip = async (req, res) => {
    try {
        const { orderNumber } = req.params;
        const { expires, token } = req.query;

        // Verify secure link
        if (!verifySlipToken(orderNumber, expires, token)) {
            return res.status(403).send("Invalid or expired order slip link.");
        }

        // Find order in MongoDB
        const order = await Order.findOne({ orderNumber });

        if (!order) {
            return res.status(404).send("Order not found.");
        }

        const { customer, items, pricing } = order;

        const itemsHTML = items.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <strong>${escapeHTML(item.name)}</strong>
                    ${item.className
                ? `<br><small>${escapeHTML(item.className)}</small>`
                : ""}
                </td>
                <td>Rs. ${formatPrice(item.price)}</td>
                <td>${item.quantity}</td>
                <td>Rs. ${formatPrice(item.itemTotal)}</td>
            </tr>
        `).join("");

        const discountHTML = Number(pricing.discount) > 0
            ? `
                <div class="price-row">
                    <span>Discount</span>
                    <span>- Rs. ${formatPrice(pricing.discount)}</span>
                </div>
            `
            : "";

        const orderDate = order.createdAt
            ? new Date(order.createdAt).toLocaleString("en-PK")
            : "Not available";

        res.set({
            "Cache-Control": "no-store, no-cache, must-revalidate, private",
            "X-Content-Type-Options": "nosniff",
            "Referrer-Policy": "no-referrer",
        });

        return res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Order Slip - ${escapeHTML(order.orderNumber)}</title>

                <style>
                    .hide-actions .actions {
                        display: none !important;
                    }
                    * {
                        box-sizing: border-box;
                    }

                    body {
                        margin: 0;
                        padding: 30px 15px;
                        background: #f5f7fa;
                        font-family: Arial, sans-serif;
                        color: #203653;
                    }

                    .slip {
                        max-width: 800px;
                        margin: auto;
                        padding: 35px;
                        background: white;
                        border: 1px solid #e5eaf0;
                        border-radius: 12px;
                    }

                    .header {
                        text-align: center;
                        border-bottom: 2px solid #203653;
                        padding-bottom: 20px;
                    }

                    h1 {
                        margin: 0 0 8px;
                    }

                    .details {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 20px;
                        margin: 25px 0;
                    }

                    .details p {
                        margin: 7px 0;
                        line-height: 1.5;
                        overflow-wrap: anywhere;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 20px;
                    }

                    th, td {
                        padding: 12px 8px;
                        border-bottom: 1px solid #e5eaf0;
                        text-align: left;
                        overflow-wrap: anywhere;
                    }

                    th {
                        background: #f5f7fa;
                    }

                    .pricing {
                        max-width: 350px;
                        margin: 25px 0 0 auto;
                    }

                    .price-row {
                        display: flex;
                        justify-content: space-between;
                        gap: 15px;
                        padding: 8px 0;
                    }

                    .grand-total {
                        border-top: 2px solid #203653;
                        margin-top: 8px;
                        padding-top: 14px;
                        font-size: 19px;
                        font-weight: bold;
                    }

                    .actions {
                        text-align: center;
                        margin-top: 30px;
                    }

                    button {
                        padding: 12px 25px;
                        background: #203653;
                        color: white;
                        border: 0;
                        border-radius: 6px;
                        cursor: pointer;
                        font-size: 15px;
                    }

                    @media (max-width: 550px) {
                        .slip {
                            padding: 18px;
                        }

                        .details {
                            grid-template-columns: 1fr;
                        }

                        table {
                            font-size: 12px;
                        }

                        th, td {
                            padding: 8px 4px;
                        }
                    }

                    @media print {
                        @page {
                            size: A4 portrait;
                            margin: 7mm;
                        }

                        html,
                        body {
                            width: 100%;
                            margin: 0 !important;
                            padding: 0 !important;
                            background: white !important;
                        }

                        body {
                            -webkit-print-color-adjust: exact;
                            print-color-adjust: exact;
                        }

                        .slip {
                            width: 100% !important;
                            max-width: none !important;
                            margin: 0 !important;
                            padding: 5mm !important;
                            border: none !important;
                            border-radius: 0 !important;
                            box-shadow: none !important;
                            transform: none !important;
                        }

                        .header {
                            padding-bottom: 8px !important;
                        }

                        .header h1 {
                            font-size: 19px !important;
                        }

                        .header p {
                            margin: 5px 0 !important;
                            font-size: 10px !important;
                        }

                        .header h2 {
                            margin: 5px 0 !important;
                            font-size: 15px !important;
                        }

                        .details {
                            gap: 12px !important;
                            margin: 12px 0 !important;
                            font-size: 9px !important;
                        }

                        .details h3,
                        body h3 {
                            margin: 5px 0 !important;
                            font-size: 11px !important;
                        }

                        .details p {
                            margin: 3px 0 !important;
                            line-height: 1.3 !important;
                        }

                        table {
                            margin-top: 8px !important;
                            font-size: 9px !important;
                            table-layout: fixed;
                        }

                        th,
                        td {
                            padding: 5px 4px !important;
                        }

                        th:nth-child(1),
                        td:nth-child(1) {
                            width: 6%;
                        }

                        th:nth-child(2),
                        td:nth-child(2) {
                            width: 40%;
                        }

                        th:nth-child(3),
                        td:nth-child(3) {
                            width: 19%;
                        }

                        th:nth-child(4),
                        td:nth-child(4) {
                            width: 10%;
                        }

                        th:nth-child(5),
                        td:nth-child(5) {
                            width: 25%;
                        }

                        .pricing {
                            margin-top: 10px !important;
                            font-size: 10px !important;
                        }

                        .price-row {
                            padding: 4px 0 !important;
                        }

                        .grand-total {
                            margin-top: 5px !important;
                            padding-top: 8px !important;
                            font-size: 14px !important;
                        }

                        .actions {
                            display: none !important;
                        }
                    }
                </style>
            </head>

            <body>
                <main class="slip">
                    <header class="header">
                        <h1>BAHRIA STATIONERS</h1>
                        <p>Customer Order Slip</p>
                        <h2>${escapeHTML(order.orderNumber)}</h2>
                    </header>

                    <section class="details">
                        <div>
                            <h3>Customer Details</h3>
                            <p><strong>Name:</strong> ${escapeHTML(customer.name)}</p>
                            <p><strong>Phone:</strong> ${escapeHTML(customer.phone)}</p>
                            <p><strong>Email:</strong> ${escapeHTML(customer.email)}</p>
                        </div>

                        <div>
                            <h3>Delivery Details</h3>
                            <p>${escapeHTML(customer.address)}</p>
                            <p>${escapeHTML(customer.city)}</p>
                            <p><strong>Order Date:</strong> ${escapeHTML(orderDate)}</p>
                        </div>
                    </section>

                    <h3>Order Items</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Product</th>
                                <th>Price</th>
                                <th>Qty</th>
                                <th>Total</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${itemsHTML}
                        </tbody>
                    </table>

                    <section class="pricing">
                        <div class="price-row">
                            <span>Subtotal</span>
                            <span>Rs. ${formatPrice(pricing.subtotal)}</span>
                        </div>

                        ${discountHTML}

                        <div class="price-row">
                            <span>Delivery Fee</span>
                            <span>Rs. ${formatPrice(pricing.deliveryCharge)}</span>
                        </div>

                        <div class="price-row grand-total">
                            <span>Grand Total</span>
                            <span>Rs. ${formatPrice(pricing.total)}</span>
                        </div>
                    </section>

                    <div class="actions">
                        <button type="button" id="downloadSlipBtn">
                            Download Slip
                        </button>
                    </div>
                </main>
                <script src="/js/html2canvas.min.js" defer></script>
                <script src="/js/orderSlip.js" defer></script>
            </body>
            </html>
        `);

    } catch (error) {
        console.error("Order slip error:", error);
        return res.status(500).send("Unable to generate order slip.");
    }
};

module.exports = { generateOrderSlip };
