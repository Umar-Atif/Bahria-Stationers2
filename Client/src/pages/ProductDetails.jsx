import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingBag,
    CheckCircle2,
    PackageCheck,
} from 'lucide-react'

import books from '../data/books'
import copies from '../data/copies'
import stationery from '../data/stationery'
import { useCart } from '../context/CartContext'

function ProductDetails() {
    const { type, id } = useParams()
    const navigate = useNavigate()
    const { addToCart, openCart } = useCart()

    const [quantity, setQuantity] = useState(1)

    const productData = {
        book: books,
        copy: copies,
        stationery: stationery,
    }

    const product = productData[type]?.find(
        (item) => String(item.id) === id
    )

    if (!product) {
        return (
            <main className="flex min-h-[65vh] items-center justify-center bg-[#F5F7FA] px-5 py-16">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-[#203653]">
                        Product not found
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        This product may have been removed or is unavailable.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
                    >
                        <ArrowLeft size={16} />
                        Go back
                    </button>
                </div>
            </main>
        )
    }

    const stock = product.stock == null
        ? null
        : Number(product.stock)

    const isOutOfStock = stock !== null && stock <= 0
    const isLowStock = stock !== null && stock > 0 && stock <= 5

    const price = Number(product.price || 0)

    const handleQuantityChange = (value) => {
        setQuantity((prev) => {
            const nextQuantity = Math.max(1, prev + value)

            if (stock !== null) {
                return Math.min(nextQuantity, stock)
            }

            return nextQuantity
        })
    }

    const handleAddToCart = () => {
        if (isOutOfStock) return

        addToCart(product, quantity, type)
        setQuantity(1)
        openCart()
    }

    return (
        <main className="min-h-[65vh] bg-[#F5F7FA] px-5 py-8 sm:py-10 lg:px-8 lg:py-12">
            <div className="mx-auto max-w-7xl">

                {/* BACK BUTTON */}
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#203653]"
                >
                    <ArrowLeft size={17} />
                    Back
                </button>

                <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">

                    {/* PRODUCT IMAGE */}
                    <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-[#EAF1F7] p-5 sm:min-h-[440px] sm:p-8">
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="max-h-[500px] w-full object-contain"
                            />
                        ) : (
                            <ShoppingBag
                                size={100}
                                strokeWidth={1.1}
                                className="text-[#203653]"
                            />
                        )}
                    </div>

                    {/* PRODUCT INFORMATION */}
                    <div className="flex flex-col justify-center py-2">

                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[#EAF0EB] px-3 py-1.5 text-xs font-semibold uppercase text-[#58765D]">
                                {type}
                            </span>
                        </div>

                        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#203653] sm:text-4xl lg:text-[42px]">
                            {product.name}
                        </h1>

                        <p className="mt-5 text-3xl font-bold text-[#203653]">
                            Rs. {price.toLocaleString('en-PK')}
                        </p>

                        {/* DESCRIPTION */}
                        <div className="mt-6 border-t border-slate-200 pt-5">
                            <h2 className="text-sm font-bold text-[#203653]">
                                Product description
                            </h2>

                            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">
                                {product.description ||
                                    'No description available for this product.'}
                            </p>
                        </div>

                        {/* STOCK STATUS */}
                        <div
                            className={`mt-5 flex items-center gap-2 text-sm font-semibold ${isOutOfStock
                                    ? 'text-red-600'
                                    : isLowStock
                                        ? 'text-amber-700'
                                        : 'text-[#58765D]'
                                }`}
                        >
                            {isOutOfStock ? (
                                <PackageCheck size={18} />
                            ) : (
                                <CheckCircle2 size={18} />
                            )}

                            {isOutOfStock
                                ? 'Currently out of stock'
                                : isLowStock
                                    ? `Only ${stock} left in stock`
                                    : 'In stock'}
                        </div>

                        {/* QUANTITY SELECTOR */}
                        <div className="mt-7">
                            <p className="mb-3 text-sm font-semibold text-[#203653]">
                                Quantity
                            </p>

                            <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white">

                                <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    disabled={quantity <= 1}
                                    onClick={() => handleQuantityChange(-1)}
                                    className="cursor-pointer p-3 text-[#203653] transition hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Minus size={16} />
                                </button>

                                <span className="min-w-12 text-center text-sm font-semibold text-[#203653]">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    disabled={
                                        stock !== null && quantity >= stock
                                    }
                                    onClick={() => handleQuantityChange(1)}
                                    className="cursor-pointer p-3 text-[#203653] transition hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Plus size={16} />
                                </button>

                            </div>
                        </div>

                        {/* TOTAL PRICE */}
                        <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                            <span className="text-sm font-medium text-slate-500">
                                Total Price
                            </span>

                            <span className="text-lg font-bold text-[#203653]">
                                Rs. {(price * quantity).toLocaleString('en-PK')}
                            </span>
                        </div>

                        {/* ADD TO CART */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={isOutOfStock}
                            className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#2D496B] disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
                        >
                            <ShoppingBag size={18} />
                            {isOutOfStock ? 'Out of stock' : 'Add to cart'}
                        </button>

                        {/* SHOPPING INFO */}
                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                            <PackageCheck
                                size={20}
                                className="mt-0.5 shrink-0 text-[#77917A]"
                            />

                            <div>
                                <p className="text-sm font-semibold text-[#203653]">
                                    Shopping made simple
                                </p>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Review your cart and confirm your order at checkout.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    )
}

export default ProductDetails;