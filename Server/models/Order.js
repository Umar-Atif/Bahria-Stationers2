const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: true,
            unique: true,
        },

        customer: {
            name: {
                type: String,
                required: true,
                trim: true,
            },
            email: {
                type: String,
                required: true,
                trim: true,
                lowercase: true,
            },
            phone: {
                type: String,
                required: true,
            },
            city: {
                type: String,
                required: true,
            },
            address: {
                type: String,
                required: true,
            },
        },

        items: [
            {
                id: {
                    type: Number,
                    required: true,
                },
                type: {
                    type: String,
                    enum: ["book", "copy", "stationery"],
                    required: true,
                },
                name: {
                    type: String,
                    required: true,
                },
                className: {
                    type: String,
                    default: null,
                },
                price: {
                    type: Number,
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                },
                itemTotal: {
                    type: Number,
                    required: true,
                },
            },
        ],

        pricing: {
            subtotal: Number,
            deliveryCharge: Number,
            discountPercentage: Number,
            discount: Number,
            total: Number,
        },

        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
            default: "Pending",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Order", orderSchema);