// const transporter = require("../config/mailer");
// const { createSlipToken } = require("../utils/orderSlipToken");

// // Get class name from book ID
// const getClassName = (id, type) => {
//     if (type !== "book") return null;

//     if (id >= 201 && id <= 250) return "Montessori Beginners";
//     if (id >= 251 && id <= 300) return "Montessori Advanced";
//     if (id >= 301 && id <= 350) return "Class Prep";
//     if (id >= 351 && id <= 400) return "Class 1";
//     if (id >= 401 && id <= 450) return "Class 2";
//     if (id >= 451 && id <= 500) return "Class 3";
//     if (id >= 501 && id <= 550) return "Class 4";
//     if (id >= 551 && id <= 600) return "Class 5";
//     if (id >= 601 && id <= 650) return "Class 6";
//     if (id >= 651 && id <= 700) return "Class 7";
//     if (id >= 701 && id <= 750) return "Class 8";

//     return "Other Class";
// };

// // Format prices
// const formatPrice = (amount) =>
//     Number(amount || 0).toLocaleString("en-PK");

// // Escape user-provided content before inserting into HTML
// const escapeHTML = (value = "") =>
//     String(value).replace(/[&<>"']/g, (char) => ({
//         "&": "&amp;",
//         "<": "&lt;",
//         ">": "&gt;",
//         '"': "&quot;",
//         "'": "&#39;",
//     })[char]);

// const sendOrderEmails = async (order) => {

//     const customer = order.customer;
//     const pricing = order.pricing;

//     // Prepare order items
//     const itemsList = order.items.map((item) => {
//         const className =
//             item.className || getClassName(item.id, item.type);

//         return `${item.name}${className ? ` (${className})` : ""} x ${item.quantity} = Rs. ${formatPrice(item.itemTotal)}`;
//     }).join("\n");

//     // WhatsApp confirmation link for owner
//     const whatsappMessage = [
//         `Assalam-o-Alaikum ${customer.name}!`,
//         "",
//         "Your order has been received successfully at BAHRIA STATIONERS.",
//         `Order Number: ${order.orderNumber}`,
//         `Total Amount: Rs. ${formatPrice(pricing.total)}`,
//         "",
//         "Thank you for shopping with us!"
//     ].join("\n");

//     const whatsappNumber = customer.phone.replace(/\D/g, "");

//     const whatsappLink =
//         `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

//     // Generate secure order slip link (valid for 7 days)
//     const expires = Date.now() + 7 * 24 * 60 * 60 * 1000;

//     const slipToken = createSlipToken(
//         order.orderNumber,
//         expires
//     );

//     const backendURL = (process.env.BACKEND_URL || "").replace(/\/$/, "");

//     const orderSlipLink = backendURL
//         ? `${backendURL}/api/orders/${encodeURIComponent(order.orderNumber)}/slip?expires=${expires}&token=${slipToken}`
//         : null;

//     // Customer order items HTML
//     const customerItemsHTML = order.items.map((item) => {
//         const className =
//             item.className || getClassName(item.id, item.type);

//         return `
//             <tr>
//                 <td style="
//                     padding: 13px 8px;
//                     border-bottom: 1px solid #edf0f3;
//                     color: #203653;
//                 ">
//                     <strong>${escapeHTML(item.name)}</strong>

//                     ${className ? `
//                         <br>
//                         <span style="font-size: 11px; color: #58765D;">
//                             ${escapeHTML(className)}
//                         </span>
//                     ` : ""}

//                     <br>

//                     <span style="font-size: 11px; color: #94a3b8;">
//                         Rs. ${formatPrice(item.price)} each
//                     </span>
//                 </td>

//                 <td align="center" style="
//                     padding: 13px 5px;
//                     border-bottom: 1px solid #edf0f3;
//                 ">
//                     ${item.quantity}
//                 </td>

//                 <td align="right" style="
//                     padding: 13px 8px;
//                     border-bottom: 1px solid #edf0f3;
//                     white-space: nowrap;
//                 ">
//                     Rs. ${formatPrice(item.itemTotal)}
//                 </td>
//             </tr>
//         `;
//     }).join("");

//     // Owner order items HTML
//     const ownerItemsHTML = order.items.map((item) => {
//         const className =
//             item.className || getClassName(item.id, item.type);

//         return `
//             <li style="margin-bottom: 14px; line-height: 1.7;">
//                 <strong>${escapeHTML(item.name)}</strong>

//                 ${className ? `
//                     <br>
//                     <span style="color: #58765D;">
//                         ${escapeHTML(className)}
//                     </span>
//                 ` : ""}

//                 <br>
//                 Quantity: ${item.quantity}
//                 <br>
//                 Price: Rs. ${formatPrice(item.price)}
//                 <br>
//                 Total: Rs. ${formatPrice(item.itemTotal)}
//             </li>
//         `;
//     }).join("");

//     // Discount row (only when discount exists)
//     const discountHTML = Number(pricing.discount) > 0
//         ? `
//             <tr>
//                 <td style="padding: 7px 0; color: #64748b;">
//                     Discount
//                 </td>
//                 <td align="right" style="color: #58765D;">
//                     - Rs. ${formatPrice(pricing.discount)}
//                 </td>
//             </tr>
//         `
//         : "";

//     const discountText = Number(pricing.discount) > 0
//         ? `Discount: Rs. ${formatPrice(pricing.discount)}\n`
//         : "";

//     // Shared pricing HTML
//     const pricingHTML = `
//         <table style="
//             width: 100%;
//             border-collapse: collapse;
//             font-size: 13px;
//         ">
//             <tr>
//                 <td style="padding: 7px 0; color: #64748b;">
//                     Subtotal
//                 </td>
//                 <td align="right">
//                     Rs. ${formatPrice(pricing.subtotal)}
//                 </td>
//             </tr>

//             ${discountHTML}

//             <tr>
//                 <td style="padding: 7px 0; color: #64748b;">
//                     Delivery
//                 </td>
//                 <td align="right">
//                     Rs. ${formatPrice(pricing.deliveryCharge)}
//                 </td>
//             </tr>

//             <tr>
//                 <td colspan="2" style="
//                     padding-top: 12px;
//                     border-top: 1px solid #dce2e8;
//                 "></td>
//             </tr>

//             <tr>
//                 <td style="font-size: 16px; font-weight: bold;">
//                     Grand Total
//                 </td>
//                 <td align="right" style="
//                     font-size: 18px;
//                     font-weight: bold;
//                     color: #203653;
//                 ">
//                     Rs. ${formatPrice(pricing.total)}
//                 </td>
//             </tr>
//         </table>
//     `;

//     // CUSTOMER EMAIL
//     const customerEmail = transporter.sendMail({
//         from: process.env.EMAIL_USER,
//         to: customer.email,
//         subject: `Order Confirmation - ${order.orderNumber}`,

//         text: `
// Hello ${customer.name},

// Thank you for ordering from BAHRIA STATIONERS!

// Your order has been received successfully.

// Order Number: ${order.orderNumber}
// Order Status: ${order.status}

// ORDER DETAILS:
// ${itemsList}

// Subtotal: Rs. ${formatPrice(pricing.subtotal)}
// ${discountText}Delivery: Rs. ${formatPrice(pricing.deliveryCharge)}
// Total: Rs. ${formatPrice(pricing.total)}

// DELIVERY DETAILS:
// Name: ${customer.name}
// Phone: ${customer.phone}
// Address: ${customer.address}, ${customer.city}

// Thank you for shopping with us!

// BAHRIA STATIONERS
//         `,

//         html: `
//         <div style="
//             margin: 0;
//             padding: 30px 12px;
//             background-color: #F5F7FA;
//             font-family: Arial, Helvetica, sans-serif;
//             color: #203653;
//         ">

//             <div style="
//                 max-width: 600px;
//                 margin: auto;
//                 background: #ffffff;
//                 border: 1px solid #e5eaf0;
//                 border-radius: 14px;
//                 overflow: hidden;
//             ">

//                 <div style="
//                     background: #203653;
//                     padding: 35px 25px;
//                     text-align: center;
//                     color: #ffffff;
//                 ">
//                     <p style="
//                         margin: 0 0 12px;
//                         font-size: 12px;
//                         font-weight: bold;
//                         letter-spacing: 3px;
//                         color: #cbd5e1;
//                     ">
//                         BAHRIA STATIONERS
//                     </p>

//                     <h1 style="
//                         margin: 0;
//                         font-size: 27px;
//                         color: #ffffff;
//                     ">
//                         Order Confirmed!
//                     </h1>

//                     <p style="
//                         margin: 12px 0 0;
//                         font-size: 14px;
//                         line-height: 22px;
//                         color: #dbe4ee;
//                     ">
//                         Thank you for shopping with us,
//                         ${escapeHTML(customer.name)}!
//                     </p>
//                 </div>

//                 <div style="padding: 28px 24px;">

//                     <p style="
//                         margin: 0 0 20px;
//                         font-size: 14px;
//                         line-height: 23px;
//                         color: #64748b;
//                     ">
//                         Your order has been received successfully.
//                         Here is a summary of your purchase.
//                     </p>

//                     <div style="
//                         padding: 18px;
//                         text-align: center;
//                         background: #f3f7f3;
//                         border: 1px solid #dce8dc;
//                         border-radius: 10px;
//                     ">
//                         <p style="
//                             margin: 0;
//                             font-size: 11px;
//                             font-weight: bold;
//                             color: #58765D;
//                             letter-spacing: 1px;
//                         ">
//                             ORDER NUMBER
//                         </p>

//                         <h2 style="
//                             margin: 10px 0 0;
//                             font-size: 21px;
//                             color: #203653;
//                             word-break: break-word;
//                         ">
//                             ${escapeHTML(order.orderNumber)}
//                         </h2>
//                     </div>

//                     <h3 style="margin: 28px 0 12px; font-size: 17px;">
//                         Your Order
//                     </h3>

//                     <table style="
//                         width: 100%;
//                         border-collapse: collapse;
//                         font-size: 13px;
//                     ">
//                         <thead>
//                             <tr style="background: #f5f7fa;">
//                                 <th align="left" style="padding: 11px 8px;">
//                                     Item
//                                 </th>

//                                 <th align="center" style="padding: 11px 5px;">
//                                     Qty
//                                 </th>

//                                 <th align="right" style="padding: 11px 8px;">
//                                     Total
//                                 </th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             ${customerItemsHTML}
//                         </tbody>
//                     </table>

//                     <div style="
//                         margin-top: 22px;
//                         padding: 18px;
//                         background: #f5f7fa;
//                         border-radius: 10px;
//                     ">
//                         ${pricingHTML}
//                     </div>

//                     <h3 style="margin: 28px 0 12px; font-size: 17px;">
//                         Delivery Details
//                     </h3>

//                     <div style="
//                         padding: 16px;
//                         border: 1px solid #e5eaf0;
//                         border-radius: 10px;
//                         font-size: 13px;
//                         line-height: 23px;
//                     ">
//                         <strong>${escapeHTML(customer.name)}</strong>
//                         <br>
//                         ${escapeHTML(customer.phone)}
//                         <br>
//                         ${escapeHTML(customer.address)}, ${escapeHTML(customer.city)}
//                         <br>
//                         ${escapeHTML(customer.email)}
//                     </div>

//                     <div style="
//                         margin-top: 28px;
//                         padding-top: 22px;
//                         border-top: 1px solid #e5eaf0;
//                         text-align: center;
//                     ">
//                         <p style="
//                             margin: 0;
//                             font-size: 14px;
//                             font-weight: bold;
//                         ">
//                             Thank you for choosing Bahria Stationers!
//                         </p>

//                         <p style="
//                             margin: 9px 0 0;
//                             font-size: 12px;
//                             line-height: 20px;
//                             color: #94a3b8;
//                         ">
//                             We appreciate your order and look forward
//                             to serving you again.
//                         </p>

//                         <p style="
//                             margin: 20px 0 0;
//                             font-size: 11px;
//                             font-weight: bold;
//                             letter-spacing: 1px;
//                             color: #203653;
//                         ">
//                             BAHRIA STATIONERS
//                         </p>
//                     </div>

//                 </div>
//             </div>
//         </div>
//         `,
//     });

//     // OWNER EMAIL
//     const ownerEmail = transporter.sendMail({
//         from: process.env.EMAIL_USER,
//         to: process.env.OWNER_EMAIL,
//         subject: `New Order Received - ${order.orderNumber}`,

//         text: `
// A new order has been received!

// ORDER NUMBER: ${order.orderNumber}

// CUSTOMER DETAILS:
// Name: ${customer.name}
// Email: ${customer.email}
// Phone: ${customer.phone}
// City: ${customer.city}
// Address: ${customer.address}

// ORDER ITEMS:
// ${itemsList}

// Subtotal: Rs. ${formatPrice(pricing.subtotal)}
// ${discountText}Delivery: Rs. ${formatPrice(pricing.deliveryCharge)}
// Total: Rs. ${formatPrice(pricing.total)}

// SEND WHATSAPP CONFIRMATION:
// ${whatsappLink}

// GENERATE ORDER SLIP:
// ${orderSlipLink || "Order slip link unavailable. Please configure BACKEND_URL."}

// BAHRIA STATIONERS
//         `,

//         html: `
//         <div style="
//             font-family: Arial, sans-serif;
//             color: #203653;
//             max-width: 600px;
//             padding: 20px;
//             border: 1px solid #e5eaf0;
//             border-radius: 12px;
//         ">

//             <div style="
//                 background: #203653;
//                 color: white;
//                 padding: 25px;
//                 border-radius: 8px;
//                 text-align: center;
//             ">
//                 <h2 style="margin: 0; color: white;">
//                     New Order Received!
//                 </h2>

//                 <p style="margin-bottom: 0; color: #dbe4ee;">
//                     BAHRIA STATIONERS
//                 </p>
//             </div>

//             <h3>Order: ${escapeHTML(order.orderNumber)}</h3>

//             <h3>Customer Details</h3>

//             <p style="line-height: 1.8;">
//                 <strong>Name:</strong> ${escapeHTML(customer.name)}<br>
//                 <strong>Email:</strong> ${escapeHTML(customer.email)}<br>
//                 <strong>Phone:</strong> ${escapeHTML(customer.phone)}<br>
//                 <strong>City:</strong> ${escapeHTML(customer.city)}<br>
//                 <strong>Address:</strong> ${escapeHTML(customer.address)}
//             </p>

//             <h3>Order Items</h3>

//             <ul style="line-height: 1.8;">
//                 ${ownerItemsHTML}
//             </ul>

//             <h3>Payment Summary</h3>

//             <div style="
//                 padding: 15px;
//                 background: #f5f7fa;
//                 border-radius: 8px;
//             ">
//                 ${pricingHTML}
//             </div>

//             <div style="margin-top: 25px; text-align: center;">
//                 <a
//                     href="${escapeHTML(whatsappLink)}"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     style="
//                         display: inline-block;
//                         padding: 13px 22px;
//                         background: #203653;
//                         color: white;
//                         text-decoration: none;
//                         border-radius: 6px;
//                         font-weight: bold;
//                     "
//                 >
//                     Send WhatsApp Confirmation
//                 </a>
//             </div>

//             ${orderSlipLink ? `
//                 <div style="margin-top: 15px; text-align: center;">
//                     <a
//                         href="${escapeHTML(orderSlipLink)}"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         style="
//                             display: inline-block;
//                             padding: 13px 22px;
//                             background: #58765D;
//                             color: white;
//                             text-decoration: none;
//                             border-radius: 6px;
//                             font-weight: bold;
//                         "
//                     >
//                         Generate Order Slip
//                     </a>
//                 </div>
//             ` : `
//                 <p style="
//                     margin-top: 15px;
//                     color: #b45309;
//                     text-align: center;
//                     font-size: 13px;
//                 ">
//                     Order slip unavailable. Please configure BACKEND_URL.
//                 </p>
//             `}

//             <p style="
//                 margin-top: 25px;
//                 text-align: center;
//                 font-weight: bold;
//             ">
//                 BAHRIA STATIONERS
//             </p>

//         </div>
//         `,
//     });

//     // Send both emails
//     return Promise.allSettled([
//         customerEmail,
//         ownerEmail,
//     ]);
// };

// module.exports = sendOrderEmails;


const transporter = require("../config/mailer");
const { createSlipToken } = require("../utils/orderSlipToken");

// Get class name from book ID
const getClassName = (id, type) => {
    if (type !== "book") return null;

    if (id >= 201 && id <= 250) return "Montessori Beginners";
    if (id >= 251 && id <= 300) return "Montessori Advanced";
    if (id >= 301 && id <= 350) return "Class Prep";
    if (id >= 351 && id <= 400) return "Class 1";
    if (id >= 401 && id <= 450) return "Class 2";
    if (id >= 451 && id <= 500) return "Class 3";
    if (id >= 501 && id <= 550) return "Class 4";
    if (id >= 551 && id <= 600) return "Class 5";
    if (id >= 601 && id <= 650) return "Class 6";
    if (id >= 651 && id <= 700) return "Class 7";
    if (id >= 701 && id <= 750) return "Class 8";

    return "Other Class";
};

// Format prices
const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-PK");

// Escape user-provided content before inserting into HTML
const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[char]);

const sendOrderEmails = async (order) => {

    const customer = order.customer;
    const pricing = order.pricing;

    // Prepare order items
    const itemsList = order.items.map((item) => {
        const className =
            item.className || getClassName(item.id, item.type);

        return `${item.name}${className ? ` (${className})` : ""} x ${item.quantity} = Rs. ${formatPrice(item.itemTotal)}`;
    }).join("\n");

    // WhatsApp message for delivery manager / rider
    const deliveryMessage = [
        "ASSALAM-O-ALAIKUM!",
        "",
        "NEW DELIVERY ORDER - BAHRIA STATIONERS",
        "Please review the order details below and coordinate delivery with the customer.",
        "",
        "==============================",
        "ORDER INFORMATION",
        "==============================",
        `Order Number: ${order.orderNumber}`,
        `Order Total: Rs. ${formatPrice(pricing.total)}`,
        "",
        "==============================",
        "CUSTOMER / DELIVERY DETAILS",
        "==============================",
        `Customer Name: ${customer.name}`,
        `Customer Phone: ${customer.phone}`,
        `City: ${customer.city}`,
        `Full Address: ${customer.address}, ${customer.city}`,
        "",
        "==============================",
        "ORDER ITEMS",
        "==============================",
        itemsList,
        "",
        "==============================",
        "DELIVERY INSTRUCTIONS",
        "==============================",
        "1. Please contact the customer on the phone number above.",
        "2. Confirm the delivery address and coordinate a suitable delivery time.",
        "3. Deliver the listed items and collect the order amount, if applicable.",
        "",
        "Thank you!",
        "BAHRIA STATIONERS",
    ].join("\n");

    const deliveryNumber = (process.env.DELIVERY_CONTACT_NUMBER || "")
        .replace(/\D/g, "");

    const whatsappLink = deliveryNumber
        ? `https://wa.me/${deliveryNumber}?text=${encodeURIComponent(deliveryMessage)}`
        : null;

    // Generate secure order slip link (valid for 7 days)
    const expires = Date.now() + 7 * 24 * 60 * 60 * 1000;

    const slipToken = createSlipToken(
        order.orderNumber,
        expires
    );

    const backendURL = (process.env.BACKEND_URL || "").replace(/\/$/, "");

    const orderSlipLink = backendURL
        ? `${backendURL}/api/orders/${encodeURIComponent(order.orderNumber)}/slip?expires=${expires}&token=${slipToken}`
        : null;

    // Customer order items HTML
    const customerItemsHTML = order.items.map((item) => {
        const className =
            item.className || getClassName(item.id, item.type);

        return `
            <tr>
                <td style="
                    padding: 13px 8px;
                    border-bottom: 1px solid #edf0f3;
                    color: #203653;
                ">
                    <strong>${escapeHTML(item.name)}</strong>

                    ${className ? `
                        <br>
                        <span style="font-size: 11px; color: #58765D;">
                            ${escapeHTML(className)}
                        </span>
                    ` : ""}

                    <br>

                    <span style="font-size: 11px; color: #94a3b8;">
                        Rs. ${formatPrice(item.price)} each
                    </span>
                </td>

                <td align="center" style="
                    padding: 13px 5px;
                    border-bottom: 1px solid #edf0f3;
                ">
                    ${item.quantity}
                </td>

                <td align="right" style="
                    padding: 13px 8px;
                    border-bottom: 1px solid #edf0f3;
                    white-space: nowrap;
                ">
                    Rs. ${formatPrice(item.itemTotal)}
                </td>
            </tr>
        `;
    }).join("");

    // Owner order items HTML
    const ownerItemsHTML = order.items.map((item) => {
        const className =
            item.className || getClassName(item.id, item.type);

        return `
            <li style="margin-bottom: 14px; line-height: 1.7;">
                <strong>${escapeHTML(item.name)}</strong>

                ${className ? `
                    <br>
                    <span style="color: #58765D;">
                        ${escapeHTML(className)}
                    </span>
                ` : ""}

                <br>
                Quantity: ${item.quantity}
                <br>
                Price: Rs. ${formatPrice(item.price)}
                <br>
                Total: Rs. ${formatPrice(item.itemTotal)}
            </li>
        `;
    }).join("");

    // Discount row (only when discount exists)
    const discountHTML = Number(pricing.discount) > 0
        ? `
            <tr>
                <td style="padding: 7px 0; color: #64748b;">
                    Discount
                </td>
                <td align="right" style="color: #58765D;">
                    - Rs. ${formatPrice(pricing.discount)}
                </td>
            </tr>
        `
        : "";

    const discountText = Number(pricing.discount) > 0
        ? `Discount: Rs. ${formatPrice(pricing.discount)}\n`
        : "";

    // Shared pricing HTML
    const pricingHTML = `
        <table style="
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
        ">
            <tr>
                <td style="padding: 7px 0; color: #64748b;">
                    Subtotal
                </td>
                <td align="right">
                    Rs. ${formatPrice(pricing.subtotal)}
                </td>
            </tr>

            ${discountHTML}

            <tr>
                <td style="padding: 7px 0; color: #64748b;">
                    Delivery
                </td>
                <td align="right">
                    Rs. ${formatPrice(pricing.deliveryCharge)}
                </td>
            </tr>

            <tr>
                <td colspan="2" style="
                    padding-top: 12px;
                    border-top: 1px solid #dce2e8;
                "></td>
            </tr>

            <tr>
                <td style="font-size: 16px; font-weight: bold;">
                    Grand Total
                </td>
                <td align="right" style="
                    font-size: 18px;
                    font-weight: bold;
                    color: #203653;
                ">
                    Rs. ${formatPrice(pricing.total)}
                </td>
            </tr>
        </table>
    `;
    // CUSTOMER EMAIL
    const customerEmail = transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: customer.email,
        subject: `Order Confirmation - ${order.orderNumber}`,

        text: `
Hello ${customer.name},

Thank you for ordering from BAHRIA STATIONERS!

Your order has been received successfully.

Order Number: ${order.orderNumber}
Order Status: ${order.status}

ORDER DETAILS:
${itemsList}

Subtotal: Rs. ${formatPrice(pricing.subtotal)}
${discountText}Delivery: Rs. ${formatPrice(pricing.deliveryCharge)}
Total: Rs. ${formatPrice(pricing.total)}

DELIVERY DETAILS:
Name: ${customer.name}
Phone: ${customer.phone}
Address: ${customer.address}, ${customer.city}

Thank you for shopping with us!

BAHRIA STATIONERS
        `,

        html: `
        <div style="
            margin: 0;
            padding: 30px 12px;
            background-color: #F5F7FA;
            font-family: Arial, Helvetica, sans-serif;
            color: #203653;
        ">

            <div style="
                max-width: 600px;
                margin: auto;
                background: #ffffff;
                border: 1px solid #e5eaf0;
                border-radius: 14px;
                overflow: hidden;
            ">

                <div style="
                    background: #203653;
                    padding: 35px 25px;
                    text-align: center;
                    color: #ffffff;
                ">
                    <p style="
                        margin: 0 0 12px;
                        font-size: 12px;
                        font-weight: bold;
                        letter-spacing: 3px;
                        color: #cbd5e1;
                    ">
                        BAHRIA STATIONERS
                    </p>

                    <h1 style="
                        margin: 0;
                        font-size: 27px;
                        color: #ffffff;
                    ">
                        Order Confirmed!
                    </h1>

                    <p style="
                        margin: 12px 0 0;
                        font-size: 14px;
                        line-height: 22px;
                        color: #dbe4ee;
                    ">
                        Thank you for shopping with us,
                        ${escapeHTML(customer.name)}!
                    </p>
                </div>

                <div style="padding: 28px 24px;">

                    <p style="
                        margin: 0 0 20px;
                        font-size: 14px;
                        line-height: 23px;
                        color: #64748b;
                    ">
                        Your order has been received successfully.
                        Here is a summary of your purchase.
                    </p>

                    <div style="
                        padding: 18px;
                        text-align: center;
                        background: #f3f7f3;
                        border: 1px solid #dce8dc;
                        border-radius: 10px;
                    ">
                        <p style="
                            margin: 0;
                            font-size: 11px;
                            font-weight: bold;
                            color: #58765D;
                            letter-spacing: 1px;
                        ">
                            ORDER NUMBER
                        </p>

                        <h2 style="
                            margin: 10px 0 0;
                            font-size: 21px;
                            color: #203653;
                            word-break: break-word;
                        ">
                            ${escapeHTML(order.orderNumber)}
                        </h2>
                    </div>

                    <h3 style="margin: 28px 0 12px; font-size: 17px;">
                        Your Order
                    </h3>

                    <table style="
                        width: 100%;
                        border-collapse: collapse;
                        font-size: 13px;
                    ">
                        <thead>
                            <tr style="background: #f5f7fa;">
                                <th align="left" style="padding: 11px 8px;">
                                    Item
                                </th>

                                <th align="center" style="padding: 11px 5px;">
                                    Qty
                                </th>

                                <th align="right" style="padding: 11px 8px;">
                                    Total
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            ${customerItemsHTML}
                        </tbody>
                    </table>

                    <div style="
                        margin-top: 22px;
                        padding: 18px;
                        background: #f5f7fa;
                        border-radius: 10px;
                    ">
                        ${pricingHTML}
                    </div>

                    <h3 style="margin: 28px 0 12px; font-size: 17px;">
                        Delivery Details
                    </h3>

                    <div style="
                        padding: 16px;
                        border: 1px solid #e5eaf0;
                        border-radius: 10px;
                        font-size: 13px;
                        line-height: 23px;
                    ">
                        <strong>${escapeHTML(customer.name)}</strong>
                        <br>
                        ${escapeHTML(customer.phone)}
                        <br>
                        ${escapeHTML(customer.address)}, ${escapeHTML(customer.city)}
                        <br>
                        ${escapeHTML(customer.email)}
                    </div>

                    <div style="
                        margin-top: 28px;
                        padding-top: 22px;
                        border-top: 1px solid #e5eaf0;
                        text-align: center;
                    ">
                        <p style="
                            margin: 0;
                            font-size: 14px;
                            font-weight: bold;
                        ">
                            Thank you for choosing Bahria Stationers!
                        </p>

                        <p style="
                            margin: 9px 0 0;
                            font-size: 12px;
                            line-height: 20px;
                            color: #94a3b8;
                        ">
                            We appreciate your order and look forward
                            to serving you again.
                        </p>

                        <p style="
                            margin: 20px 0 0;
                            font-size: 11px;
                            font-weight: bold;
                            letter-spacing: 1px;
                            color: #203653;
                        ">
                            BAHRIA STATIONERS
                        </p>
                    </div>

                </div>
            </div>
        </div>
        `,
    });
    // OWNER EMAIL
    const ownerEmail = transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.OWNER_EMAIL,
        subject: `New Order Received - ${order.orderNumber}`,

        text: `
A new order has been received!

ORDER NUMBER: ${order.orderNumber}

CUSTOMER DETAILS:
Name: ${customer.name}
Email: ${customer.email}
Phone: ${customer.phone}
City: ${customer.city}
Address: ${customer.address}

ORDER ITEMS:
${itemsList}

Subtotal: Rs. ${formatPrice(pricing.subtotal)}
${discountText}Delivery: Rs. ${formatPrice(pricing.deliveryCharge)}
Total: Rs. ${formatPrice(pricing.total)}

SEND ORDER TO DELIVERY MANAGER:
${whatsappLink || "Delivery WhatsApp number not configured. Please add DELIVERY_CONTACT_NUMBER to backend/.env."}

GENERATE ORDER SLIP:
${orderSlipLink || "Order slip link unavailable. Please configure BACKEND_URL."}

BAHRIA STATIONERS
        `,

        html: `
        <div style="
            font-family: Arial, sans-serif;
            color: #203653;
            max-width: 600px;
            padding: 20px;
            border: 1px solid #e5eaf0;
            border-radius: 12px;
        ">

            <div style="
                background: #203653;
                color: white;
                padding: 25px;
                border-radius: 8px;
                text-align: center;
            ">
                <h2 style="margin: 0; color: white;">
                    New Order Received!
                </h2>

                <p style="margin-bottom: 0; color: #dbe4ee;">
                    BAHRIA STATIONERS
                </p>
            </div>

            <h3>Order: ${escapeHTML(order.orderNumber)}</h3>

            <h3>Customer Details</h3>

            <p style="line-height: 1.8;">
                <strong>Name:</strong> ${escapeHTML(customer.name)}<br>
                <strong>Email:</strong> ${escapeHTML(customer.email)}<br>
                <strong>Phone:</strong> ${escapeHTML(customer.phone)}<br>
                <strong>City:</strong> ${escapeHTML(customer.city)}<br>
                <strong>Address:</strong> ${escapeHTML(customer.address)}
            </p>

            <h3>Order Items</h3>

            <ul style="line-height: 1.8;">
                ${ownerItemsHTML}
            </ul>

            <h3>Payment Summary</h3>

            <div style="
                padding: 15px;
                background: #f5f7fa;
                border-radius: 8px;
            ">
                ${pricingHTML}
            </div>

            ${whatsappLink ? `
                <div style="margin-top: 25px; text-align: center;">
                    <a
                        href="${escapeHTML(whatsappLink)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        style="
                            display: inline-block;
                            padding: 13px 22px;
                            background: #203653;
                            color: white;
                            text-decoration: none;
                            border-radius: 6px;
                            font-weight: bold;
                        "
                    >
                        Send Order to Delivery Manager
                    </a>
                </div>
            ` : `
                <p style="
                    margin-top: 15px;
                    color: #b45309;
                    text-align: center;
                    font-size: 13px;
                ">
                    Delivery WhatsApp number not configured. Please add DELIVERY_CONTACT_NUMBER to backend/.env.
                </p>
            `}

            ${orderSlipLink ? `
                <div style="margin-top: 15px; text-align: center;">
                    <a
                        href="${escapeHTML(orderSlipLink)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        style="
                            display: inline-block;
                            padding: 13px 22px;
                            background: #58765D;
                            color: white;
                            text-decoration: none;
                            border-radius: 6px;
                            font-weight: bold;
                        "
                    >
                        Generate Order Slip
                    </a>
                </div>
            ` : `
                <p style="
                    margin-top: 15px;
                    color: #b45309;
                    text-align: center;
                    font-size: 13px;
                ">
                    Order slip unavailable. Please configure BACKEND_URL.
                </p>
            `}

            <p style="
                margin-top: 25px;
                text-align: center;
                font-weight: bold;
            ">
                BAHRIA STATIONERS
            </p>

        </div>
        `,
    });

    // Send both emails
    return Promise.allSettled([
        customerEmail,
        ownerEmail,
    ]);
};

module.exports = sendOrderEmails;