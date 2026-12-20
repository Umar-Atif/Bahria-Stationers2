// import { useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import {
//     ArrowLeft,
//     Minus,
//     Plus,
//     ShoppingBag,
//     CheckCircle2,
//     PackageCheck,
// } from 'lucide-react'

// import books from '../data/books'
// import copies from '../data/copies'
// import stationery from '../data/stationery'
// import { useCart } from '../context/CartContext'

// function ProductDetails() {
//     const { type, id } = useParams()
//     const navigate = useNavigate()
//     const { addToCart, openCart } = useCart()

//     const [quantity, setQuantity] = useState(1)

//     const productData = {
//         book: books,
//         copy: copies,
//         stationery: stationery,
//     }

//     const product = productData[type]?.find(
//         (item) => String(item.id) === id
//     )

//     if (!product) {
//         return (
//             <main className="flex min-h-[65vh] items-center justify-center bg-[#F5F7FA] px-5 py-16">
//                 <div className="text-center">
//                     <h1 className="text-2xl font-bold text-[#203653]">
//                         Product not found
//                     </h1>

//                     <p className="mt-2 text-sm text-slate-500">
//                         This product may have been removed or is unavailable.
//                     </p>

//                     <button
//                         type="button"
//                         onClick={() => navigate(-1)}
//                         className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
//                     >
//                         <ArrowLeft size={16} />
//                         Go back
//                     </button>
//                 </div>
//             </main>
//         )
//     }

//     const stock = product.stock == null
//         ? null
//         : Number(product.stock)

//     const isOutOfStock = stock !== null && stock <= 0
//     const isLowStock = stock !== null && stock > 0 && stock <= 5

//     const price = Number(product.price || 0)

//     const handleQuantityChange = (value) => {
//         setQuantity((prev) => {
//             const nextQuantity = Math.max(1, prev + value)

//             if (stock !== null) {
//                 return Math.min(nextQuantity, stock)
//             }

//             return nextQuantity
//         })
//     }

//     const handleAddToCart = () => {
//         if (isOutOfStock) return

//         addToCart(product, quantity, type)
//         setQuantity(1)
//         openCart()
//     }

//     return (
//         <main className="min-h-[65vh] bg-[#F5F7FA] px-5 py-8 sm:py-10 lg:px-8 lg:py-12">
//             <div className="mx-auto max-w-7xl">

//                 {/* BACK BUTTON */}
//                 <button
//                     type="button"
//                     onClick={() => navigate(-1)}
//                     className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#203653]"
//                 >
//                     <ArrowLeft size={17} />
//                     Back
//                 </button>

//                 <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">

//                     {/* PRODUCT IMAGE */}
//                     <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-[#EAF1F7] p-5 sm:min-h-[440px] sm:p-8">
//                         {product.image ? (
//                             <img
//                                 src={product.image}
//                                 alt={product.name}
//                                 className="max-h-[500px] w-full object-contain"
//                             />
//                         ) : (
//                             <ShoppingBag
//                                 size={100}
//                                 strokeWidth={1.1}
//                                 className="text-[#203653]"
//                             />
//                         )}
//                     </div>

//                     {/* PRODUCT INFORMATION */}
//                     <div className="flex flex-col justify-center py-2">

//                         <div className="flex flex-wrap items-center gap-2">
//                             <span className="rounded-full bg-[#EAF0EB] px-3 py-1.5 text-xs font-semibold uppercase text-[#58765D]">
//                                 {type}
//                             </span>
//                         </div>

//                         <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#203653] sm:text-4xl lg:text-[42px]">
//                             {product.name}
//                         </h1>

//                         {/* Price */}
//                         <div className="mt-5 flex flex-wrap items-center gap-3">
//                             <p className={`text-3xl font-bold ${Number(product.beforePrice) > price
//                                     ? 'text-[#58765D]'
//                                     : 'text-[#203653]'
//                                 }`}>
//                                 Rs. {price.toLocaleString('en-PK')}
//                             </p>

//                             {Number(product.beforePrice) > price && (
//                                 <>
//                                     <span className="text-lg font-medium text-slate-400 line-through">
//                                         Rs. {Number(product.beforePrice).toLocaleString('en-PK')}
//                                     </span>

//                                     {/* <span className="rounded-full bg-[#EAF0EB] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#58765D]">
//                                         Sale
//                                     </span> */}
//                                 </>
//                             )}
//                         </div>

//                         {/* DESCRIPTION */}
//                         <div className="mt-6 border-t border-slate-200 pt-5">
//                             <h2 className="text-sm font-bold text-[#203653]">
//                                 Product description
//                             </h2>

//                             <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">
//                                 {product.description ||
//                                     'No description available for this product.'}
//                             </p>
//                         </div>

//                         {/* STOCK STATUS */}
//                         <div
//                             className={`mt-5 flex items-center gap-2 text-sm font-semibold ${isOutOfStock
//                                 ? 'text-red-600'
//                                 : isLowStock
//                                     ? 'text-amber-700'
//                                     : 'text-[#58765D]'
//                                 }`}
//                         >
//                             {isOutOfStock ? (
//                                 <PackageCheck size={18} />
//                             ) : (
//                                 <CheckCircle2 size={18} />
//                             )}

//                             {isOutOfStock
//                                 ? 'Currently out of stock'
//                                 : isLowStock
//                                     ? `Only ${stock} left in stock`
//                                     : 'In stock'}
//                         </div>

//                         {/* QUANTITY SELECTOR */}
//                         <div className="mt-7">
//                             <p className="mb-3 text-sm font-semibold text-[#203653]">
//                                 Quantity
//                             </p>

//                             <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white">

//                                 <button
//                                     type="button"
//                                     aria-label="Decrease quantity"
//                                     disabled={quantity <= 1}
//                                     onClick={() => handleQuantityChange(-1)}
//                                     className="cursor-pointer p-3 text-[#203653] transition hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
//                                 >
//                                     <Minus size={16} />
//                                 </button>

//                                 <span className="min-w-12 text-center text-sm font-semibold text-[#203653]">
//                                     {quantity}
//                                 </span>

//                                 <button
//                                     type="button"
//                                     aria-label="Increase quantity"
//                                     disabled={
//                                         stock !== null && quantity >= stock
//                                     }
//                                     onClick={() => handleQuantityChange(1)}
//                                     className="cursor-pointer p-3 text-[#203653] transition hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
//                                 >
//                                     <Plus size={16} />
//                                 </button>

//                             </div>
//                         </div>

//                         {/* TOTAL PRICE */}
//                         <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
//                             <span className="text-sm font-medium text-slate-500">
//                                 Total Price
//                             </span>

//                             <span className="text-lg font-bold text-[#203653]">
//                                 Rs. {(price * quantity).toLocaleString('en-PK')}
//                             </span>
//                         </div>

//                         {/* ADD TO CART */}
//                         <button
//                             type="button"
//                             onClick={handleAddToCart}
//                             disabled={isOutOfStock}
//                             className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#2D496B] disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
//                         >
//                             <ShoppingBag size={18} />
//                             {isOutOfStock ? 'Out of stock' : 'Add to cart'}
//                         </button>

//                         {/* SHOPPING INFO */}
//                         <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
//                             <PackageCheck
//                                 size={20}
//                                 className="mt-0.5 shrink-0 text-[#77917A]"
//                             />

//                             <div>
//                                 <p className="text-sm font-semibold text-[#203653]">
//                                     Shopping made simple
//                                 </p>

//                                 <p className="mt-1 text-xs leading-5 text-slate-500">
//                                     Review your cart and confirm your order at checkout.
//                                 </p>
//                             </div>
//                         </div>

//                     </div>
//                 </div>
//             </div>
//         </main>
//     )
// }

// export default ProductDetails;

import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    ArrowLeft,
    Minus,
    Plus,
    ShoppingBag,
    CheckCircle2,
    PackageCheck,
    Sparkles,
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
                <div className="w-full max-w-md rounded-2xl border border-[#DCE3EB] bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF1F7] text-[#203653]">
                        <ShoppingBag size={26} />
                    </div>

                    <h1 className="mt-5 font-serif text-2xl font-bold text-[#203653]">
                        Product not found
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-[#64748B]">
                        This product may have been removed or is unavailable.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#203653] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D496B] active:scale-95"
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
    const hasDiscount = Number(product.beforePrice) > price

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
                    className="group inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#64748B] transition-colors duration-200 hover:text-[#203653]"
                >
                    <ArrowLeft
                        size={17}
                        className="transition-transform duration-200 group-hover:-translate-x-1"
                    />
                    Back
                </button>

                <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">

                    {/* PRODUCT IMAGE */}
                    <div className="group relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-[#DCE3EB] bg-[#EAF1F7] p-5 transition-all duration-300 hover:border-[#77917A]/60 sm:min-h-[440px] sm:p-8 animate-[fadeUp_0.45s_ease-out_both]">
                        {hasDiscount && (
                            <span className="absolute left-4 top-4 rounded-full bg-[#EAF0EB] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#58765D] shadow-2xs">
                                Sale
                            </span>
                        )}

                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="max-h-[500px] w-full object-contain transition-transform duration-300 ease-out group-hover:scale-105"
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
                    <div className="flex flex-col justify-center py-2 animate-[fadeUp_0.55s_ease-out_0.08s_both]">

                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EB] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#58765D]">
                                <Sparkles size={13} />
                                {type}
                            </span>
                        </div>

                        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#203653] sm:text-4xl lg:text-[42px]">
                            {product.name}
                        </h1>

                        {/* Price */}
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <p
                                className={`text-3xl font-bold tabular-nums ${hasDiscount ? 'text-[#58765D]' : 'text-[#203653]'
                                    }`}
                            >
                                Rs. {price.toLocaleString('en-PK')}
                            </p>

                            {hasDiscount && (
                                <span className="text-lg font-medium tabular-nums text-slate-400 line-through">
                                    Rs. {Number(product.beforePrice).toLocaleString('en-PK')}
                                </span>
                            )}
                        </div>

                        {/* DESCRIPTION */}
                        <div className="mt-6 border-t border-[#DCE3EB] pt-5">
                            <h2 className="text-sm font-bold text-[#203653]">
                                Product description
                            </h2>

                            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#64748B]">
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

                            <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#DCE3EB] bg-white shadow-2xs">
                                <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    disabled={quantity <= 1}
                                    onClick={() => handleQuantityChange(-1)}
                                    className="cursor-pointer p-3 text-[#203653] transition-colors hover:bg-[#EAF0EB] active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                                >
                                    <Minus size={16} />
                                </button>

                                <span className="min-w-12 text-center text-sm font-bold tabular-nums text-[#203653]">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    disabled={stock !== null && quantity >= stock}
                                    onClick={() => handleQuantityChange(1)}
                                    className="cursor-pointer p-3 text-[#203653] transition-colors hover:bg-[#EAF0EB] active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        {/* TOTAL PRICE */}
                        <div className="mt-5 flex items-center justify-between rounded-xl border border-[#DCE3EB] bg-white p-4">
                            <span className="text-sm font-medium text-[#64748B]">
                                Total Price
                            </span>

                            <span className="text-lg font-bold tabular-nums text-[#203653]">
                                Rs. {(price * quantity).toLocaleString('en-PK')}
                            </span>
                        </div>

                        {/* ADD TO CART */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={isOutOfStock}
                            className="group mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#203653] px-6 py-4 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#172A43] active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:hover:translate-y-0 sm:w-auto"
                        >
                            <ShoppingBag
                                size={18}
                                className="transition-transform duration-200 group-hover:-rotate-6"
                            />
                            {isOutOfStock ? 'Out of stock' : 'Add to cart'}
                        </button>

                        {/* SHOPPING INFO */}
                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#DCE3EB] bg-white p-4">
                            <PackageCheck
                                size={20}
                                className="mt-0.5 shrink-0 text-[#77917A]"
                            />

                            <div>
                                <p className="text-sm font-semibold text-[#203653]">
                                    Shopping made simple
                                </p>

                                <p className="mt-1 text-xs leading-5 text-[#64748B]">
                                    Review your cart and confirm your order at checkout.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </main>
    )
}

export default ProductDetails