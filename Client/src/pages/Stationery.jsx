// import { Link, useSearchParams } from 'react-router-dom'
// import {
//     ArrowRight,
//     Pencil,
//     Search,
//     SlidersHorizontal,
//     BookOpen,
//     Plus,
//     Minus,
//     ShoppingCart,
//     Sparkles,
//     Layers,
// } from 'lucide-react'
// import { useEffect, useState } from 'react'
// import stationery from '../data/stationery'
// import { useCart } from '../context/CartContext'

// function Stationery() {
//     const [searchParams, setSearchParams] = useSearchParams()
//     const [search, setSearch] = useState(searchParams.get('search') || '')
//     const [category, setCategory] = useState('All')
//     const [selectedQuantities, setSelectedQuantities] = useState({})

//     const { addToCart, openCart } = useCart()

//     useEffect(() => {
//         setSearch(searchParams.get('search') || '')
//     }, [searchParams])

//     const categories = [
//         'All',
//         ...new Set(stationery.map((product) => product.category).filter(Boolean)),
//     ]

//     const hasActiveFilter = Boolean(search.trim()) || category !== 'All'

//     const filteredProducts = stationery.filter((product) => {
//         const matchesSearch = (product.name || '')
//             .toLowerCase()
//             .includes(search.trim().toLowerCase())

//         const matchesCategory =
//             category === 'All' || product.category === category

//         return matchesSearch && matchesCategory
//     })

//     const selectedItems = stationery
//         .filter((product) => (selectedQuantities[product.id] || 0) > 0)
//         .map((product) => ({
//             product,
//             quantity: selectedQuantities[product.id],
//         }))

//     const selectedCount = Object.values(selectedQuantities).reduce(
//         (total, quantity) => total + quantity,
//         0
//     )

//     function handleQuantityChange(productId, quantity) {
//         const product = stationery.find((item) => item.id === productId)
//         if (!product) return

//         const safeQuantity = Math.max(0, quantity)

//         setSelectedQuantities((prev) => ({
//             ...prev,
//             [productId]: safeQuantity,
//         }))
//     }

//     function handleAddSelectedItems() {
//         stationery.forEach((product) => {
//             const quantity = selectedQuantities[product.id] || 0

//             if (quantity > 0) {
//                 addToCart(product, quantity, 'stationery')
//             }
//         })

//         setSelectedQuantities({})
//         openCart()
//     }

//     function handleSearch(value) {
//         setSearch(value)

//         const nextParams = new URLSearchParams(searchParams)

//         if (value.trim()) {
//             nextParams.set('search', value)
//         } else {
//             nextParams.delete('search')
//         }

//         setSearchParams(nextParams, { replace: true })
//     }

//     function clearFilters() {
//         setCategory('All')
//         handleSearch('')
//     }

//     return (
//         <main className="min-h-screen bg-[#F5F7FA] text-[#292D32]">

//             {/* HERO SECTION */}
//             <section className="relative overflow-hidden border-b border-[#DCE3EB] bg-white">
//                 <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#EAF0EB] opacity-70 blur-3xl" />

//                 <div className="relative mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
//                     <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

//                         <div className="max-w-2xl">
//                             <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#58765D]">
//                                 <Sparkles size={15} />
//                                 Everyday Study Essentials
//                             </div>

//                             <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-[#203653] sm:text-5xl lg:text-6xl">
//                                 Explore Our
//                                 <span className="block text-[#58765D]">
//                                     Stationery Collection
//                                 </span>
//                             </h1>

//                             <p className="mt-5 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
//                                 Discover everyday writing essentials and creative
//                                 companions for your learning, note-taking, and
//                                 classroom needs.
//                             </p>

//                             <div className="mt-7 flex flex-wrap items-center gap-3">
//                                 <a
//                                     href="#stationery-products"
//                                     className="inline-flex items-center gap-2 rounded-xl bg-[#203653] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#203653]/10 transition hover:-translate-y-0.5 hover:bg-[#2D496B]"
//                                 >
//                                     Browse Stationery
//                                     <ArrowRight size={17} />
//                                 </a>

//                                 <div className="flex items-center gap-2 px-2 text-sm font-medium text-[#64748B]">
//                                     <BookOpen size={17} className="text-[#77917A]" />
//                                     {Math.max(categories.length - 1, 0)} Categories Available
//                                 </div>
//                             </div>
//                         </div>

//                         {/* STATS CARD */}
//                         <div className="w-full max-w-sm rounded-3xl border border-[#DCE3EB] bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
//                             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
//                                 <Pencil size={26} />
//                             </div>

//                             <p className="mt-7 text-sm font-medium text-[#64748B]">
//                                 Available Collection
//                             </p>

//                             <div className="mt-2 flex items-end gap-3">
//                                 <span className="font-serif text-5xl font-bold text-[#203653]">
//                                     {stationery.length}
//                                 </span>

//                                 <span className="mb-1 text-sm font-semibold text-[#58765D]">
//                                     {stationery.length === 1 ? 'Product' : 'Products'}
//                                 </span>
//                             </div>

//                             <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
//                                 <div className="h-full w-full rounded-full bg-[#77917A]" />
//                             </div>

//                             <p className="mt-4 text-xs leading-5 text-[#64748B]">
//                                 Pens, notebooks, colours, and daily essentials
//                                 ready for your study list.
//                             </p>
//                         </div>

//                     </div>
//                 </div>
//             </section>

//             {/* PRODUCT COLLECTION */}
//             <section
//                 id="stationery-products"
//                 className="mx-auto max-w-7xl scroll-mt-20 px-5 py-14 sm:py-16 lg:px-8 lg:py-20"
//             >

//                 <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//                     <div>
//                         <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
//                             <span className="h-px w-7 bg-[#77917A]" />
//                             Find Your Stationery
//                         </div>

//                         <h2 className="font-serif text-3xl font-bold text-[#203653] sm:text-4xl">
//                             Explore Stationery
//                         </h2>

//                         <p className="mt-3 max-w-lg text-sm leading-6 text-[#64748B]">
//                             Search items, filter by category, and select
//                             quantities to add multiple items at once.
//                         </p>
//                     </div>

//                     <div className="flex w-fit items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#526071]">
//                         <Layers size={17} className="text-[#77917A]" />
//                         {filteredProducts.length}{' '}
//                         {filteredProducts.length === 1 ? 'Product' : 'Products'}
//                     </div>
//                 </div>

//                 {/* SEARCH & FILTER BAR */}
//                 <div className="mt-8 rounded-3xl border border-[#DCE3EB] bg-white p-4 shadow-sm sm:p-6">
//                     <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//                         <div className="relative w-full sm:max-w-md">
//                             <Search
//                                 size={18}
//                                 className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
//                             />

//                             <input
//                                 type="search"
//                                 value={search}
//                                 onChange={(e) => handleSearch(e.target.value)}
//                                 placeholder="Search pens, pencils, colours..."
//                                 aria-label="Search stationery"
//                                 className="w-full rounded-xl border border-[#DCE3EB] bg-[#F8FAFC] py-3 pl-11 pr-4 text-sm text-[#292D32] outline-none transition placeholder:text-[#718096] focus:border-[#58765D] focus:bg-white focus:ring-2 focus:ring-[#58765D]/15"
//                             />
//                         </div>

//                         <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64748B]">
//                             <SlidersHorizontal size={16} className="text-[#58765D]" />
//                             Filter by Category
//                         </div>
//                     </div>

//                     {/* CATEGORY FILTERS */}
//                     <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#EDF0F4] pt-4">
//                         {categories.map((item) => (
//                             <button
//                                 key={item}
//                                 type="button"
//                                 onClick={() => setCategory(item)}
//                                 className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition sm:px-5 sm:py-2.5 ${category === item
//                                         ? 'border-[#203653] bg-[#203653] text-white shadow-sm'
//                                         : 'border-[#DCE3EB] bg-[#F8FAFC] text-[#526071] hover:border-[#B8C7BA] hover:bg-[#EAF0EB] hover:text-[#203653]'
//                                     }`}
//                             >
//                                 {item}
//                             </button>
//                         ))}
//                     </div>
//                 </div>

//                 {/* PRODUCTS */}
//                 {filteredProducts.length === 0 ? (
//                     <div className="mt-10 rounded-3xl border border-dashed border-[#C8D2DE] bg-white px-6 py-16 text-center">
//                         <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
//                             <Pencil size={30} strokeWidth={1.5} />
//                         </div>

//                         {hasActiveFilter ? (
//                             <>
//                                 <h3 className="mt-6 font-serif text-2xl font-bold text-[#203653]">
//                                     No Products Found
//                                 </h3>

//                                 <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64748B]">
//                                     Try a different search keyword or category
//                                     to find what you are looking for.
//                                 </p>

//                                 <button
//                                     type="button"
//                                     onClick={clearFilters}
//                                     className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
//                                 >
//                                     Clear Filters
//                                 </button>
//                             </>
//                         ) : (
//                             <>
//                                 <h3 className="mt-6 font-serif text-2xl font-bold text-[#203653]">
//                                     No Stationery Available
//                                 </h3>

//                                 <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64748B]">
//                                     There are currently no stationery items
//                                     listed in this collection. Please check
//                                     back later.
//                                 </p>
//                             </>
//                         )}
//                     </div>
//                 ) : (
//                     <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">

//                         {filteredProducts.map((product, index) => {
//                             const quantity = selectedQuantities[product.id] || 0

//                             return (
//                                 <div
//                                     key={product.id}
//                                     className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white p-3.5 transition-all duration-300 sm:p-5 ${quantity > 0
//                                             ? 'border-[#58765D] shadow-xl shadow-[#58765D]/10'
//                                             : 'border-[#DCE3EB] shadow-sm hover:-translate-y-1.5 hover:border-[#B8C7BA] hover:shadow-xl hover:shadow-[#203653]/10'
//                                         }`}
//                                 >
//                                     <div className="flex flex-1 flex-col">

//                                         {/* PRODUCT IMAGE */}
//                                         <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#EAF1F7] text-[#203653]">
//                                             {product.image ? (
//                                                 <img
//                                                     src={product.image}
//                                                     alt={product.name}
//                                                     loading="lazy"
//                                                     className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
//                                                 />
//                                             ) : (
//                                                 <Pencil
//                                                     size={40}
//                                                     strokeWidth={1.4}
//                                                     className="text-[#58765D]"
//                                                 />
//                                             )}

//                                             <span className="absolute left-3 top-3 max-w-[calc(100%-64px)] truncate rounded-full border border-[#DCE3EB] bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#203653] shadow-sm">
//                                                 {product.category || 'Stationery'}
//                                             </span>

//                                             <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE3EB] bg-white/90 text-[10px] font-bold text-[#203653]">
//                                                 {String(index + 1).padStart(2, '0')}
//                                             </span>
//                                         </div>

//                                         {/* PRODUCT DETAILS */}
//                                         <div className="mt-4 flex-1">
//                                             <div className="flex items-center gap-2">
//                                                 <span className="h-1.5 w-1.5 rounded-full bg-[#77917A]" />
//                                                 <p className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-[#77917A]">
//                                                     {product.category || 'Stationery'}
//                                                 </p>
//                                             </div>

//                                             <h3 className="mt-2 line-clamp-2 font-serif text-base font-bold leading-snug text-[#203653] sm:text-lg">
//                                                 {product.name}
//                                             </h3>

//                                             {/* PRICE */}
//                                             <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
//                                                 {Number(product.beforePrice) > Number(product.price) ? (
//                                                     <>
//                                                         <span className="text-base font-extrabold text-[#58765D] sm:text-lg">
//                                                             Rs. {Number(product.price).toLocaleString('en-PK')}
//                                                         </span>

//                                                         <span className="text-xs font-medium text-slate-400 line-through sm:text-sm">
//                                                             Rs. {Number(product.beforePrice).toLocaleString('en-PK')}
//                                                         </span>
//                                                     </>
//                                                 ) : (
//                                                     <span className="text-base font-bold text-[#203653] sm:text-lg">
//                                                         Rs. {Number(product.price).toLocaleString('en-PK')}
//                                                     </span>
//                                                 )}
//                                             </div>
//                                         </div>

//                                         {/* DETAILS LINK */}
//                                         <Link
//                                             to={`/product/stationery/${product.id}`}
//                                             className="mt-4 flex items-center justify-between border-t border-[#EDF0F4] pt-3.5 text-xs font-bold text-[#203653] transition-colors group-hover:text-[#58765D] sm:text-sm"
//                                         >
//                                             <span>View Details</span>

//                                             <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#203653] group-hover:text-white">
//                                                 <ArrowRight size={16} />
//                                             </span>
//                                         </Link>
//                                     </div>

//                                     {/* QUANTITY SELECTOR */}
//                                     <div className="mt-3.5">
//                                         <div className="flex flex-col gap-2 rounded-2xl border border-[#DCE3EB] bg-[#F8FAFC] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
//                                             <span className="text-xs font-semibold text-[#526071]">
//                                                 Quantity
//                                             </span>

//                                             <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:gap-2.5">
//                                                 <button
//                                                     type="button"
//                                                     aria-label="Decrease quantity"
//                                                     disabled={quantity === 0}
//                                                     onClick={() =>
//                                                         handleQuantityChange(product.id, quantity - 1)
//                                                     }
//                                                     className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#DCE3EB] bg-white text-[#203653] transition hover:bg-[#EAF0EB] disabled:cursor-not-allowed disabled:opacity-40"
//                                                 >
//                                                     <Minus size={14} />
//                                                 </button>

//                                                 <span className="min-w-7 text-center text-sm font-bold text-[#203653]">
//                                                     {quantity}
//                                                 </span>

//                                                 <button
//                                                     type="button"
//                                                     aria-label="Increase quantity"
//                                                     onClick={() =>
//                                                         handleQuantityChange(product.id, quantity + 1)
//                                                     }
//                                                     className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#DCE3EB] bg-white text-[#203653] transition hover:bg-[#EAF0EB]"
//                                                 >
//                                                     <Plus size={14} />
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             )
//                         })}

//                     </div>
//                 )}
//             </section>

//             {/* BOTTOM CTA - MATCHING INSTITUTIONS */}
//             <section
//                 className={`px-5 lg:px-8 ${selectedCount > 0 ? 'pb-28 sm:pb-32' : 'pb-14 sm:pb-20'
//                     }`}
//             >
//                 <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#203653] px-6 py-10 sm:px-10 sm:py-12">
//                     <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />
//                     <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#58765D]/20 blur-3xl" />

//                     <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
//                         <div className="max-w-xl">
//                             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B8CDB9]">
//                                 <Sparkles size={15} />
//                                 Bahria Stationers
//                             </div>

//                             <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
//                                 Everything You Need for Your Studies.
//                             </h2>

//                             <p className="mt-3 text-sm leading-7 text-white/65">
//                                 Find your everyday stationery essentials and
//                                 make room for your next great idea.
//                             </p>
//                         </div>

//                         <Link
//                             to="/institutions"
//                             className="inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#203653] transition hover:-translate-y-1 hover:bg-[#EAF0EB]"
//                         >
//                             Browse Institutions
//                             <ArrowRight size={18} />
//                         </Link>
//                     </div>
//                 </div>
//             </section>

//             {/* BULK ADD BAR */}
//             {selectedCount > 0 && (
//                 <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE3EB] bg-white/95 px-4 py-4 shadow-[0_-8px_30px_rgba(32,54,83,0.12)] backdrop-blur sm:px-8">
//                     <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
//                         <div>
//                             <p className="text-sm font-bold text-[#203653]">
//                                 {selectedCount}{' '}
//                                 {selectedCount === 1 ? 'item' : 'items'} selected
//                             </p>

//                             <p className="text-xs text-[#64748B]">
//                                 {selectedItems.length} different{' '}
//                                 {selectedItems.length === 1 ? 'product' : 'products'}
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
//     )
// }

// export default Stationery

import { Link, useSearchParams } from "react-router-dom";
import {
    ArrowRight,
    Pencil,
    Search,
    SlidersHorizontal,
    BookOpen,
    Plus,
    Minus,
    ShoppingCart,
    Sparkles,
    Layers,
    X,
} from "lucide-react";
import { useEffect, useState } from "react";
import stationery from "../data/stationery";
import { useCart } from "../context/CartContext";

function Stationery() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [category, setCategory] = useState("All");
    const [selectedQuantities, setSelectedQuantities] = useState({});

    const { addToCart, openCart } = useCart();

    useEffect(() => {
        setSearch(searchParams.get("search") || "");
    }, [searchParams]);

    const categories = [
        "All",
        ...new Set(stationery.map((product) => product.category).filter(Boolean)),
    ];

    const hasActiveFilter = Boolean(search.trim()) || category !== "All";

    const filteredProducts = stationery.filter((product) => {
        const matchesSearch = (product.name || "")
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    const selectedItems = stationery
        .filter((product) => (selectedQuantities[product.id] || 0) > 0)
        .map((product) => ({
            product,
            quantity: selectedQuantities[product.id],
        }));

    const selectedCount = selectedItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const selectedTotal = selectedItems.reduce(
        (total, item) => total + Number(item.product.price) * item.quantity,
        0
    );

    function handleQuantityChange(productId, quantity) {
        const product = stationery.find((item) => item.id === productId);
        if (!product) return;

        const safeQuantity = Math.max(0, quantity);

        setSelectedQuantities((prev) => ({
            ...prev,
            [productId]: safeQuantity,
        }));
    }

    function handleAddSelectedItems() {
        selectedItems.forEach(({ product, quantity }) => {
            addToCart(product, quantity, "stationery");
        });

        setSelectedQuantities({});
        openCart();
    }

    function handleSearch(value) {
        setSearch(value);

        const nextParams = new URLSearchParams(searchParams);

        if (value.trim()) {
            nextParams.set("search", value);
        } else {
            nextParams.delete("search");
        }

        setSearchParams(nextParams, { replace: true });
    }

    function clearFilters() {
        setCategory("All");
        handleSearch("");
    }

    return (
        <main className="min-h-screen bg-[#F5F7FA] text-[#292D32]">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden border-b border-[#DCE3EB] bg-white">
                <div className="relative mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
                    <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

                        <div className="max-w-2xl animate-[fadeUp_0.5s_ease-out_both]">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#58765D]">
                                <Sparkles size={15} />
                                Everyday Study Essentials
                            </div>

                            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-[#203653] sm:text-5xl lg:text-6xl">
                                Explore Our
                                <span className="block text-[#58765D]">
                                    Stationery Collection
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
                                Discover everyday writing essentials and creative
                                companions for your learning, note-taking, and
                                classroom needs.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <a
                                    href="#stationery-products"
                                    className="group inline-flex items-center gap-2 rounded-xl bg-[#203653] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D496B] hover:shadow-md active:scale-95"
                                >
                                    Browse Stationery
                                    <ArrowRight
                                        size={17}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </a>

                                <div className="flex items-center gap-2 rounded-xl border border-[#DCE3EB] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#64748B]">
                                    <BookOpen size={17} className="text-[#77917A]" />
                                    {Math.max(categories.length - 1, 0)} Categories Available
                                </div>
                            </div>
                        </div>

                        {/* STATS CARD */}
                        <div className="w-full max-w-sm animate-[fadeUp_0.6s_ease-out_0.1s_both]">
                            <div className="rounded-3xl border border-[#DCE3EB] bg-[#F8FAFC] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#77917A]/50 hover:shadow-md sm:p-8">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D] transition-transform duration-300 hover:scale-105">
                                    <Pencil size={26} />
                                </div>

                                <p className="mt-7 text-sm font-medium text-[#64748B]">
                                    Available Collection
                                </p>

                                <div className="mt-2 flex items-end gap-3">
                                    <span className="font-serif text-5xl font-bold tabular-nums text-[#203653]">
                                        {stationery.length}
                                    </span>

                                    <span className="mb-1 text-sm font-semibold text-[#58765D]">
                                        {stationery.length === 1 ? "Product" : "Products"}
                                    </span>
                                </div>

                                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
                                    <div className="h-full w-full origin-left rounded-full bg-[#77917A] animate-[growLine_1s_cubic-bezier(0.22,1,0.36,1)_0.25s_both]" />
                                </div>

                                <p className="mt-4 text-xs leading-5 text-[#64748B]">
                                    Pens, notebooks, colours, and daily essentials
                                    ready for your study list.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* PRODUCT COLLECTION */}
            <section
                id="stationery-products"
                className="mx-auto max-w-7xl scroll-mt-20 px-5 py-14 sm:py-16 lg:px-8 lg:py-20"
            >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
                            <span className="h-px w-7 bg-[#77917A]" />
                            Find Your Stationery
                        </div>

                        <h2 className="font-serif text-3xl font-bold text-[#203653] sm:text-4xl">
                            Explore Stationery
                        </h2>

                        <p className="mt-3 max-w-lg text-sm leading-6 text-[#64748B]">
                            Search items, filter by category, and select
                            quantities to add multiple items at once.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#526071] shadow-2xs transition-colors hover:border-[#77917A]/50">
                        <Layers size={17} className="text-[#77917A]" />
                        {filteredProducts.length}{" "}
                        {filteredProducts.length === 1 ? "Product" : "Products"}
                    </div>
                </div>

                {/* SEARCH & FILTER BAR */}
                <div className="mt-8 rounded-2xl border border-[#DCE3EB] bg-white p-4 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-md">
                            <Search
                                size={18}
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Search pens, pencils, colours..."
                                aria-label="Search stationery"
                                className="w-full rounded-xl border border-[#DCE3EB] bg-[#F8FAFC] py-3 pl-11 pr-10 text-sm text-[#292D32] outline-none transition-all duration-200 placeholder:text-[#718096] focus:border-[#58765D] focus:bg-white focus:ring-4 focus:ring-[#58765D]/15"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => handleSearch("")}
                                    aria-label="Clear search"
                                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#EAF0EB] text-[#58765D] transition-colors hover:bg-[#203653] hover:text-white"
                                >
                                    <X size={13} />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                            <SlidersHorizontal size={16} className="text-[#58765D]" />
                            Filter by Category
                        </div>
                    </div>

                    {/* CATEGORY FILTERS */}
                    <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#EDF0F4] pt-4">
                        {categories.map((item) => (
                            <button
                                key={item}
                                type="button"
                                onClick={() => setCategory(item)}
                                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 sm:px-5 sm:py-2.5 ${category === item
                                        ? "border-[#203653] bg-[#203653] text-white shadow-sm"
                                        : "border-[#DCE3EB] bg-[#F8FAFC] text-[#526071] hover:-translate-y-0.5 hover:border-[#B8C7BA] hover:bg-[#EAF0EB] hover:text-[#203653]"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* PRODUCTS (EXACT SAME CARD DESIGN AS HOME) */}
                {filteredProducts.length === 0 ? (
                    <div className="mt-10 rounded-2xl border border-dashed border-[#C8D2DE] bg-white px-6 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
                            <Pencil size={30} strokeWidth={1.5} />
                        </div>

                        {hasActiveFilter ? (
                            <>
                                <h3 className="mt-6 font-serif text-2xl font-bold text-[#203653]">
                                    No Products Found
                                </h3>

                                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64748B]">
                                    Try a different search keyword or category
                                    to find what you are looking for.
                                </p>

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D496B] active:scale-95"
                                >
                                    Clear Filters
                                    <X
                                        size={15}
                                        className="transition-transform duration-200 group-hover:rotate-90"
                                    />
                                </button>
                            </>
                        ) : (
                            <>
                                <h3 className="mt-6 font-serif text-2xl font-bold text-[#203653]">
                                    No Stationery Available
                                </h3>

                                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64748B]">
                                    There are currently no stationery items
                                    listed in this collection. Please check
                                    back later.
                                </p>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                        {filteredProducts.map((product, index) => {
                            const quantity = selectedQuantities[product.id] || 0;
                            const hasDiscount =
                                Number(product.beforePrice) > Number(product.price);

                            return (
                                <div
                                    key={product.id}
                                    style={{
                                        animation: "fadeUp 0.45s ease-out both",
                                        animationDelay: `${Math.min(index, 11) * 40}ms`,
                                    }}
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
                                                <Pencil size={42} strokeWidth={1.3} />
                                            )}

                                            {hasDiscount && (
                                                <span className="absolute left-2.5 top-2.5 rounded-full bg-[#EAF0EB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#58765D]">
                                                    Sale
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-4 flex-1">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 sm:text-xs">
                                                {product.category || "Stationery"}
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
                            );
                        })}
                    </div>
                )}
            </section>

            {/* BOTTOM CTA - MATCHING INSTITUTIONS */}
            <section
                className={`px-5 lg:px-8 ${selectedCount > 0 ? "pb-28 sm:pb-32" : "pb-14 sm:pb-20"
                    }`}
            >
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#203653] px-6 py-10 shadow-lg sm:px-10 sm:py-12">
                    <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />

                    <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
                        <div className="max-w-xl">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B8CDB9]">
                                <Sparkles size={15} />
                                Bahria Stationers
                            </div>

                            <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl">
                                Everything You Need for Your Studies.
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-white/70">
                                Find your everyday stationery essentials and
                                make room for your next great idea.
                            </p>
                        </div>

                        <Link
                            to="/institutions"
                            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#203653] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAF0EB] active:scale-95"
                        >
                            Browse Institutions
                            <ArrowRight
                                size={18}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>
            </section>

            {/* BULK ADD BAR */}
            {selectedCount > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE3EB] bg-white px-4 py-4 shadow-[0_-8px_28px_rgba(32,54,83,0.12)] animate-[barSlideUp_240ms_ease-out] sm:px-8">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold text-[#203653]">
                                {selectedCount}{" "}
                                {selectedCount === 1 ? "item" : "items"} selected
                            </p>

                            <p className="text-xs text-[#64748B]">
                                {selectedItems.length} different{" "}
                                {selectedItems.length === 1 ? "product" : "products"}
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
    @keyframes fadeUp {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes growLine {
        from { transform: scaleX(0); }
        to { transform: scaleX(1); }
    }
    @keyframes barSlideUp {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`}</style>
        </main>
    );
}

export default Stationery;