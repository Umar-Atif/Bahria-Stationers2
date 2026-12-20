// import { useCart } from "../context/CartContext";

// import institutions from "../data/institutions";
// import classes from "../data/classes";
// import books from "../data/books";
// import copies from "../data/copies";

// function ClassPage() {
//     const { institutionSlug, classSlug } = useParams();

//     const { addToCart, openCart } = useCart();

//     const [selectedQuantities, setSelectedQuantities] = useState({});

//     const institution = institutions.find(
//         (item) => item.slug === institutionSlug
//     );

//     const selectedClass = classes.find(
//         (item) =>
//             item.slug === classSlug &&
//             item.institutionId === institution?.id
//     );

//     if (!institution || !selectedClass) {
//         return (
//             <div className="flex min-h-[55vh] items-center justify-center bg-[#F5F7FA] px-5 py-16">
//                 <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
//                     <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-[#203653]">
//                         <BookOpen size={26} />
//                     </div>
//                     <h1 className="mt-4 text-2xl font-bold text-[#203653]">
//                         Class not found
//                     </h1>
//                     <p className="mt-2 text-sm text-slate-500">
//                         The requested class or institution could not be found.
//                     </p>
//                     <Link
//                         to="/institutions"
//                         className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
//                     >
//                         <ArrowLeft size={16} />
//                         Go to Institutions
//                     </Link>
//                 </div>
//             </div>
//         );
//     }

//     const classBooks = books.filter(
//         (item) =>
//             item.institutionId === institution.id &&
//             item.classId === selectedClass.id
//     );

//     const institutionCopies = copies.filter(
//         (item) => item.institutionId === institution.id
//     );

//     // Update selected product quantity
//     const changeQuantity = (product, type, change) => {
//         const key = `${type}-${product.id}`;

//         setSelectedQuantities((prev) => {
//             const currentQuantity = prev[key] || 0;
//             const newQuantity = Math.max(0, currentQuantity + change);

//             return {
//                 ...prev,
//                 [key]: newQuantity,
//             };
//         });
//     };

//     // Calculate selected quantity
//     const selectedCount = Object.values(selectedQuantities).reduce(
//         (total, quantity) => total + quantity,
//         0
//     );

//     const selectedItemsCount = Object.values(selectedQuantities).filter(
//         (qty) => qty > 0
//     ).length;

//     // Add all selected products to cart
//     const handleAddSelected = () => {
//         const productGroups = [
//             { items: classBooks, type: "book" },
//             { items: institutionCopies, type: "copy" },
//         ];

//         productGroups.forEach(({ items, type }) => {
//             items.forEach((product) => {
//                 const key = `${type}-${product.id}`;
//                 const quantity = selectedQuantities[key] || 0;

//                 if (quantity > 0) {
//                     addToCart(product, quantity, type);
//                 }
//             });
//         });

//         setSelectedQuantities({});
//         openCart();
//     };

//     const renderProducts = (items, type) => {
//         if (items.length === 0) {
//             return (
//                 <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
//                     <BookOpen size={23} className="mx-auto text-[#203653]" />
//                     <h3 className="mt-4 font-semibold text-[#203653]">
//                         Nothing here yet
//                     </h3>
//                     <p className="mt-1 text-sm text-slate-500">
//                         No {type === "book" ? "books" : "copies"} are available for this class yet.
//                     </p>
//                 </div>
//             );
//         }

//         return (
//             <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
//                 {items.map((product) => {
//                     const key = `${type}-${product.id}`;
//                     const quantity = selectedQuantities[key] || 0;

//                     return (
//                         <div
//                             key={key}
//                             className={`group flex flex-col rounded-2xl border bg-white p-3.5 transition duration-300 sm:p-4 ${quantity > 0
//                                 ? "border-[#77917A] shadow-md"
//                                 : "border-slate-200 hover:border-[#77917A]/60 hover:shadow-xl hover:shadow-slate-200/60"
//                                 }`}
//                         >
//                             <div className="flex flex-1 flex-col">
//                                 <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#EAF1F7] text-[#203653]">
//                                     {product.image ? (
//                                         <img
//                                             src={product.image}
//                                             alt={product.name}
//                                             loading="lazy"
//                                             className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
//                                         />
//                                     ) : (
//                                         <BookOpen size={42} strokeWidth={1.3} />
//                                     )}
//                                 </div>

//                                 <div className="mt-4 flex-1">
//                                     <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
//                                         {type === "book" ? "Book" : "Misc"}
//                                     </p>

//                                     <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-[#203653]">
//                                         {product.name}
//                                     </h3>

//                                     <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
//                                         {Number(product.beforePrice) > Number(product.price) ? (
//                                             <>
//                                                 <span className="text-lg font-extrabold text-[#58765D]">
//                                                     Rs. {Number(product.price).toLocaleString("en-PK")}
//                                                 </span>
//                                                 <span className="text-sm font-medium text-slate-400 line-through">
//                                                     Rs. {Number(product.beforePrice).toLocaleString("en-PK")}
//                                                 </span>
//                                                 {/* <span className="rounded-full bg-[#EAF0EB] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#58765D]">
//                                                     Sale
//                                                 </span> */}
//                                             </>
//                                         ) : (
//                                             <span className="text-lg font-bold text-[#203653]">
//                                                 Rs. {Number(product.price).toLocaleString("en-PK")}
//                                             </span>
//                                         )}
//                                     </div>
//                                 </div>

//                                 <Link
//                                     to={`/product/${type}/${product.id}`}
//                                     className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-[#203653] transition hover:text-[#77917A]"
//                                 >
//                                     View Details
//                                     <span className="text-[#203653] group-hover:text-[#77917A]">→</span>
//                                 </Link>
//                             </div>

//                             {/* Quantity Selector */}
//                             <div className="mt-3">
//                                 <div className="flex flex-col gap-2 rounded-xl border border-slate-200 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">

//                                     <span className="text-xs font-semibold text-slate-600">
//                                         Quantity
//                                     </span>

//                                     <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:gap-3">

//                                         <button
//                                             type="button"
//                                             aria-label="Decrease quantity"
//                                             disabled={quantity === 0}
//                                             onClick={() => changeQuantity(product, type, -1)}
//                                             className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
//                                         >
//                                             <Minus size={15} />
//                                         </button>

//                                         <span className="min-w-8 text-center text-sm font-bold text-[#203653]">
//                                             {quantity}
//                                         </span>

//                                         <button
//                                             type="button"
//                                             aria-label="Increase quantity"
//                                             onClick={() => changeQuantity(product, type, 1)}
//                                             className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition hover:bg-slate-200"
//                                         >
//                                             <Plus size={15} />
//                                         </button>

//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     );
//                 })}
//             </div>
//         );
//     };

//     return (
//         <main className="min-h-screen bg-[#F5F7FA] pb-28">
//             <div className="mx-auto max-w-7xl px-5 py-8 sm:py-10 lg:px-8 lg:py-12">
//                 <Link
//                     to={`/institution/${institution.slug}`}
//                     className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate-500 transition hover:text-[#203653]"
//                 >
//                     <ArrowLeft size={16} />
//                     Back to classes
//                 </Link>

//                 {/* Banner Section */}
//                 <div className="relative mt-6 overflow-hidden rounded-3xl bg-[#203653] px-6 py-8 text-white sm:px-10 sm:py-10">
//                     <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
//                     <div className="pointer-events-none absolute -right-3 -top-7 h-40 w-40 rounded-full border border-white/10" />

//                     <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
//                         <div>
//                             <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-100">
//                                 <GraduationCap size={15} />
//                                 {institution.name}
//                             </div>

//                             <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
//                                 {selectedClass.name}
//                             </h1>

//                             <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
//                                 Find the books, copies, registers and study essentials you need for your class.
//                             </p>
//                         </div>

//                         <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
//                             <BookOpen size={42} strokeWidth={1.2} />
//                         </div>
//                     </div>
//                 </div>

//                 {/* BOOKS SECTION */}
//                 <section className="mt-12 sm:mt-14">
//                     <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                         <div className="flex items-center gap-3">
//                             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D]">
//                                 <BookOpen size={23} strokeWidth={1.7} />
//                             </div>

//                             <div>
//                                 <h2 className="text-xl font-bold tracking-tight text-[#203653] sm:text-2xl">
//                                     Books
//                                 </h2>
//                                 <p className="mt-1 text-sm text-slate-500">
//                                     Textbooks and reading material for your class
//                                 </p>
//                             </div>
//                         </div>

//                         <span className="text-sm font-medium text-slate-500">
//                             {classBooks.length} {classBooks.length === 1 ? 'item' : 'items'}
//                         </span>
//                     </div>

//                     {renderProducts(classBooks, "book")}
//                 </section>

//                 {/* COPIES SECTION */}
//                 <div className="mt-14 border-t border-slate-200 pt-1">
//                     <section className="mt-12 sm:mt-14">
//                         <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                             <div className="flex items-center gap-3">
//                                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D]">
//                                     <Copy size={23} strokeWidth={1.7} />
//                                 </div>

//                                 <div>
//                                     <h2 className="text-xl font-bold tracking-tight text-[#203653] sm:text-2xl">
//                                         Miscellaneous
//                                     </h2>
//                                     <p className="mt-1 text-sm text-slate-500">
//                                         Copies, registers, diaries, sketch books and more
//                                     </p>
//                                 </div>
//                             </div>

//                             <span className="text-sm font-medium text-slate-500">
//                                 {institutionCopies.length} {institutionCopies.length === 1 ? 'item' : 'items'}
//                             </span>
//                         </div>

//                         {renderProducts(institutionCopies, "copy")}
//                     </section>
//                 </div>

//                 {/* STATIONERY PROMO SECTION */}
//                 <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
//                     <div>
//                         <h2 className="text-lg font-bold text-[#203653]">
//                             Looking for more stationery?
//                         </h2>
//                         <p className="mt-1 text-sm leading-6 text-slate-500">
//                             Explore everyday school and study essentials in one place.
//                         </p>
//                     </div>

//                     <Link
//                         to="/stationery"
//                         className="mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B] sm:mt-0"
//                     >
//                         Browse stationery
//                         <span className="text-white">→</span>
//                     </Link>
//                 </div>
//             </div>

//             {/* FIXED BOTTOM BAR FOR CART */}
//             {selectedCount > 0 && (
//                 <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-[0_-8px_30px_rgba(32,54,83,0.10)] backdrop-blur sm:px-8">
//                     <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
//                         <div>
//                             <p className="text-sm font-bold text-[#203653]">
//                                 {selectedCount} {selectedCount === 1 ? 'item' : 'items'} selected
//                             </p>
//                             <p className="text-xs text-slate-500">
//                                 {selectedItemsCount} different products
//                             </p>
//                         </div>

//                         <button
//                             type="button"
//                             onClick={handleAddSelected}
//                             className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#203653] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B] sm:px-6 cursor-pointer"
//                         >
//                             <ShoppingCart size={18} />
//                             Add Selected Items to Cart
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </main>
//     );
// }

// export default ClassPage;

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    BookOpen,
    Copy,
    Plus,
    Minus,
    ShoppingCart,
    GraduationCap,
} from "lucide-react";

import { useCart } from "../context/CartContext";

import institutions from "../data/institutions";
import classes from "../data/classes";
import books from "../data/books";
import copies from "../data/copies";

function ClassPage() {
    const { institutionSlug, classSlug } = useParams();

    const { addToCart, openCart } = useCart();

    const [selectedQuantities, setSelectedQuantities] = useState({});

    const institution = institutions.find(
        (item) => item.slug === institutionSlug
    );

    const selectedClass = classes.find(
        (item) =>
            item.slug === classSlug &&
            item.institutionId === institution?.id
    );

    if (!institution || !selectedClass) {
        return (
            <div className="flex min-h-[55vh] items-center justify-center bg-[#F5F7FA] px-5 py-16">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-[#203653]">
                        <BookOpen size={26} />
                    </div>
                    <h1 className="mt-4 text-2xl font-bold text-[#203653]">
                        Class not found
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        The requested class or institution could not be found.
                    </p>
                    <Link
                        to="/institutions"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
                    >
                        <ArrowLeft size={16} />
                        Go to Institutions
                    </Link>
                </div>
            </div>
        );
    }

    const classBooks = books.filter(
        (item) =>
            item.institutionId === institution.id &&
            item.classId === selectedClass.id
    );

    const institutionCopies = copies.filter(
        (item) => item.institutionId === institution.id
    );

    const changeQuantity = (product, type, change) => {
        const key = `${type}-${product.id}`;

        setSelectedQuantities((prev) => {
            const currentQuantity = prev[key] || 0;
            const newQuantity = Math.max(0, currentQuantity + change);

            return {
                ...prev,
                [key]: newQuantity,
            };
        });
    };

    const selectedCount = Object.values(selectedQuantities).reduce(
        (total, quantity) => total + quantity,
        0
    );

    const selectedItemsCount = Object.values(selectedQuantities).filter(
        (qty) => qty > 0
    ).length;

    const selectedTotal = [
        ...classBooks.map((product) => ({ product, type: "book" })),
        ...institutionCopies.map((product) => ({ product, type: "copy" })),
    ].reduce((total, { product, type }) => {
        const quantity = selectedQuantities[`${type}-${product.id}`] || 0;
        return total + Number(product.price) * quantity;
    }, 0);

    const handleAddSelected = () => {
        const productGroups = [
            { items: classBooks, type: "book" },
            { items: institutionCopies, type: "copy" },
        ];

        productGroups.forEach(({ items, type }) => {
            items.forEach((product) => {
                const key = `${type}-${product.id}`;
                const quantity = selectedQuantities[key] || 0;

                if (quantity > 0) {
                    addToCart(product, quantity, type);
                }
            });
        });

        setSelectedQuantities({});
        openCart();
    };

    const renderProducts = (items, type) => {
        if (items.length === 0) {
            return (
                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
                    <BookOpen size={23} className="mx-auto text-[#203653]" />
                    <h3 className="mt-4 font-semibold text-[#203653]">
                        Nothing here yet
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                        No {type === "book" ? "books" : "items"} are available for this class yet.
                    </p>
                </div>
            );
        }

        return (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                {items.map((product) => {
                    const key = `${type}-${product.id}`;
                    const quantity = selectedQuantities[key] || 0;
                    const hasDiscount =
                        Number(product.beforePrice) > Number(product.price);

                    return (
                        <div
                            key={key}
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
                                        <BookOpen size={42} strokeWidth={1.3} />
                                    )}

                                    {hasDiscount && (
                                        <span className="absolute left-2.5 top-2.5 rounded-full bg-[#EAF0EB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#58765D]">
                                            Sale
                                        </span>
                                    )}
                                </div>

                                <div className="mt-4 flex-1">
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                                        {type === "book" ? "Book" : "Misc"}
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
                                    to={`/product/${type}/${product.id}`}
                                    className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-[#203653] transition-colors duration-200 hover:text-[#77917A]"
                                >
                                    View Details
                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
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
                                            onClick={() => changeQuantity(product, type, -1)}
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
                                            onClick={() => changeQuantity(product, type, 1)}
                                            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-[#203653] transition-all duration-150 hover:bg-slate-200 active:scale-90"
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
        );
    };

    return (
        <main className="min-h-screen bg-[#F5F7FA] pb-28">
            <div className="mx-auto max-w-7xl px-5 py-8 sm:py-10 lg:px-8 lg:py-12">
                <Link
                    to={`/institution/${institution.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-slate-500 transition hover:text-[#203653]"
                >
                    <ArrowLeft size={16} />
                    Back to classes
                </Link>

                {/* Banner Section */}
                <div className="relative mt-6 overflow-hidden rounded-3xl bg-[#203653] px-6 py-8 text-white sm:px-10 sm:py-10">
                    <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-3 -top-7 h-40 w-40 rounded-full border border-white/10" />

                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-100">
                                <GraduationCap size={15} />
                                {institution.name}
                            </div>

                            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                                {selectedClass.name}
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                                Find the books, copies, registers and study essentials you need for your class.
                            </p>
                        </div>

                        <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 sm:flex">
                            <BookOpen size={42} strokeWidth={1.2} />
                        </div>
                    </div>
                </div>

                {/* BOOKS SECTION */}
                <section className="mt-12 sm:mt-14">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D]">
                                <BookOpen size={23} strokeWidth={1.7} />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold tracking-tight text-[#203653] sm:text-2xl">
                                    Books
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Textbooks and reading material for your class
                                </p>
                            </div>
                        </div>

                        <span className="text-sm font-medium text-slate-500">
                            {classBooks.length} {classBooks.length === 1 ? "item" : "items"}
                        </span>
                    </div>

                    {renderProducts(classBooks, "book")}
                </section>

                {/* COPIES SECTION */}
                <div className="mt-14 border-t border-slate-200 pt-1">
                    <section className="mt-12 sm:mt-14">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D]">
                                    <Copy size={23} strokeWidth={1.7} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold tracking-tight text-[#203653] sm:text-2xl">
                                        Miscellaneous
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Copies, registers, diaries, sketch books and more
                                    </p>
                                </div>
                            </div>

                            <span className="text-sm font-medium text-slate-500">
                                {institutionCopies.length} {institutionCopies.length === 1 ? "item" : "items"}
                            </span>
                        </div>

                        {renderProducts(institutionCopies, "copy")}
                    </section>
                </div>

                {/* BOTTOM CTA - MATCHING OTHER PAGES */}
                <section className="mt-14">
                    <div className="relative overflow-hidden rounded-3xl bg-[#203653] px-6 py-10 shadow-lg sm:px-10 sm:py-12">
                        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />
                        <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#58765D]/20 blur-3xl" />

                        <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
                            <div className="max-w-xl">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B8CDB9]">
                                    <GraduationCap size={15} />
                                    Bahria Stationers
                                </div>

                                <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                                    Looking for more stationery?
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-white/70">
                                    Explore everyday school and study essentials in one place.
                                </p>
                            </div>

                            <Link
                                to="/stationery"
                                className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#203653] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAF0EB] active:scale-95"
                            >
                                Browse stationery
                                <span className="transition-transform duration-200 group-hover:translate-x-1">
                                    →
                                </span>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>

            {/* FIXED BOTTOM BAR FOR CART */}
            {selectedCount > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE3EB] bg-white px-4 py-4 shadow-[0_-8px_28px_rgba(32,54,83,0.12)] animate-[barSlideUp_240ms_ease-out] sm:px-8">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold text-[#203653]">
                                {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
                            </p>
                            <p className="text-xs text-[#64748B]">
                                {selectedItemsCount} different products · Rs.{" "}
                                {selectedTotal.toLocaleString("en-PK")}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleAddSelected}
                            className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D496B] active:scale-95 sm:px-6"
                        >
                            <ShoppingCart
                                size={18}
                                className="transition-transform duration-200 group-hover:-rotate-6"
                            />
                            <span className="hidden sm:inline">
                                Add Selected Items to Cart
                            </span>
                            <span className="sm:hidden">Add to Cart</span>
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes barSlideUp {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
        </main>
    );
}

export default ClassPage;