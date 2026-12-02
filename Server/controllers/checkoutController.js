const crypto = require("crypto");

const products = require("../data/products");
const pricing = require("../config/pricing");
const Order = require("../models/Order");
const sendOrderEmails = require("../services/emailService");

const normalizePhone = (phone) => {
    let digits = String(phone || "").replace(/\D/g, "");

    if (digits.startsWith("0092")) {
        digits = digits.slice(4);
    } else if (digits.startsWith("92")) {
        digits = digits.slice(2);
    } else if (digits.startsWith("0")) {
        digits = digits.slice(1);
    }

    if (!/^3\d{9}$/.test(digits)) {
        return null;
    }

    return `+92${digits}`;
};

// Identify book class through product ID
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

const createCheckout = async (req, res) => {
    try {
        const { customer, items } = req.body;

        // Validate customer and cart
        if (!customer || !Array.isArray(items)) {
            return res.status(400).json({
                success: false,
                message: "Customer details and cart items are required.",
            });
        }

        const { name, email, phone, city, address } = customer;

        // Validate customer details
        if (
            typeof name !== "string" ||
            name.trim().length < 2 ||
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            typeof phone !== "string" ||
            typeof city !== "string" ||
            city.trim().length < 2 ||
            typeof address !== "string" ||
            address.trim().length < 8
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid customer and delivery details.",
            });
        }

        // Normalize Pakistani mobile number
        const normalizedPhone = normalizePhone(phone);

        if (!normalizedPhone) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid Pakistani mobile number.",
            });
        }

        // Validate cart
        if (items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty.",
            });
        }

        if (items.length > 50) {
            return res.status(400).json({
                success: false,
                message: "Too many different products in your cart.",
            });
        }

        let verifiedItems = [];
        const seenProducts = new Set();
        let subtotal = 0;

        // Verify products using backend catalog
        for (const item of items) {
            if (!item || typeof item !== "object" || Array.isArray(item)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid cart item.",
                });
            }

            const { id, type, quantity } = item;
            const productKey = `${type}-${id}`;

            if (seenProducts.has(productKey)) {
                return res.status(400).json({
                    success: false,
                    message: "Duplicate products are not allowed.",
                });
            }

            seenProducts.add(productKey);

            if (
                !Number.isInteger(Number(id)) ||
                !["book", "copy", "stationery"].includes(type) ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 100
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product or quantity.",
                });
            }

            const product = products.find(
                (p) => p.id === Number(id) && p.type === type
            );

            if (!product) {
                return res.status(400).json({
                    success: false,
                    message: "Product not found.",
                });
            }

            const itemTotal = product.price * quantity;

            verifiedItems.push({
                id: product.id,
                type: product.type,
                name: product.name,
                className: getClassName(product.id, product.type),
                price: product.price,
                quantity,
                itemTotal,
            });

            subtotal += itemTotal;

            if (!Number.isSafeInteger(subtotal)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid order subtotal.",
                });
            }
        }

        // Validate pricing configuration
        const deliveryCharge = pricing.deliveryCharge;
        const discountPercentage = pricing.discountPercentage;

        if (
            !Number.isSafeInteger(deliveryCharge) ||
            deliveryCharge < 0 ||
            !Number.isFinite(discountPercentage) ||
            discountPercentage < 0 ||
            discountPercentage > 100
        ) {
            return res.status(500).json({
                success: false,
                message: "Invalid pricing configuration.",
            });
        }

        // Calculate discount and total
        const discount = Math.round(
            (subtotal * discountPercentage) / 100
        );

        const total = subtotal + deliveryCharge - discount;

        if (!Number.isSafeInteger(total) || total < 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid order total.",
            });
        }

        // Generate unique order number
        const orderNumber = `BS-${Date.now()}-${crypto
            .randomBytes(3)
            .toString("hex")
            .toUpperCase()}`;

        // Save order in MongoDB first
        const order = await Order.create({
            orderNumber,

            customer: {
                name: name.trim(),
                email: email.trim().toLowerCase(),
                phone: normalizedPhone,
                city: city.trim(),
                address: address.trim(),
            },

            items: verifiedItems,

            pricing: {
                subtotal,
                deliveryCharge,
                discountPercentage,
                discount,
                total,
            },
        });

        // Send customer and owner email notifications
        let customerEmailSent = false;
        let ownerEmailSent = false;

        try {
            const emailResults = await sendOrderEmails(order);

            customerEmailSent =
                emailResults[0].status === "fulfilled";

            ownerEmailSent =
                emailResults[1].status === "fulfilled";

            if (!customerEmailSent || !ownerEmailSent) {
                console.error("One or more order emails failed:", {
                    customer: emailResults[0].status,
                    owner: emailResults[1].status,
                });
            }
        } catch (emailError) {
            console.error("Order email error:", emailError.message);
        }

        // Successful order response
        return res.status(201).json({
            success: true,
            message: "Your order has been placed successfully!",

            order: {
                orderNumber: order.orderNumber,
                status: order.status,
                customer: order.customer,
                items: order.items,
                pricing: order.pricing,
                createdAt: order.createdAt,
            },

            emailNotifications: {
                customer: customerEmailSent,
                owner: ownerEmailSent,
            },
        });

    } catch (error) {
        console.error("Checkout error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to place your order. Please try again.",
        });
    }
};

module.exports = { createCheckout };