import { Link, useSearchParams } from 'react-router-dom'
import {
    ArrowRight,
    Pencil,
    Search,
    SlidersHorizontal,
    BookOpen,
    Plus,
    Minus,
    ShoppingCart
} from 'lucide-react'
import { useEffect, useState } from 'react'
import stationery from "../data/stationery"
import { useCart } from "../context/CartContext"

function Stationery() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [search, setSearch] = useState(searchParams.get('search') || '')
    const [category, setCategory] = useState('All')
    const [selectedQuantities, setSelectedQuantities] = useState({})

    const { addToCart, openCart } = useCart()

    useEffect(() => {
        setSearch(searchParams.get('search') || '')
    }, [searchParams])

    const categories = [
        'All',
        ...new Set(stationery.map((product) => product.category)),
    ]

    const filteredProducts = stationery.filter((product) => {
        const matchesSearch = (product.name || '')
            .toLowerCase()
            .includes(search.trim().toLowerCase())

        const matchesCategory =
            category === 'All' || product.category === category

        return matchesSearch && matchesCategory
    })

    const selectedItems = stationery
        .filter((product) => (selectedQuantities[product.id] || 0) > 0)
        .map((product) => ({
            product,
            quantity: selectedQuantities[product.id]
        }))

    const selectedCount = Object.values(selectedQuantities).reduce(
        (total, quantity) => total + quantity,
        0
    )

    function handleQuantityChange(productId, quantity) {
        const product = stationery.find((item) => item.id === productId)
        if (!product) return

        const safeQuantity = Math.max(0, quantity)

        setSelectedQuantities((prev) => ({
            ...prev,
            [productId]: safeQuantity
        }))
    }

    function handleAddSelectedItems() {
        stationery.forEach((product) => {
            const quantity = selectedQuantities[product.id] || 0

            if (quantity > 0) {
                addToCart(product, quantity, "stationery")
            }
        })

        setSelectedQuantities({})
        openCart()
    }

    function handleSearch(value) {
        setSearch(value)

        const nextParams = new URLSearchParams(searchParams)

        if (value.trim()) {
            nextParams.set('search', value)
        } else {
            nextParams.delete('search')
        }

        setSearchParams(nextParams, { replace: true })
    }

    function clearFilters() {
        setCategory('All')
        handleSearch('')
    }

    return (
        <main className="bg-[#F1F4F8] text-[#292D32]">

            {/* PAGE INTRODUCTION */}
            <section className="border-b border-[#DCE3EB] bg-white">
                <div className="mx-auto max-w-7xl px-5 py-10 sm:py-12 lg:px-8">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#58765D] shadow-sm">
                                <Pencil size={15} />
                                Everyday essentials
                            </div>

                            <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl lg:text-5xl">
                                Stationery Collection
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#526071] sm:text-base">
                                Discover everyday writing essentials and
                                creative companions for your learning,
                                writing and everyday needs.
                            </p>
                        </div>

                        <div className="flex w-fit items-center gap-3 rounded-xl border border-[#DCE3EB] bg-white px-4 py-3 shadow-sm">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF1F7] text-[#203653]">
                                <BookOpen size={20} />
                            </span>

                            <div>
                                <p className="text-xl font-bold text-[#203653]">
                                    {stationery.length}
                                </p>
                                <p className="text-xs font-medium text-[#64748B]">
                                    Available products
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* PRODUCT COLLECTION */}
            <section
                id="stationery-products"
                className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8 lg:py-16"
            >

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
                            Find your favourites
                        </p>

                        <h2 className="mt-2 font-serif text-2xl font-bold text-[#203653] sm:text-3xl">
                            Explore Stationery
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[#526071]">
                            Find everything you need for writing,
                            learning and creativity.
                        </p>
                    </div>

                    <span className="text-sm font-medium text-[#526071]">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
                    </span>
                </div>

                {/* SEARCH */}
                <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-[#D5DEE8] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">

                    <div className="relative w-full sm:max-w-md">
                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#526071]"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search pens, pencils, colours..."
                            aria-label="Search stationery"
                            className="w-full rounded-xl border border-[#CCD6E2] bg-[#F5F7FA] py-3 pl-11 pr-4 text-sm text-[#292D32] outline-none transition placeholder:text-[#718096] focus:border-[#58765D] focus:ring-2 focus:ring-[#58765D]/15"
                        />
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-[#526071]">
                        <SlidersHorizontal size={16} />
                        Filter by category
                    </div>
                </div>

                {/* CATEGORY FILTERS */}
                <div className="mb-8 mt-5 flex flex-wrap gap-2.5">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setCategory(item)}
                            className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition ${category === item
                                ? 'border-[#203653] bg-[#203653] text-white shadow-sm'
                                : 'border-[#CCD6E2] bg-white text-[#40536A] hover:border-[#58765D] hover:bg-[#EDF2EE]'
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* PRODUCTS */}
                {filteredProducts.length === 0 ? (
                    <div className="rounded-2xl border border-[#D5DEE8] bg-white px-5 py-16 text-center shadow-sm sm:py-20">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF1F7] text-[#203653]">
                            <Pencil size={30} strokeWidth={1.5} />
                        </div>

                        <h2 className="mt-5 font-serif text-2xl font-bold text-[#203653]">
                            No products found
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#526071]">
                            Try a different search or category to find
                            what you are looking for.
                        </p>

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-6 cursor-pointer rounded-xl border border-[#203653]/20 px-5 py-2.5 text-sm font-semibold text-[#203653] transition hover:bg-[#203653] hover:text-white"
                        >
                            Clear filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">

                        {filteredProducts.map((product) => {
                            const quantity = selectedQuantities[product.id] || 0

                            return (
                                <div
                                    key={product.id}
                                    className={`group flex flex-col rounded-2xl border bg-white p-3.5 transition duration-300 sm:p-4 ${quantity > 0
                                        ? "border-[#77917A] shadow-md"
                                        : "border-[#D5DEE8] shadow-sm hover:-translate-y-1 hover:border-[#B8C7BA] hover:shadow-lg hover:shadow-slate-300/50"
                                        }`}
                                >
                                    <div className="flex flex-1 flex-col">

                                        {/* PRODUCT IMAGE */}
                                        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#E8EEF5] text-[#203653]">

                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
                                                />
                                            ) : (
                                                <Pencil
                                                    size={42}
                                                    strokeWidth={1.4}
                                                    className="text-[#58765D]"
                                                />
                                            )}

                                            <span className="absolute left-2.5 top-2.5 max-w-[calc(100%-20px)] truncate rounded-full border border-[#DCE3EB] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#203653] shadow-sm">
                                                {product.category || 'Stationery'}
                                            </span>
                                        </div>

                                        {/* PRODUCT DETAILS */}
                                        <div className="mt-4 flex-1">
                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#718096]">
                                                {product.category || 'Stationery'}
                                            </p>

                                            <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-[#203653]">
                                                {product.name}
                                            </h3>

                                            <p className="mt-3 text-lg font-bold text-[#203653]">
                                                Rs. {Number(product.price).toLocaleString('en-PK')}
                                            </p>
                                        </div>

                                        {/* DETAILS LINK */}
                                        <Link
                                            to={`/product/stationery/${product.id}`}
                                            className="mt-4 inline-flex items-center justify-between border-t border-[#E5EAF0] pt-3 text-sm font-semibold text-[#203653] transition hover:text-[#58765D]"
                                        >
                                            View Details

                                            <span className="text-[#203653] transition group-hover:translate-x-1 group-hover:text-[#58765D]">
                                                <ArrowRight size={17} />
                                            </span>
                                        </Link>
                                    </div>

                                    {/* QUANTITY SELECTOR */}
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
                            )
                        })}

                    </div>
                )}
            </section>

            {/* BOTTOM BANNER - SAME AS INSTITUTIONS PAGE */}
            <section className="px-5 pb-12 sm:pb-14 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 rounded-3xl border border-[#DCE3EB] bg-white p-6 sm:flex-row sm:items-center sm:p-8">

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
                            Bahria Stationers
                        </p>

                        <h2 className="mt-2 font-serif text-2xl font-bold text-[#203653]">
                            Everything for your studies.
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[#526071]">
                            Find your everyday stationery essentials and
                            make room for your next great idea.
                        </p>
                    </div>

                    <Link
                        to="/institutions"
                        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#203653] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
                    >
                        Browse institutions
                        <ArrowRight size={17} />
                    </Link>

                </div>
            </section>

            {/* BULK ADD BAR */}
            {selectedCount > 0 && (
                <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D5DEE8] bg-white/95 px-4 py-4 shadow-[0_-8px_30px_rgba(32,54,83,0.12)] backdrop-blur sm:px-8">

                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

                        <div>
                            <p className="text-sm font-bold text-[#203653]">
                                {selectedCount} {selectedCount === 1 ? 'item' : 'items'} selected
                            </p>

                            <p className="text-xs text-[#64748B]">
                                {selectedItems.length} different products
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
    )
}

export default Stationery;