// import { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//     ArrowRight,
//     GraduationCap,
//     School,
//     SquarePen,
//     Plus,
//     Minus,
//     ShoppingCart,
//     Mail,
//     Send,
//     BookOpen,
//     ShoppingBag,
//     ClipboardCheck,
// } from "lucide-react";

// import institutions from "../data/institutions";
// import stationery from "../data/stationery";
// import { useCart } from "../context/CartContext";

// import schoolImage from '../assets/school-image.webp'
// import collegeImage from '../assets/college-image.webp'

// function Home() {
//     const { addToCart, openCart } = useCart();

//     const [selectedQuantities, setSelectedQuantities] = useState({});
//     const [newsletterMessage, setNewsletterMessage] = useState("");
//     const [email, setEmail] = useState("");

//     const selectedCount = Object.values(selectedQuantities).reduce(
//         (total, quantity) => total + quantity,
//         0
//     );

//     const selectedItemsCount = Object.values(selectedQuantities).filter(
//         (quantity) => quantity > 0
//     ).length;

//     const selectedTotal = stationery.reduce(
//         (total, product) =>
//             total + Number(product.price) * (selectedQuantities[product.id] || 0),
//         0
//     );

//     const handleQuantityChange = (productId, quantity) => {
//         setSelectedQuantities((prev) => ({
//             ...prev,
//             [productId]: Math.max(0, quantity),
//         }));
//     };

//     const handleAddSelectedItems = () => {
//         stationery.forEach((product) => {
//             const quantity = selectedQuantities[product.id] || 0;

//             if (quantity > 0) {
//                 addToCart(product, quantity, "stationery");
//             }
//         });

//         setSelectedQuantities({});
//         openCart();
//     };

//     const handleNewsletterSubmit = (event) => {
//         event.preventDefault();

//         setNewsletterMessage(
//             "Thanks for your interest! Newsletter subscriptions will be available soon."
//         );

//         setEmail("");
//     };

//     return (
//         <main className="bg-[#F5F7FA] text-[#292D32]">

//             {/* INSTITUTIONS SECTION */}
//             <section className="relative overflow-hidden border-b border-[#DCE3EB] bg-white py-14 sm:py-16 lg:py-20">
//                 <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#EAF0EB] opacity-70 blur-3xl" />

//                 <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

//                     <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

//                         <div>
//                             <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#58765D]">
//                                 <GraduationCap size={15} />
//                                 Your Learning Journey Starts Here
//                             </div>

//                             <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl lg:text-5xl">
//                                 Choose Your School or College
//                             </h1>

//                             <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
//                                 Find the right books, copies, and study essentials for your school or college.
//                             </p>
//                         </div>

//                         <Link
//                             to="/institutions"
//                             className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#DCE3EB] bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#203653] transition hover:border-[#B8C7BA] hover:bg-[#EAF0EB]"
//                         >
//                             View All Institutions
//                             <ArrowRight size={17} />
//                         </Link>

//                     </div>

//                     <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

//                         {institutions.slice(0, 3).map((institution, index) => {
//                             const isCollege = institution.type?.toLowerCase() === "college";
//                             const TypeIcon = isCollege ? GraduationCap : School;

//                             return (
//                                 <Link
//                                     key={institution.id}
//                                     to={`/institution/${institution.slug}`}
//                                     className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#DCE3EB] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B8C7BA] hover:shadow-xl hover:shadow-[#203653]/10"
//                                 >
//                                     <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#EAF1F7]">

//                                         {/* {institution.image ? (
//                                             <img
//                                                 src={institution.image || (isCollege ? collegeImage : schoolImage)}
//                                                 alt={institution.name}
//                                                 loading="lazy"
//                                                 className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                                             />
//                                         ) : (
//                                             <GraduationCap
//                                                 size={64}
//                                                 strokeWidth={1.2}
//                                                 className="text-[#203653]/40"
//                                             />
//                                         )} */}

//                                         <img
//                                             src={institution.image || (isCollege ? collegeImage : schoolImage)}
//                                             alt={institution.name}
//                                             loading="lazy"
//                                             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                                         />

//                                         <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#203653] shadow-sm backdrop-blur-sm">
//                                             <TypeIcon size={13} className="text-[#58765D]" />
//                                             {institution.type}
//                                         </span>

//                                         <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-[#203653]/75 text-xs font-bold text-white backdrop-blur-sm">
//                                             {String(index + 1).padStart(2, "0")}
//                                         </span>
//                                     </div>

//                                     <div className="flex flex-1 flex-col p-5 sm:p-6">

//                                         <div className="flex-1">
//                                             <div className="flex items-center gap-2">
//                                                 <span className="h-1.5 w-1.5 rounded-full bg-[#77917A]" />
//                                                 <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#77917A]">
//                                                     Books &amp; Study Essentials
//                                                 </p>
//                                             </div>

//                                             <h2 className="mt-2 font-serif text-2xl font-bold text-[#203653] transition-colors group-hover:text-[#58765D]">
//                                                 {institution.name}
//                                             </h2>

//                                             <p className="mt-2 text-sm leading-6 text-[#64748B]">
//                                                 Find books, copies and academic essentials for your institution.
//                                             </p>
//                                         </div>

//                                         <div className="mt-6 flex items-center justify-between border-t border-[#EDF0F4] pt-4">
//                                             <span className="text-sm font-bold text-[#203653] transition-colors group-hover:text-[#58765D]">
//                                                 Explore Institution
//                                             </span>

//                                             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#203653] group-hover:text-white">
//                                                 <ArrowRight size={18} />
//                                             </span>
//                                         </div>

//                                     </div>
//                                 </Link>
//                             );
//                         })}

//                     </div>
//                 </div>
//             </section>

//             {/* STATIONERY SECTION */}
//             {stationery.length > 0 && (
//                 <section className="bg-[#F5F7FA] py-12 sm:py-16 lg:py-20">
//                     <div className="mx-auto max-w-7xl px-5 lg:px-8">

//                         <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-end">

//                             <div>
//                                 <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#58765D]">
//                                     <SquarePen size={15} />
//                                     Everyday essentials
//                                 </div>

//                                 <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl">
//                                     Stationery Picks
//                                 </h2>

//                                 <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
//                                     Everything you need for writing, creating and making every study session better.
//                                 </p>
//                             </div>

//                             <Link
//                                 to="/stationery"
//                                 className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-5 py-3 text-sm font-semibold text-[#203653] transition hover:border-[#77917A] hover:bg-[#EAF0F5]"
//                             >
//                                 View all stationery
//                                 <ArrowRight size={17} />
//                             </Link>

//                         </div>

//                         <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">

//                             {stationery.map((product) => {
//                                 const quantity = selectedQuantities[product.id] || 0;
//                                 const hasDiscount =
//                                     Number(product.beforePrice) > Number(product.price);

//                                 return (
//                                     <div
//                                         key={product.id}
//                                         className={`group flex flex-col rounded-2xl border bg-white p-3.5 transition duration-300 sm:p-4 ${quantity > 0
//                                             ? "border-[#77917A] shadow-md"
//                                             : "border-slate-200 hover:border-[#77917A]/60 hover:shadow-lg hover:shadow-slate-200/70"
//                                             }`}
//                                     >
//                                         <div className="flex flex-1 flex-col">

//                                             <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#EAF1F7] text-[#203653]">
//                                                 {product.image ? (
//                                                     <img
//                                                         src={product.image}
//                                                         alt={product.name}
//                                                         loading="lazy"
//                                                         className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
//                                                     />
//                                                 ) : (
//                                                     <SquarePen size={42} strokeWidth={1.3} />
//                                                 )}
//                                             </div>

//                                             <div className="mt-4 flex-1">
//                                                 <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
//                                                     {product.category}
//                                                 </p>

//                                                 <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-[#203653]">
//                                                     {product.name}
//                                                 </h3>

//                                                 <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
//                                                     {hasDiscount ? (
//                                                         <>
//                                                             <span className="text-lg font-extrabold text-[#58765D]">
//                                                                 Rs. {Number(product.price).toLocaleString("en-PK")}
//                                                             </span>

//                                                             <span className="text-sm font-medium text-slate-400 line-through">
//                                                                 Rs. {Number(product.beforePrice).toLocaleString("en-PK")}
//                                                             </span>

//                                                             {/* <span className="rounded-full bg-[#EAF0EB] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#58765D]">
//                                                                 Sale
//                                                             </span> */}
//                                                         </>
//                                                     ) : (
//                                                         <span className="text-lg font-bold text-[#203653]">
//                                                             Rs. {Number(product.price).toLocaleString("en-PK")}
//                                                         </span>
//                                                     )}
//                                                 </div>
//                                             </div>

//                                             <Link
//                                                 to={`/product/stationery/${product.id}`}
//                                                 className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-[#203653] transition hover:text-[#77917A]"
//                                             >
//                                                 View Details
//                                                 <span className="transition group-hover:translate-x-1">
//                                                     →
//                                                 </span>
//                                             </Link>
//                                         </div>

//                                         <div className="mt-3">
//                                             <div className="flex flex-col gap-2 rounded-xl border border-slate-200 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">

//                                                 <span className="text-xs font-semibold text-slate-600">
//                                                     Quantity
//                                                 </span>

//                                                 <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:gap-3">

//                                                     <button
//                                                         type="button"
//                                                         aria-label="Decrease quantity"
//                                                         disabled={quantity === 0}
//                                                         onClick={() =>
//                                                             handleQuantityChange(product.id, quantity - 1)
//                                                         }
//                                                         className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
//                                                     >
//                                                         <Minus size={15} />
//                                                     </button>

//                                                     <span className="min-w-8 text-center text-sm font-bold text-[#203653]">
//                                                         {quantity}
//                                                     </span>

//                                                     <button
//                                                         type="button"
//                                                         aria-label="Increase quantity"
//                                                         onClick={() =>
//                                                             handleQuantityChange(product.id, quantity + 1)
//                                                         }
//                                                         className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition hover:bg-slate-200"
//                                                     >
//                                                         <Plus size={15} />
//                                                     </button>

//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 );
//                             })}

//                         </div>
//                     </div>
//                 </section>
//             )}

//             {/* EVERYTHING YOU NEED SECTION */}
//             <section className="bg-[#E8ECF2] py-14 sm:py-16 lg:py-20">
//                 <div className="mx-auto max-w-7xl px-5 lg:px-8">

//                     <div className="mx-auto max-w-2xl text-center">
//                         <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF0EB] px-3.5 py-2 text-xs font-semibold text-[#58765D]">
//                             <BookOpen size={15} />
//                             Made for your learning journey
//                         </span>

//                         <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl">
//                             Everything You Need for Your Studies
//                         </h2>

//                         <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base">
//                             From finding your textbooks to ordering everyday essentials, we're here to make your study shopping easier.
//                         </p>
//                     </div>

//                     <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">

//                         {/* FEATURE 1 */}
//                         <div className="group rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#77917A]/60 hover:shadow-lg hover:shadow-slate-200/50 sm:p-7">
//                             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition group-hover:bg-[#203653] group-hover:text-white">
//                                 <GraduationCap size={24} />
//                             </div>

//                             <p className="mt-6 text-xs font-bold tracking-widest text-[#77917A]">
//                                 01
//                             </p>

//                             <h3 className="mt-2 font-serif text-xl font-bold text-[#203653]">
//                                 Find Your Institution
//                             </h3>

//                             <p className="mt-2 text-sm leading-6 text-[#64748B]">
//                                 Explore books and academic materials according to your school or college.
//                             </p>

//                             <Link
//                                 to="/institutions"
//                                 className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#203653] transition hover:text-[#58765D]"
//                             >
//                                 Explore institutions
//                                 <ArrowRight size={16} />
//                             </Link>
//                         </div>

//                         {/* FEATURE 2 */}
//                         <div className="group rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#77917A]/60 hover:shadow-lg hover:shadow-slate-200/50 sm:p-7">
//                             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1F7] text-[#203653] transition group-hover:bg-[#203653] group-hover:text-white">
//                                 <BookOpen size={24} />
//                             </div>

//                             <p className="mt-6 text-xs font-bold tracking-widest text-[#77917A]">
//                                 02
//                             </p>

//                             <h3 className="mt-2 font-serif text-xl font-bold text-[#203653]">
//                                 Academic Essentials
//                             </h3>

//                             <p className="mt-2 text-sm leading-6 text-[#64748B]">
//                                 Discover books, copies and useful products for your everyday studies.
//                             </p>

//                             <Link
//                                 to="/institutions"
//                                 className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#203653] transition hover:text-[#58765D]"
//                             >
//                                 Browse collections
//                                 <ArrowRight size={16} />
//                             </Link>
//                         </div>

//                         {/* FEATURE 3 */}
//                         <div className="group rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#77917A]/60 hover:shadow-lg hover:shadow-slate-200/50 sm:p-7">
//                             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1F0EA] text-[#8A7954] transition group-hover:bg-[#203653] group-hover:text-white">
//                                 <ShoppingBag size={24} />
//                             </div>

//                             <p className="mt-6 text-xs font-bold tracking-widest text-[#77917A]">
//                                 03
//                             </p>

//                             <h3 className="mt-2 font-serif text-xl font-bold text-[#203653]">
//                                 Simple Ordering
//                             </h3>

//                             <p className="mt-2 text-sm leading-6 text-[#64748B]">
//                                 Choose your required products and place your order through a simple checkout.
//                             </p>

//                             <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#203653]">
//                                 Easy shopping experience
//                                 <ClipboardCheck size={16} />
//                             </span>
//                         </div>

//                     </div>
//                 </div>
//             </section>

//             {/* NEWSLETTER SECTION */}
//             <section className="bg-white px-5 py-12 sm:py-16 lg:px-8">
//                 <div className="mx-auto max-w-7xl">

//                     <div className="relative overflow-hidden rounded-3xl bg-[#203653]">

//                         <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
//                         <div className="pointer-events-none absolute -right-5 -top-14 h-44 w-44 rounded-full border border-white/10" />

//                         <div className="relative grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-14 lg:py-14">

//                             <div>
//                                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#B9CBB9]">
//                                     <Mail size={23} />
//                                 </div>

//                                 <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#B9CBB9]">
//                                     Stay in the loop
//                                 </p>

//                                 <h2 className="mt-3 max-w-lg font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
//                                     A little inspiration for your inbox.
//                                 </h2>

//                                 <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
//                                     Get updates about stationery, study essentials and new arrivals from Bahria Stationers.
//                                 </p>
//                             </div>

//                             <div>
//                                 <form
//                                     onSubmit={handleNewsletterSubmit}
//                                     className="flex flex-col gap-3 sm:flex-row"
//                                 >
//                                     <label htmlFor="newsletter-email" className="sr-only">
//                                         Email address
//                                     </label>

//                                     <input
//                                         id="newsletter-email"
//                                         type="email"
//                                         value={email}
//                                         onChange={(event) => {
//                                             setEmail(event.target.value);
//                                             setNewsletterMessage("");
//                                         }}
//                                         placeholder="Enter your email address"
//                                         required
//                                         className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white outline-none placeholder:text-white/55 focus:border-[#B9CBB9] focus:ring-2 focus:ring-[#B9CBB9]/20"
//                                     />

//                                     <button
//                                         type="submit"
//                                         className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#77917A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#58765D]"
//                                     >
//                                         Subscribe
//                                         <Send size={16} />
//                                     </button>
//                                 </form>

//                                 {newsletterMessage ? (
//                                     <p
//                                         role="status"
//                                         className="mt-4 text-sm leading-6 text-[#D8E4D8]"
//                                     >
//                                         {newsletterMessage}
//                                     </p>
//                                 ) : (
//                                     <p className="mt-4 text-xs leading-5 text-white/55">
//                                         Newsletter subscriptions are not active yet. Your email will not be saved.
//                                     </p>
//                                 )}
//                             </div>

//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* FIXED CART BAR */}
//             {stationery.length > 0 && selectedCount > 0 && (
//                 <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-[0_-8px_30px_rgba(32,54,83,0.10)] backdrop-blur sm:px-8">

//                     <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

//                         <div>
//                             <p className="text-sm font-bold text-[#203653]">
//                                 {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
//                             </p>

//                             <p className="text-xs text-slate-500">
//                                 {selectedItemsCount} different products
//                                 {" · "}Rs. {selectedTotal.toLocaleString("en-PK")}
//                             </p>
//                         </div>

//                         <button
//                             type="button"
//                             onClick={handleAddSelectedItems}
//                             className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B] sm:px-6"
//                         >
//                             <ShoppingCart size={18} />

//                             <span className="hidden sm:inline">
//                                 Add Selected Items to Cart
//                             </span>

//                             <span className="sm:hidden">
//                                 Add to Cart
//                             </span>
//                         </button>

//                     </div>
//                 </div>
//             )}

//         </main>
//     );
// }

// export default Home;

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    GraduationCap,
    School,
    SquarePen,
    Plus,
    Minus,
    ShoppingCart,
    Mail,
    Send,
    BookOpen,
    ShoppingBag,
    ClipboardCheck,
} from "lucide-react";

import institutions from "../data/institutions";
import stationery from "../data/stationery";
import { useCart } from "../context/CartContext";

import schoolImage from "../assets/school-image.webp";
import collegeImage from "../assets/college-image.webp";

function Reveal({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-500 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                } ${className}`}
        >
            {children}
        </div>
    );
}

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
            total + Number(product.price) * (selectedQuantities[product.id] || 0),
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
        <main
            className={`bg-[#F5F7FA] text-[#292D32] ${stationery.length > 0 && selectedCount > 0 ? "pb-24" : ""
                }`}
        >
            {/* INSTITUTIONS SECTION */}
            <section className="relative overflow-hidden border-b border-[#DCE3EB] bg-white py-14 sm:py-16 lg:py-20">
                <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
                    <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#58765D]">
                                <GraduationCap size={15} />
                                Your Learning Journey Starts Here
                            </div>

                            <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl lg:text-5xl">
                                Choose Your School or College
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
                                Find the right books, copies, and study essentials for your school or college.
                            </p>
                        </div>

                        <Link
                            to="/institutions"
                            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#DCE3EB] bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#203653] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8C7BA] hover:bg-[#EAF0EB] active:scale-95"
                        >
                            View All Institutions
                            <ArrowRight
                                size={17}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>
                    </Reveal>

                    <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {institutions.slice(0, 3).map((institution, index) => {
                            const isCollege = institution.type?.toLowerCase() === "college";
                            const TypeIcon = isCollege ? GraduationCap : School;

                            return (
                                <Reveal key={institution.id} delay={index * 80} className="h-full">
                                    <Link
                                        to={`/institution/${institution.slug}`}
                                        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE3EB] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#77917A]/70 hover:shadow-xl hover:shadow-[#203653]/10"
                                    >
                                        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#EAF1F7]">
                                            <img
                                                src={
                                                    institution.image ||
                                                    (isCollege ? collegeImage : schoolImage)
                                                }
                                                alt={institution.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                            />

                                            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#203653] shadow-sm">
                                                <TypeIcon size={13} className="text-[#58765D]" />
                                                {institution.type}
                                            </span>

                                            <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-[#203653]/80 text-xs font-bold text-white transition-transform duration-300 group-hover:scale-105">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-[#77917A]" />
                                                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#77917A]">
                                                        Books & Study Essentials
                                                    </p>
                                                </div>

                                                <h2 className="mt-2 font-serif text-2xl font-bold text-[#203653] transition-colors duration-200 group-hover:text-[#58765D]">
                                                    {institution.name}
                                                </h2>

                                                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                                                    Find books, copies and academic essentials for your institution.
                                                </p>
                                            </div>

                                            <div className="mt-6 flex items-center justify-between border-t border-[#EDF0F4] pt-4">
                                                <span className="text-sm font-bold text-[#203653] transition-colors duration-200 group-hover:text-[#58765D]">
                                                    Explore Institution
                                                </span>

                                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#203653] group-hover:text-white">
                                                    <ArrowRight size={18} />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* STATIONERY SECTION */}
            {stationery.length > 0 && (
                <section className="bg-[#F5F7FA] py-12 sm:py-16 lg:py-20">
                    <div className="mx-auto max-w-7xl px-5 lg:px-8">
                        <Reveal className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-end">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#58765D] shadow-2xs">
                                    <SquarePen size={15} />
                                    Everyday essentials
                                </div>

                                <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl">
                                    Stationery Picks
                                </h2>

                                <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
                                    Everything you need for writing, creating and making every study session better.
                                </p>
                            </div>

                            <Link
                                to="/stationery"
                                className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-5 py-3 text-sm font-semibold text-[#203653] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#77917A] hover:bg-[#EAF0F5] active:scale-95"
                            >
                                View all stationery
                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-200 group-hover:translate-x-1"
                                />
                            </Link>
                        </Reveal>

                        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                            {stationery.map((product, index) => {
                                const quantity = selectedQuantities[product.id] || 0;
                                const hasDiscount =
                                    Number(product.beforePrice) > Number(product.price);

                                return (
                                    <Reveal
                                        key={product.id}
                                        delay={Math.min(index * 45, 240)}
                                        className="h-full"
                                    >
                                        <div
                                            className={`group flex h-full flex-col rounded-2xl border bg-white p-3.5 transition-all duration-300 ease-out sm:p-4 ${quantity > 0
                                                ? "border-[#77917A] ring-2 ring-[#77917A]/20 shadow-md"
                                                : "border-slate-200 hover:-translate-y-1 hover:border-[#77917A]/60 hover:shadow-lg hover:shadow-slate-200/70"
                                                }`}
                                        >
                                            <div className="flex flex-1 flex-col">
                                                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#EAF1F7] text-[#203653]">
                                                    {product.image ? (
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            loading="lazy"
                                                            className="h-full w-full object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-105"
                                                        />
                                                    ) : (
                                                        <SquarePen size={42} strokeWidth={1.3} />
                                                    )}

                                                    {hasDiscount && (
                                                        <span className="absolute left-2.5 top-2.5 rounded-full bg-[#EAF0EB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#58765D]">
                                                            Sale
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mt-4 flex-1">
                                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                                                        {product.category}
                                                    </p>

                                                    <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-[#203653]">
                                                        {product.name}
                                                    </h3>

                                                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                                                        {hasDiscount ? (
                                                            <>
                                                                <span className="text-lg font-extrabold text-[#58765D]">
                                                                    Rs. {Number(product.price).toLocaleString("en-PK")}
                                                                </span>

                                                                <span className="text-sm font-medium text-slate-400 line-through">
                                                                    Rs. {Number(product.beforePrice).toLocaleString("en-PK")}
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <span className="text-lg font-bold text-[#203653]">
                                                                Rs. {Number(product.price).toLocaleString("en-PK")}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <Link
                                                    to={`/product/stationery/${product.id}`}
                                                    className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-[#203653] transition-colors duration-200 hover:text-[#77917A]"
                                                >
                                                    View Details
                                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                                                        →
                                                    </span>
                                                </Link>
                                            </div>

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
                                                            onClick={() =>
                                                                handleQuantityChange(product.id, quantity - 1)
                                                            }
                                                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition-all duration-150 hover:bg-slate-200 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
                                                        >
                                                            <Minus size={15} />
                                                        </button>

                                                        <span className="min-w-8 text-center text-sm font-bold text-[#203653]">
                                                            {quantity}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            aria-label="Increase quantity"
                                                            onClick={() =>
                                                                handleQuantityChange(product.id, quantity + 1)
                                                            }
                                                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition-all duration-150 hover:bg-slate-200 active:scale-90"
                                                        >
                                                            <Plus size={15} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* EVERYTHING YOU NEED SECTION */}
            <section className="bg-[#E8ECF2] py-14 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">
                    <Reveal className="mx-auto max-w-2xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF0EB] px-3.5 py-2 text-xs font-semibold text-[#58765D]">
                            <BookOpen size={15} />
                            Made for your learning journey
                        </span>

                        <h2 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl">
                            Everything You Need for Your Studies
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base">
                            From finding your textbooks to ordering everyday essentials, we're here to make your study shopping easier.
                        </p>
                    </Reveal>

                    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                        {/* FEATURE 1 */}
                        <Reveal delay={0} className="h-full">
                            <div className="group flex h-full flex-col rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#77917A]/60 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60 sm:p-7">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition-colors duration-300 group-hover:bg-[#203653] group-hover:text-white">
                                    <GraduationCap size={24} />
                                </div>

                                <p className="mt-6 text-xs font-bold tracking-widest text-[#77917A]">
                                    01
                                </p>

                                <h3 className="mt-2 font-serif text-xl font-bold text-[#203653]">
                                    Find Your Institution
                                </h3>

                                <p className="mt-2 flex-1 text-sm leading-6 text-[#64748B]">
                                    Explore books and academic materials according to your school or college.
                                </p>

                                <Link
                                    to="/institutions"
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#203653] transition-colors hover:text-[#58765D]"
                                >
                                    Explore institutions
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>
                        </Reveal>

                        {/* FEATURE 2 */}
                        <Reveal delay={90} className="h-full">
                            <div className="group flex h-full flex-col rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#77917A]/60 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60 sm:p-7">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1F7] text-[#203653] transition-colors duration-300 group-hover:bg-[#203653] group-hover:text-white">
                                    <BookOpen size={24} />
                                </div>

                                <p className="mt-6 text-xs font-bold tracking-widest text-[#77917A]">
                                    02
                                </p>

                                <h3 className="mt-2 font-serif text-xl font-bold text-[#203653]">
                                    Academic Essentials
                                </h3>

                                <p className="mt-2 flex-1 text-sm leading-6 text-[#64748B]">
                                    Discover books, copies and useful products for your everyday studies.
                                </p>

                                <Link
                                    to="/institutions"
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#203653] transition-colors hover:text-[#58765D]"
                                >
                                    Browse collections
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>
                        </Reveal>

                        {/* FEATURE 3 */}
                        <Reveal delay={180} className="h-full">
                            <div className="group flex h-full flex-col rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#77917A]/60 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60 sm:p-7">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1F0EA] text-[#8A7954] transition-colors duration-300 group-hover:bg-[#203653] group-hover:text-white">
                                    <ShoppingBag size={24} />
                                </div>

                                <p className="mt-6 text-xs font-bold tracking-widest text-[#77917A]">
                                    03
                                </p>

                                <h3 className="mt-2 font-serif text-xl font-bold text-[#203653]">
                                    Simple Ordering
                                </h3>

                                <p className="mt-2 flex-1 text-sm leading-6 text-[#64748B]">
                                    Choose your required products and place your order through a simple checkout.
                                </p>

                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#203653]">
                                    Easy shopping experience
                                    <ClipboardCheck size={16} />
                                </span>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* NEWSLETTER SECTION */}
            <section className="bg-white px-5 py-12 sm:py-16 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <Reveal>
                        <div className="relative overflow-hidden rounded-3xl bg-[#203653] shadow-lg">
                            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
                            <div className="pointer-events-none absolute -right-5 -top-14 h-44 w-44 rounded-full border border-white/10" />

                            <div className="relative grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:px-14 lg:py-14">
                                <div>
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
                                        Get updates about stationery, study essentials and new arrivals from Bahria Stationers.
                                    </p>
                                </div>

                                <div>
                                    <form
                                        onSubmit={handleNewsletterSubmit}
                                        className="flex flex-col gap-3 sm:flex-row"
                                    >
                                        <label htmlFor="newsletter-email" className="sr-only">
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
                                            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white outline-none transition-all duration-200 placeholder:text-white/55 focus:border-[#B9CBB9] focus:bg-white/[0.14] focus:ring-2 focus:ring-[#B9CBB9]/25"
                                        />

                                        <button
                                            type="submit"
                                            className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#77917A] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#58765D] active:scale-95"
                                        >
                                            Subscribe
                                            <Send
                                                size={16}
                                                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            />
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
                                            Newsletter subscriptions are not active yet. Your email will not be saved.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* FIXED CART BAR */}
            {stationery.length > 0 && selectedCount > 0 && (
                <div className="animate-[barSlideUp_260ms_ease-out] fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 py-4 shadow-[0_-8px_28px_rgba(32,54,83,0.12)] sm:px-8">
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
                            className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D496B] active:scale-95 sm:px-6"
                        >
                            <ShoppingCart
                                size={18}
                                className="transition-transform duration-200 group-hover:-rotate-6"
                            />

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

            <style>{`
                @keyframes barSlideUp {
                    0% { transform: translateY(100%); opacity: 0; }
                    100% { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </main>
    );
}

export default Home;