// import { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { Menu, X, ShoppingCart } from "lucide-react";
// import { useCart } from "../context/CartContext";

// function Navbar() {
//     const [menuOpen, setMenuOpen] = useState(false);
//     const { openCart, cartCount } = useCart();

//     const links = [
//         { label: "Home", to: "/" },
//         { label: "Institutions", to: "/institutions" },
//         { label: "Stationery", to: "/stationery" },
//     ];

//     const closeMenu = () => setMenuOpen(false);

//     const navLinkClass = ({ isActive }) =>
//         `rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${isActive
//             ? "bg-[#77917A] text-white"
//             : "text-slate-200 hover:bg-white/10 hover:text-white"
//         }`;

//     return (
//         <header className="sticky top-0 z-50 border-b border-[#344B68] bg-[#172A43] text-white shadow-lg">

//             {/* Main Navbar */}
//             <div className="relative flex w-full items-center justify-between px-5 py-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">

//                 {/* Brand */}
//                 <Link
//                     to="/"
//                     onClick={closeMenu}
//                     className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
//                 >
//                     <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white text-base font-black text-[#203653] shadow-sm transition group-hover:bg-[#E8EFE8] sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg">
//                         B
//                     </span>

//                     <span className="min-w-0">
//                         <span className="block whitespace-nowrap text-xs font-black tracking-tight text-white sm:text-lg lg:text-xl">
//                             BAHRIA STATIONERS
//                         </span>

//                         <span className="mt-0.5 hidden text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-300 sm:block">
//                             Your Everyday Study Companion
//                         </span>
//                     </span>
//                 </Link>

//                 {/* Desktop Navigation - Exact Center */}
//                 <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex">
//                     {links.map((link) => (
//                         <NavLink
//                             key={link.to}
//                             to={link.to}
//                             end={link.to === "/"}
//                             className={navLinkClass}
//                         >
//                             {link.label}
//                         </NavLink>
//                     ))}
//                 </nav>

//                 {/* Header Actions */}
//                 <div className="flex shrink-0 items-center gap-2 sm:gap-3">

//                     {/* Shopping Cart - Added 'relative' here */}
//                     <button
//                         onClick={openCart}
//                         className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white transition hover:border-[#A9C2AB] hover:bg-white/10 cursor-pointer"
//                     >
//                         <ShoppingCart size={22} />

//                         {cartCount > 0 && (
//                             <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#77917A] text-[11px] font-bold text-white shadow-md">
//                                 {cartCount}
//                             </span>
//                         )}
//                     </button>

//                     {/* Mobile Menu Button */}
//                     <button
//                         type="button"
//                         aria-label={menuOpen ? "Close menu" : "Open menu"}
//                         aria-expanded={menuOpen}
//                         onClick={() => setMenuOpen((previous) => !previous)}
//                         className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white transition hover:border-[#A9C2AB] hover:bg-white/10 lg:hidden"
//                     >
//                         {menuOpen ? <X size={21} /> : <Menu size={21} />}
//                     </button>
//                 </div>
//             </div>

//             {/* Mobile Navigation */}
//             {menuOpen && (
//                 <nav className="border-t border-[#344B68] bg-[#203653] px-4 py-3 shadow-lg lg:hidden sm:px-8">
//                     {links.map((link) => (
//                         <NavLink
//                             key={link.to}
//                             to={link.to}
//                             end={link.to === "/"}
//                             onClick={closeMenu}
//                             className={({ isActive }) =>
//                                 `mb-1 block rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive
//                                     ? "bg-[#77917A] text-white"
//                                     : "text-slate-200 hover:bg-white/10 hover:text-white"
//                                 }`
//                             }
//                         >
//                             {link.label}
//                         </NavLink>
//                     ))}
//                 </nav>
//             )}
//         </header>
//     );
// }

// export default Navbar;

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { openCart, cartCount } = useCart();

    const links = [
        { label: "Home", to: "/" },
        { label: "Institutions", to: "/institutions" },
        { label: "Stationery", to: "/stationery" },
    ];

    const closeMenu = () => setMenuOpen(false);

    const navLinkClass = ({ isActive }) =>
        `rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ease-out ${isActive
            ? "bg-[#77917A] text-white shadow-sm shadow-[#77917A]/30"
            : "text-slate-200 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white active:translate-y-0"
        }`;

    return (
        <>
            {/* Custom Keyframe Animations */}
            <style>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-8px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes popIn {
                    0% {
                        opacity: 0;
                        transform: scale(0.4);
                    }
                    75% {
                        transform: scale(1.15);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-slideDown {
                    animation: slideDown 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-popIn {
                    animation: popIn 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                }
            `}</style>

            <header className="sticky top-0 z-50 border-b border-[#344B68] bg-[#172A43]/95 text-white shadow-lg backdrop-blur-md transition-colors duration-300">
                {/* Main Navbar */}
                <div className="relative flex w-full items-center justify-between px-5 py-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
                    {/* Brand */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="group flex min-w-0 items-center gap-2 sm:gap-2.5"
                    >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white text-base font-black text-[#203653] shadow-sm transition-all duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105 group-hover:bg-[#E8EFE8] group-active:scale-95 sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg">
                            B
                        </span>

                        <span className="min-w-0">
                            <span className="block whitespace-nowrap text-xs font-black tracking-tight text-white transition-colors duration-200 group-hover:text-[#E8EFE8] sm:text-lg lg:text-xl">
                                BAHRIA STATIONERS
                            </span>

                            <span className="mt-0.5 hidden text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-300 transition-colors duration-200 group-hover:text-[#A9C2AB] sm:block">
                                Your Everyday Study Companion
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation - Exact Center */}
                    <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === "/"}
                                className={navLinkClass}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Header Actions */}
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        {/* Shopping Cart */}
                        <button
                            type="button"
                            onClick={openCart}
                            aria-label="Open shopping cart"
                            className="group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white transition-all duration-200 ease-out hover:border-[#A9C2AB] hover:bg-white/10 active:scale-95"
                        >
                            <ShoppingCart
                                size={22}
                                className="transition-transform duration-200 group-hover:scale-105"
                            />

                            {cartCount > 0 && (
                                <span
                                    key={cartCount}
                                    className="animate-popIn absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#77917A] text-[11px] font-bold text-white shadow-md ring-2 ring-[#172A43]"
                                >
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((previous) => !previous)}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 text-white transition-all duration-200 ease-out hover:border-[#A9C2AB] hover:bg-white/10 active:scale-95 lg:hidden"
                        >
                            <span
                                className={`transition-transform duration-200 ${menuOpen ? "rotate-90" : "rotate-0"
                                    }`}
                            >
                                {menuOpen ? <X size={21} /> : <Menu size={21} />}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <nav className="animate-slideDown border-t border-[#344B68] bg-[#203653] px-4 py-3 shadow-lg sm:px-8 lg:hidden">
                        {links.map((link, index) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === "/"}
                                onClick={closeMenu}
                                style={{ animationDelay: `${index * 40}ms` }}
                                className={({ isActive }) =>
                                    `animate-slideDown mb-1 block rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${isActive
                                        ? "translate-x-1 bg-[#77917A] text-white shadow-sm"
                                        : "text-slate-200 hover:translate-x-1 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>
                )}
            </header>
        </>
    );
}

export default Navbar;