import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Check,
    MapPin,
    Package,
    Trash2,
    Plus,
    Home,
    Briefcase,
    Printer,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { getPricing, submitCheckout } from "../services/checkoutService";

const STORAGE_KEY = "bahria-saved-addresses";
const EMAIL_STORAGE_KEY = "bahria-customer-email";

const emptyAddress = {
    label: "Home",
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
};

function normalizePhone(phone) {
    let digits = phone.replace(/\D/g, "");

    if (digits.startsWith("0092")) {
        digits = digits.slice(4);
    } else if (digits.startsWith("92")) {
        digits = digits.slice(2);
    } else if (digits.startsWith("0")) {
        digits = digits.slice(1);
    }

    return digits.length === 10 && digits.startsWith("3")
        ? `+92${digits}`
        : null;
}

function formatPrice(amount) {
    return Number(amount || 0).toLocaleString("en-PK");
}

const getClassName = (id, type) => {
    if (type !== "book") return null;

    const bookId = Number(id);

    if (bookId >= 201 && bookId <= 250) return "Montessori Beginners";
    if (bookId >= 251 && bookId <= 300) return "Montessori Advanced";
    if (bookId >= 301 && bookId <= 350) return "Class Prep";
    if (bookId >= 351 && bookId <= 400) return "Class 1";
    if (bookId >= 401 && bookId <= 450) return "Class 2";
    if (bookId >= 451 && bookId <= 500) return "Class 3";
    if (bookId >= 501 && bookId <= 550) return "Class 4";
    if (bookId >= 551 && bookId <= 600) return "Class 5";
    if (bookId >= 601 && bookId <= 650) return "Class 6";
    if (bookId >= 651 && bookId <= 700) return "Class 7";
    if (bookId >= 701 && bookId <= 750) return "Class 8";

    return "Other Class";
};

function Checkout() {
    const { cartItems, clearCart } = useCart();

    const [pricing, setPricing] = useState(null);

    useEffect(() => {
        getPricing()
            .then((data) => {
                if (data.success) {
                    setPricing(data.pricing);
                }
            })
            .catch((error) => {
                console.error("Pricing fetch error:", error);
            });
    }, []);

    const [savedAddresses, setSavedAddresses] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            const oldEmail = localStorage.getItem(EMAIL_STORAGE_KEY) || "";
            const addresses = Array.isArray(saved)
                ? saved.map((address) => ({
                    ...address,
                    email: address.email || oldEmail,
                }))
                : [];

            localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses));
            return addresses;
        } catch {
            return [];
        }
    });

    const [selectedAddress, setSelectedAddress] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(emptyAddress);

    const [phoneError, setPhoneError] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [checkoutError, setCheckoutError] = useState("");
    const [placedOrder, setPlacedOrder] = useState(null);

    const saveAddresses = (addresses) => {
        setSavedAddresses(addresses);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setCheckoutError("");

        if (name === "phone") {
            setPhoneError("");
        }
    };

    const handleSaveAddress = (e) => {
        e.preventDefault();

        const normalizedPhone = normalizePhone(form.phone);
        const normalizedEmail = form.email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            setCheckoutError("Please enter a valid email address.");
            return;
        }

        if (!normalizedPhone) {
            setPhoneError("Enter a valid Pakistani mobile number.");
            return;
        }

        if (
            form.name.trim().length < 2 ||
            form.city.trim().length < 2 ||
            form.address.trim().length < 8
        ) {
            setCheckoutError("Please enter complete delivery details.");
            return;
        }

        const duplicate = savedAddresses.some(
            (address) =>
                address.phone === normalizedPhone &&
                address.name.trim().toLowerCase() ===
                form.name.trim().toLowerCase() &&
                address.address.trim().toLowerCase() ===
                form.address.trim().toLowerCase()
        );

        if (duplicate) {
            setPhoneError("This address is already saved.");
            return;
        }

        const newAddress = {
            ...form,
            name: form.name.trim(),
            email: normalizedEmail,
            phone: normalizedPhone,
            city: form.city.trim(),
            address: form.address.trim(),
            id: Date.now(),
        };

        saveAddresses([...savedAddresses, newAddress]);

        setSelectedAddress(newAddress.id);
        setForm(emptyAddress);
        setPhoneError("");
        setCheckoutError("");
        setShowForm(false);
    };

    const handleDeleteAddress = (id) => {
        const updated = savedAddresses.filter(
            (address) => address.id !== id
        );

        saveAddresses(updated);

        if (selectedAddress === id) {
            setSelectedAddress(null);
        }

        if (updated.length === 0) {
            setShowForm(true);
        }
    };

    const activeAddress = savedAddresses.find(
        (address) => address.id === selectedAddress
    );

    const handlePlaceOrder = async () => {
        if (!activeAddress) {
            setCheckoutError(
                "Please select an address first or add a new address to continue."
            );
            return;
        }

        if (!cartItems.length) {
            setCheckoutError(
                "Your cart is empty. Please add some items to your cart before proceeding."
            );
            return;
        }

        if (cartItems.length === 0 || isSubmitting) {
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(activeAddress.email || "")) {
            setCheckoutError("Please add a valid email address to this delivery address.");
            return;
        }

        setCheckoutError("");
        setIsSubmitting(true);

        try {
            const orderData = {
                customer: {
                    name: activeAddress.name,
                    email: activeAddress.email.trim().toLowerCase(),
                    phone: activeAddress.phone,
                    city: activeAddress.city,
                    address: activeAddress.address,
                },
                items: cartItems.map((item) => ({
                    id: item.id,
                    type: item.type,
                    quantity: item.quantity,
                })),
            };

            const result = await submitCheckout(orderData);

            if (!result?.success || !result?.order?.orderNumber) {
                throw new Error(
                    result?.message || "Unable to place your order."
                );
            }

            setPlacedOrder(result.order);
            clearCart();
        } catch (error) {
            setCheckoutError(
                error.response?.data?.message ||
                error.message ||
                "Unable to place your order. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handlePrintOrder = () => {
        window.print();
    };

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const discount = pricing
        ? Math.round((subtotal * pricing.discountPercentage) / 100)
        : 0;

    const deliveryCharge = pricing?.deliveryCharge ?? 0;

    const finalTotal = subtotal + deliveryCharge - discount;

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#77917A] focus:ring-2 focus:ring-[#77917A]/10";

    // ORDER SUCCESS SCREEN
    if (placedOrder) {
        const orderPricing = placedOrder.pricing || {};
        const orderCustomer = placedOrder.customer || {};

        return (
            <main className="min-h-screen bg-[#F5F7FA] px-4 py-12 text-[#203653]">

                <style>{`
                    button,
                    a,
                    [role="button"],
                    input[type="radio"] {
                        cursor: pointer;
                    }

                    button:disabled {
                        cursor: not-allowed;
                    }                             
@media print {
    @page {
        size: A4 portrait;
        margin: 8mm;
    }

    html,
    body,
    #root {
        width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: visible !important;
        background: white !important;
    }

    /* Keep only ancestors that contain the order slip */
    body *:has(.print-order-slip) {
        display: contents !important;
    }

    /* Remove everything outside the order slip */
    body *:not(:has(.print-order-slip)):not(.print-order-slip):not(.print-order-slip *) {
        display: none !important;
    }

    .print-order-slip {
        display: block !important;
        position: static !important;
        width: 100% !important;
        max-width: none !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: visible !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        zoom: 1 !important;
        transform: none !important;
        break-inside: avoid !important;
        page-break-inside: avoid !important;
    }

    .no-print {
        display: none !important;
    }

    * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }
}


                `}</style>

                <div className="mx-auto max-w-2xl">

                    <section className="print-order-slip overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                        {/* Header */}
                        <div className="bg-[#203653] px-6 py-10 text-center text-white sm:px-10">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
                                <Check size={32} />
                            </div>

                            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-white/65">
                                BAHRIA STATIONERS
                            </p>

                            <h1 className="mt-2 text-3xl font-black tracking-tight">
                                Order Placed!
                            </h1>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/75">
                                Thank you, {orderCustomer.name}. Your order has
                                been received successfully.
                            </p>

                        </div>

                        <div className="space-y-6 p-5 sm:p-8">

                            {/* Order Number */}
                            <div className="rounded-2xl border border-[#77917A]/30 bg-[#77917A]/5 p-5 text-center">

                                <p className="text-xs font-bold uppercase tracking-wide text-[#58765D]">
                                    Your Order Number
                                </p>

                                <p className="mt-2 break-all text-xl font-black tracking-wide">
                                    {placedOrder.orderNumber}
                                </p>

                                <p className="mt-2 text-xs text-slate-500">
                                    Keep this number for future reference.
                                </p>

                            </div>

                            {/* Order Details */}
                            <div>

                                <h2 className="text-sm font-extrabold">
                                    Order Details
                                </h2>

                                <div className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-100 px-4">

                                    {placedOrder.items?.map((item) => (
                                        <div
                                            key={`${item.type}-${item.id}`}
                                            className="flex items-start justify-between gap-4 py-3"
                                        >

                                            <div>
                                                <p className="text-sm font-bold">
                                                    {item.name}
                                                </p>

                                                {item.className && (
                                                    <p className="mt-1 text-xs text-[#58765D]">
                                                        {item.className}
                                                    </p>
                                                )}

                                                <p className="mt-1 text-xs text-slate-500">
                                                    Quantity: {item.quantity} ×
                                                    Rs. {formatPrice(item.price)}
                                                </p>
                                            </div>

                                            <p className="whitespace-nowrap text-sm font-bold">
                                                Rs. {formatPrice(item.itemTotal)}
                                            </p>

                                        </div>
                                    ))}

                                </div>

                            </div>

                            {/* Pricing */}
                            <div className="space-y-3 border-t border-slate-200 pt-5">

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">
                                        Subtotal
                                    </span>

                                    <span className="font-semibold">
                                        Rs. {formatPrice(orderPricing.subtotal)}
                                    </span>
                                </div>

                                {Number(orderPricing.discount) > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">
                                            Discount ({orderPricing.discountPercentage}%)
                                        </span>

                                        <span className="font-semibold text-[#58765D]">
                                            - Rs. {formatPrice(orderPricing.discount)}
                                        </span>
                                    </div>
                                )}

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">
                                        Delivery Fee
                                    </span>

                                    <span className="font-semibold">
                                        Rs. {formatPrice(orderPricing.deliveryCharge)}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-200 pt-4">

                                    <span className="font-extrabold">
                                        Total
                                    </span>

                                    <span className="text-xl font-black">
                                        Rs. {formatPrice(orderPricing.total)}
                                    </span>

                                </div>

                            </div>

                            {/* Delivery Details */}
                            <div className="rounded-xl bg-[#F5F7FA] p-4">

                                <p className="text-sm font-bold">
                                    Delivery Details
                                </p>

                                <p className="mt-2 text-sm font-semibold">
                                    {orderCustomer.name}
                                </p>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    {orderCustomer.address}, {orderCustomer.city}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    {orderCustomer.phone}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    {orderCustomer.email}
                                </p>

                            </div>

                            {/* Footer */}
                            <div className="border-t border-slate-200 pt-5 text-center">

                                <p className="text-sm font-bold text-[#203653]">
                                    Thank you for shopping with Bahria Stationers!
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    Please keep this order slip for your records.
                                </p>

                            </div>

                        </div>

                    </section>

                    {/* Action Buttons */}
                    <div className="no-print mt-6 space-y-3">

                        <button
                            type="button"
                            onClick={handlePrintOrder}
                            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#172A43]"
                        >
                            <Printer size={19} />
                            Print / Save Order PDF
                        </button>

                        <Link
                            to="/"
                            className="flex w-full cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-[#203653] transition hover:bg-slate-50"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                </div>

            </main>
        );
    }

    // CHECKOUT SCREEN
    return (
        <main className="min-h-screen bg-[#F5F7FA] pb-16 text-[#203653]">

            <style>{`
                button,
                a,
                [role="button"],
                input[type="radio"] {
                    cursor: pointer;
                }

                button:disabled {
                    cursor: not-allowed;
                }
            `}</style>

            <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">

                <Link
                    to="/"
                    className="mb-5 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#203653]"
                >
                    <ArrowLeft size={16} />
                    Back to Shopping
                </Link>

                {/* Page Heading */}
                <div className="mb-8">

                    <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
                        <span className="h-px w-7 bg-[#77917A]" />
                        Almost there
                    </div>

                    <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                        Checkout
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                        Complete your delivery details before placing your order.
                    </p>

                    <div className="mt-6 flex max-w-md items-center gap-3">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#203653] text-white">
                            <Check size={16} />
                        </div>

                        <div className="h-px flex-1 bg-[#77917A]" />

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#203653] text-white">
                            <MapPin size={16} />
                        </div>

                        <div className="h-px flex-1 bg-slate-200" />

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400">
                            <Package size={16} />
                        </div>

                    </div>

                    <div className="mt-2 flex max-w-md justify-between text-[11px] font-semibold text-slate-500">
                        <span>Cart</span>
                        <span className="text-[#203653]">Delivery</span>
                        <span>Order</span>
                    </div>

                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">

                    {/* DELIVERY ADDRESS */}
                    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F7FA]">
                                <MapPin size={21} />
                            </div>

                            <div>
                                <h2 className="text-lg font-extrabold">
                                    Delivery Address
                                </h2>

                                <p className="mt-0.5 text-xs text-slate-500">
                                    Where should we deliver your order?
                                </p>
                            </div>

                        </div>

                        <div className="space-y-5 p-5 sm:p-7">

                            {/* Saved Addresses */}
                            {savedAddresses.length > 0 && (
                                <div className="space-y-3">

                                    <h3 className="text-sm font-bold">
                                        Your Saved Addresses
                                    </h3>

                                    {savedAddresses.map((address) => (
                                        <div
                                            key={address.id}
                                            onClick={() => {
                                                setSelectedAddress(address.id);
                                                setShowForm(false);
                                                setCheckoutError("");
                                            }}
                                            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${selectedAddress === address.id
                                                ? "border-[#77917A] bg-[#77917A]/5"
                                                : "border-slate-200 hover:border-[#77917A]"
                                                }`}
                                        >

                                            <input
                                                type="radio"
                                                checked={selectedAddress === address.id}
                                                onChange={() => {
                                                    setSelectedAddress(address.id);
                                                    setShowForm(false);
                                                    setCheckoutError("");
                                                }}
                                                className="mt-1 cursor-pointer accent-[#58765D]"
                                            />

                                            <div className="min-w-0 flex-1">

                                                <div className="flex items-center gap-2">

                                                    {address.label === "Home" ? (
                                                        <Home size={16} />
                                                    ) : address.label === "Work" ? (
                                                        <Briefcase size={16} />
                                                    ) : (
                                                        <MapPin size={16} />
                                                    )}

                                                    <span className="text-sm font-bold">
                                                        {address.label}
                                                    </span>

                                                </div>

                                                <p className="mt-2 text-sm font-semibold">
                                                    {address.name}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {address.email}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {address.phone}
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                                    {address.address}, {address.city}
                                                </p>

                                            </div>

                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteAddress(address.id);
                                                }}
                                                className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                                                aria-label="Delete address"
                                            >
                                                <Trash2 size={17} />
                                            </button>

                                        </div>
                                    ))}

                                </div>
                            )}

                            {/* Add New Address */}
                            {!showForm && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setForm(emptyAddress);
                                        setShowForm(true);
                                    }}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#77917A] py-3 text-sm font-bold text-[#58765D] hover:bg-[#77917A]/5"
                                >
                                    <Plus size={17} />
                                    Add New Address
                                </button>
                            )}

                            {/* Address Form */}
                            {showForm && (
                                <form
                                    onSubmit={handleSaveAddress}
                                    className="space-y-5"
                                >

                                    <h3 className="text-sm font-bold">
                                        {savedAddresses.length > 0
                                            ? "New Address"
                                            : "Add Delivery Address"}
                                    </h3>

                                    {/* Address Type */}
                                    <div>

                                        <label className="mb-2 block text-sm font-bold">
                                            Address Type
                                        </label>

                                        <div className="grid grid-cols-3 gap-3">

                                            {["Home", "Work", "Other"].map((type) => (
                                                <button
                                                    key={type}
                                                    type="button"
                                                    onClick={() =>
                                                        setForm((prev) => ({
                                                            ...prev,
                                                            label: type,
                                                        }))
                                                    }
                                                    className={`cursor-pointer rounded-xl border px-3 py-3 text-sm font-semibold transition ${form.label === type
                                                        ? "border-[#77917A] bg-[#77917A]/10 text-[#58765D]"
                                                        : "border-slate-200 hover:border-[#77917A]"
                                                        }`}
                                                >
                                                    {type}
                                                </button>
                                            ))}

                                        </div>

                                    </div>

                                    {/* Name */}
                                    <div>

                                        <label className="mb-2 block text-sm font-bold">
                                            Recipient Name
                                        </label>

                                        <input
                                            required
                                            minLength={2}
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            className={inputClass}
                                        />

                                    </div>

                                    {/* Email */}
                                    <div>

                                        <label className="mb-2 block text-sm font-bold">
                                            Email Address
                                        </label>

                                        <input
                                            required
                                            type="email"
                                            autoComplete="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email address"
                                            className={inputClass}
                                        />

                                        <p className="mt-2 text-xs text-slate-400">
                                            Your order confirmation will be sent to this email.
                                        </p>

                                    </div>

                                    {/* Phone */}
                                    <div>

                                        <label className="mb-2 block text-sm font-bold">
                                            Mobile Number
                                        </label>

                                        <input
                                            required
                                            type="tel"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="03XX XXXXXXX"
                                            className={inputClass}
                                        />

                                        {phoneError && (
                                            <p className="mt-2 text-xs font-semibold text-red-500">
                                                {phoneError}
                                            </p>
                                        )}

                                        <p className="mt-2 text-xs text-slate-400">
                                            Example: 03001234567 or +923001234567
                                        </p>

                                    </div>

                                    {/* City */}
                                    <div>

                                        <label className="mb-2 block text-sm font-bold">
                                            City
                                        </label>

                                        <input
                                            required
                                            minLength={2}
                                            name="city"
                                            value={form.city}
                                            onChange={handleChange}
                                            placeholder="Enter your city"
                                            className={inputClass}
                                        />

                                    </div>

                                    {/* Address */}
                                    <div>

                                        <label className="mb-2 block text-sm font-bold">
                                            Full Delivery Address
                                        </label>

                                        <textarea
                                            required
                                            minLength={8}
                                            rows={4}
                                            name="address"
                                            value={form.address}
                                            onChange={handleChange}
                                            placeholder="House number, street, area and nearby landmark..."
                                            className={`${inputClass} resize-none`}
                                        />

                                    </div>

                                    <div className="flex flex-col-reverse gap-3 sm:flex-row">

                                        {savedAddresses.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => setShowForm(false)}
                                                className="cursor-pointer rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold hover:bg-slate-50"
                                            >
                                                Cancel
                                            </button>
                                        )}

                                        <button
                                            type="submit"
                                            className="flex-1 cursor-pointer rounded-xl bg-[#203653] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#172A43]"
                                        >
                                            Save Address
                                        </button>

                                    </div>

                                </form>
                            )}

                            <div className="rounded-xl bg-[#F5F7FA] p-4 text-xs leading-5 text-slate-500">
                                Your delivery information is saved in this browser and will be used to process your order.
                            </div>

                        </div>

                    </section>

                    {/* ORDER SUMMARY */}
                    <aside className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-6">

                        <div className="bg-[#203653] px-5 py-5 text-white sm:px-7">

                            <h2 className="text-lg font-extrabold">
                                Order Summary
                            </h2>

                            <p className="mt-1 text-xs text-white/65">
                                {totalItems} items in your cart
                            </p>

                        </div>

                        <div className="p-5 sm:p-7">

                            {cartItems.length === 0 ? (
                                <div className="py-5 text-center">

                                    <Package
                                        size={35}
                                        className="mx-auto mb-3 text-slate-300"
                                    />

                                    <p className="text-sm font-bold">
                                        Your cart is empty
                                    </p>

                                    <Link
                                        to="/"
                                        className="mt-3 inline-block cursor-pointer text-sm font-bold text-[#58765D] hover:underline"
                                    >
                                        Continue Shopping
                                    </Link>

                                </div>
                            ) : (
                                <div className="divide-y divide-slate-100">

                                    {cartItems.map((item) => (
                                        <div
                                            key={`${item.type}-${item.id}`}
                                            className="flex gap-3 py-4 first:pt-0"
                                        >

                                            <div className="h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#EAF1F7]">

                                                {item.image ? (
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-full w-full object-contain p-2"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center text-slate-300">
                                                        <Package size={25} />
                                                    </div>
                                                )}

                                            </div>

                                            <div className="min-w-0 flex-1 py-1">

                                                <p className="text-sm font-bold">
                                                    {item.name}
                                                </p>
                                                
                                                {(item.className || getClassName(item.id, item.type)) && (
                                                    <p className="mt-0.5 text-xs font-semibold text-[#58765D]">
                                                        {item.className || getClassName(item.id, item.type)}
                                                    </p>
                                                )}

                                                <p className="mt-1 text-xs text-slate-500">
                                                    Quantity: {item.quantity}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    Rs. {formatPrice(item.price)} each
                                                </p>

                                            </div>

                                            <p className="whitespace-nowrap pt-1 text-sm font-extrabold">
                                                Rs. {formatPrice(item.price * item.quantity)}
                                            </p>

                                        </div>
                                    ))}

                                </div>
                            )}

                            {/* Pricing */}
                            <div className="mt-3 space-y-3 border-t border-slate-200 pt-5">

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">
                                        Subtotal
                                    </span>

                                    <span className="font-semibold">
                                        Rs. {formatPrice(subtotal)}
                                    </span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">
                                            Discount ({pricing.discountPercentage}%)
                                        </span>

                                        <span className="font-semibold text-[#58765D]">
                                            - Rs. {formatPrice(discount)}
                                        </span>
                                    </div>
                                )}

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">
                                        Delivery Fee
                                    </span>

                                    <span className="font-semibold">
                                        Rs. {formatPrice(deliveryCharge)}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                                    <span className="font-extrabold">
                                        Total
                                    </span>

                                    <span className="text-xl font-black">
                                        Rs. {formatPrice(finalTotal)}
                                    </span>
                                </div>

                            </div>

                            {/* Selected Address */}
                            {activeAddress && (
                                <div className="mt-5 rounded-xl bg-[#F5F7FA] p-4">

                                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#58765D]">
                                        Selected Delivery Address
                                    </p>

                                    <p className="text-sm font-bold">
                                        {activeAddress.name}
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-500">
                                        {activeAddress.address}, {activeAddress.city}
                                    </p>

                                </div>
                            )}

                            {/* Checkout Error */}
                            {checkoutError && (
                                <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-600">
                                    {checkoutError}
                                </div>
                            )}

                            {/* Place Order */}
                            <button
                                type="button"
                                onClick={handlePlaceOrder}
                                disabled={
                                    // !activeAddress ||                       
                                    // cartItems.length === 0 ||
                                    !pricing ||
                                    isSubmitting
                                }
                                className="mt-6 w-full cursor-pointer rounded-xl bg-[#203653] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#172A43] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {isSubmitting
                                    ? "Placing Order..."
                                    : !pricing
                                        ? "Loading Pricing..."
                                        : "Place Order"}
                            </button>

                            <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
                                By placing your order, you confirm that your
                                delivery details are correct.
                            </p>

                        </div>

                    </aside>

                </div>

            </div>

        </main>
    );
}

export default Checkout;