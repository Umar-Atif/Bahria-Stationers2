import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    School,
    SquarePen,
    Plus,
    Minus,
    ShoppingCart,
    Mail,
    Send,
} from "lucide-react";

import institutions from "../data/institutions";
import stationery from "../data/stationery";
import { useCart } from "../context/CartContext";

function Home() {
    const { addToCart, openCart } = useCart();

    const [selectedQuantities, setSelectedQuantities] = useState({});
    const [newsletterMessage, setNewsletterMessage] = useState("");
    const [email, setEmail] = useState("");

    const selectedCount = Object.values(selectedQuantities).reduce(
        (total, quantity) => total + quantity,
        0
    );

    const selectedItemsCount = Object.values(selectedQuantities).filter(
        (quantity) => quantity > 0
    ).length;

    const selectedTotal = stationery.reduce(
        (total, product) =>
            total + product.price * (selectedQuantities[product.id] || 0),
        0
    );

    const handleQuantityChange = (productId, quantity) => {
        setSelectedQuantities((prev) => ({
            ...prev,
            [productId]: Math.max(0, quantity),
        }));
    };

    const handleAddSelectedItems = () => {
        stationery.forEach((product) => {
            const quantity = selectedQuantities[product.id] || 0;

            if (quantity > 0) {
                addToCart(product, quantity, "stationery");
            }
        });

        setSelectedQuantities({});
        openCart();
    };

    const handleNewsletterSubmit = (event) => {
        event.preventDefault();

        setNewsletterMessage(
            "Thanks for your interest! Newsletter subscriptions will be available soon."
        );

        setEmail("");
    };

    return (
        <main className="bg-[#F5F7FA] text-[#292D32]">

            {/* INSTITUTIONS SECTION */}
            <section className="bg-white py-10 sm:py-14 lg:py-16">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-3.5 py-2 text-xs font-semibold text-[#58765D]">
                                <GraduationCap size={16} />
                                Your learning journey starts here
                            </div>

                            <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl lg:text-5xl">
                                Choose Your School or College
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#526071] sm:text-base">
                                Find the right books, copies, and study essentials for your school or college.
                            </p>
                        </div>

                        <Link
                            to="/institutions"
                            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-5 py-3 text-sm font-semibold text-[#203653] transition hover:border-[#77917A] hover:bg-[#F5F7FA]"
                        >
                            View all
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                    {/* INSTITUTION CARDS */}
                    <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {institutions.map((institution) => (
                            <Link
                                key={institution.id}
                                to={`/institution/${institution.slug}`}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#77917A]/60 hover:shadow-xl hover:shadow-slate-200/60"
                            >

                                {/* Institution Image */}
                                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#EAF1F7]">

                                    {institution.image ? (
                                        <img
                                            src={institution.image}
                                            alt={institution.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <GraduationCap
                                            size={65}
                                            strokeWidth={1.2}
                                            className="text-[#203653]/40"
                                        />
                                    )}

                                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#203653] shadow-sm">
                                        <School size={14} />
                                        {institution.type}
                                    </span>
                                </div>

                                {/* Institution Details */}
                                <div className="flex flex-1 flex-col p-5 sm:p-6">

                                    <div className="flex-1">
                                        <p className="text-xs font-medium uppercase tracking-wide text-[#77917A]">
                                            Books & Study Essentials
                                        </p>

                                        <h2 className="mt-2 font-serif text-2xl font-bold text-[#203653]">
                                            {institution.name}
                                        </h2>

                                        <p className="mt-2 text-sm leading-6 text-[#64748B]">
                                            Find books, copies and academic
                                            essentials for your institution.
                                        </p>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#203653] transition group-hover:text-[#58765D]">
                                        Explore institution

                                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition group-hover:bg-[#203653] group-hover:text-white">
                                            <ArrowRight size={18} />
                                        </span>
                                    </div>

                                </div>
                            </Link>
                        ))}

                    </div>

                </div>
            </section>

            {/* STATIONERY SECTION */}
            <section className="bg-[#F5F7FA] py-12 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#58765D]">
                                <SquarePen size={15} />
                                Everyday essentials
                            </div>

                            <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl">
                                Stationery Picks
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#526071] sm:text-base">
                                Everything you need for writing, creating
                                and making every study session better.
                            </p>
                        </div>

                        <Link
                            to="/stationery"
                            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-5 py-3 text-sm font-semibold text-[#203653] transition hover:border-[#77917A] hover:bg-[#EAF0F5]"
                        >
                            View all stationery
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                    {/* STATIONERY CARDS */}
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">

                        {stationery.map((product) => {
                            const quantity = selectedQuantities[product.id] || 0;

                            return (
                                <div
                                    key={product.id}
                                    className={`group flex flex-col rounded-2xl border bg-white p-3.5 transition duration-300 sm:p-4 ${quantity > 0
                                        ? "border-[#77917A] shadow-md"
                                        : "border-slate-200 hover:border-[#77917A]/60 hover:shadow-xl hover:shadow-slate-200/60"
                                        }`}
                                >
                                    <div className="flex flex-1 flex-col">

                                        {/* Product Image */}
                                        <div
                                            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#EAF1F7] text-[#203653]"
                                        >
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <SquarePen size={42} strokeWidth={1.3} />
                                            )}
                                        </div>

                                        {/* Product Details */}
                                        <div className="mt-4 flex-1">
                                            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                                {product.category}
                                            </p>

                                            <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-[#203653]">
                                                {product.name}
                                            </h3>

                                            <p className="mt-3 text-lg font-bold text-[#203653]">
                                                Rs. {Number(product.price).toLocaleString("en-PK")}
                                            </p>
                                        </div>

                                        {/* View Details */}
                                        <Link
                                            to={`/product/stationery/${product.id}`}
                                            className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-[#203653] transition hover:text-[#77917A]"
                                        >
                                            View Details
                                            <span className="text-[#203653] transition group-hover:text-[#77917A]">
                                                →
                                            </span>
                                        </Link>
                                    </div>

                                    {/* Quantity Selector */}
                                    <div className="mt-3">
                                        <div className="flex flex-col gap-2 rounded-xl border border-slate-200 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">

                                            <span className="text-xs font-semibold text-slate-600">
                                                Quantity
                                            </span>

                                            <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:gap-3">

                                                <button
                                                    type="button"
                                                    aria-label="Decrease quantity"
                                                    disabled={quantity === 0}
                                                    onClick={() => handleQuantityChange(product.id, quantity - 1)}
                                                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    <Minus size={15} />
                                                </button>

                                                <span className="min-w-8 text-center text-sm font-bold text-[#203653]">
                                                    {quantity}
                                                </span>

                                                <button
                                                    type="button"
                                                    aria-label="Increase quantity"
                                                    onClick={() => handleQuantityChange(product.id, quantity + 1)}
                                                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition hover:bg-slate-200"
                                                >
                                                    <Plus size={15} />
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* NEWSLETTER SECTION */}
            <section className="bg-white px-5 py-12 sm:py-16 lg:px-8">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#DCE3EB] bg-[#203653]">

                    <div className="relative grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-14 lg:py-14">

                        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -right-5 -top-14 h-44 w-44 rounded-full border border-white/10" />

                        <div className="relative">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#B9CBB9]">
                                <Mail size={23} />
                            </div>

                            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#B9CBB9]">
                                Stay in the loop
                            </p>

                            <h2 className="mt-3 max-w-lg font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                                A little inspiration for your inbox.
                            </h2>

                            <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                                Get updates about stationery, study essentials
                                and new arrivals from Bahria Stationers.
                            </p>
                        </div>

                        <div className="relative">
                            <form
                                onSubmit={handleNewsletterSubmit}
                                className="flex flex-col gap-3 sm:flex-row"
                            >
                                <label
                                    htmlFor="newsletter-email"
                                    className="sr-only"
                                >
                                    Email address
                                </label>

                                <input
                                    id="newsletter-email"
                                    type="email"
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                        setNewsletterMessage("");
                                    }}
                                    placeholder="Enter your email address"
                                    required
                                    className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white outline-none placeholder:text-white/55 focus:border-[#B9CBB9] focus:ring-2 focus:ring-[#B9CBB9]/20"
                                />

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#77917A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#58765D] cursor-pointer"
                                >
                                    Subscribe
                                    <Send size={16} />
                                </button>
                            </form>

                            {newsletterMessage ? (
                                <p
                                    role="status"
                                    className="mt-4 text-sm leading-6 text-[#D8E4D8]"
                                >
                                    {newsletterMessage}
                                </p>
                            ) : (
                                <p className="mt-4 text-xs leading-5 text-white/55">
                                    Newsletter subscriptions are not active yet.
                                    Your email will not be saved.
                                </p>
                            )}
                        </div>

                    </div>
                </div>
            </section>

            {/* FIXED CART BAR */}
            {selectedCount > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-[0_-8px_30px_rgba(32,54,83,0.10)] backdrop-blur sm:px-8">

                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

                        <div>
                            <p className="text-sm font-bold text-[#203653]">
                                {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
                            </p>

                            <p className="text-xs text-slate-500">
                                {selectedItemsCount} different products
                                {" · "}Rs. {selectedTotal.toLocaleString("en-PK")}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleAddSelectedItems}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B] sm:px-6"
                        >
                            <ShoppingCart size={18} />

                            <span className="hidden sm:inline">
                                Add Selected Items to Cart
                            </span>

                            <span className="sm:hidden">
                                Add to Cart
                            </span>
                        </button>

                    </div>
                </div>
            )}

        </main>
    );
}

export default Home;