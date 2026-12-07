
import { useEffect, useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { getPricing } from "../services/checkoutService";

function CartDrawer() {
    const navigate = useNavigate();

    const {
        cartItems,
        isCartOpen,
        closeCart,
        removeFromCart,
        updateQuantity,
        cartTotal,
        cartCount,
    } = useCart();

    const [pricing, setPricing] = useState(null);

    // Fetch pricing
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

    // Lock background scrolling while cart is open
    useEffect(() => {
        if (!isCartOpen) return;

        const scrollY = window.scrollY;

        const previousStyles = {
            position: document.body.style.position,
            top: document.body.style.top,
            left: document.body.style.left,
            right: document.body.style.right,
            width: document.body.style.width,
        };

        document.body.style.position = "fixed";
        document.body.style.top = `-${scrollY}px`;
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";

        return () => {
            document.body.style.position = previousStyles.position;
            document.body.style.top = previousStyles.top;
            document.body.style.left = previousStyles.left;
            document.body.style.right = previousStyles.right;
            document.body.style.width = previousStyles.width;

            window.scrollTo(0, scrollY);
        };
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    const discount = pricing
        ? Math.round(
            (cartTotal * pricing.discountPercentage) / 100
        )
        : 0;

    const deliveryCharge = pricing?.deliveryCharge ?? 0;

    const finalTotal = cartTotal + deliveryCharge - discount;

    const handleCheckout = () => {
        closeCart();
        navigate("/checkout");
    };

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Overlay */}
            <div
                onClick={closeCart}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer */}
            <aside
                role="dialog"
                aria-modal="true"
                aria-label="Shopping cart"
                className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-[#DCE3EB] p-5">
                    <div>
                        <h2 className="text-xl font-bold text-[#203653]">
                            Your Cart
                        </h2>

                        <p className="mt-1 text-sm text-[#718096]">
                            {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
                        </p>
                    </div>

                    <button
                        onClick={closeCart}
                        aria-label="Close cart"
                        className="cursor-pointer rounded-full p-2 transition hover:bg-[#F5F7FA]"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
                    {cartItems.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <ShoppingBag
                                size={55}
                                className="text-[#77917A]"
                            />

                            <h3 className="mt-4 text-lg font-bold text-[#203653]">
                                Your cart is empty
                            </h3>

                            <p className="mt-2 text-sm text-[#718096]">
                                Looks like you haven't added anything to your cart yet.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {cartItems.map((item) => (
                                <div
                                    key={`${item.type}-${item.id}`}
                                    className="flex gap-4 border-b border-[#DCE3EB] pb-5"
                                >
                                    {/* Image */}
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#EAF1F7]">
                                        {item.image ? (
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-full w-full object-contain p-2"
                                            />
                                        ) : (
                                            <ShoppingBag
                                                size={30}
                                                className="text-[#203653]/30"
                                            />
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex justify-between gap-2">
                                            <div>
                                                <h3 className="font-semibold text-[#203653]">
                                                    {item.name}
                                                </h3>

                                                <p className="mt-1 text-xs capitalize text-[#718096]">
                                                    {item.type}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    removeFromCart(item.id, item.type)
                                                }
                                                aria-label={`Remove ${item.name} from cart`}
                                                className="h-fit cursor-pointer text-red-500 transition hover:text-red-700"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>

                                        <p className="mt-2 font-bold text-[#203653]">
                                            Rs. {item.price.toLocaleString("en-PK")}
                                        </p>

                                        {/* Quantity */}
                                        <div className="mt-3 flex w-fit items-center gap-3 rounded-lg border border-[#DCE3EB] px-2 py-1">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.type,
                                                        item.quantity - 1
                                                    )
                                                }
                                                disabled={item.quantity <= 1}
                                                aria-label="Decrease quantity"
                                                className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <Minus size={15} />
                                            </button>

                                            <span className="min-w-5 text-center text-sm font-semibold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.type,
                                                        item.quantity + 1
                                                    )
                                                }
                                                aria-label="Increase quantity"
                                                className="cursor-pointer"
                                            >
                                                <Plus size={15} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="shrink-0 border-t border-[#DCE3EB] bg-white p-5">
                        <div className="mb-4 space-y-3">

                            {/* Subtotal */}
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-[#526071]">
                                    Subtotal
                                </span>

                                <span className="font-semibold text-[#203653]">
                                    Rs. {cartTotal.toLocaleString("en-PK")}
                                </span>
                            </div>

                            {/* Discount */}
                            {discount > 0 && (
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-[#526071]">
                                        Discount ({pricing.discountPercentage}%)
                                    </span>

                                    <span className="font-semibold text-[#58765D]">
                                        - Rs. {discount.toLocaleString("en-PK")}
                                    </span>
                                </div>
                            )}

                            {/* Delivery Fee */}
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-[#526071]">
                                    Delivery Fee
                                </span>

                                <span className="font-semibold text-[#203653]">
                                    Rs. {deliveryCharge.toLocaleString("en-PK")}
                                </span>
                            </div>

                            {/* Final Total */}
                            <div className="flex items-center justify-between border-t border-[#DCE3EB] pt-3">
                                <span className="font-bold text-[#203653]">
                                    Total
                                </span>

                                <span className="text-xl font-bold text-[#203653]">
                                    Rs. {finalTotal.toLocaleString("en-PK")}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={!pricing}
                            className="w-full cursor-pointer rounded-xl bg-[#203653] py-4 font-semibold text-white transition hover:bg-[#172A43] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </aside>
        </div>
    );
}

export default CartDrawer;