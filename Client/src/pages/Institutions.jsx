// import { Link } from 'react-router-dom'
// import {
//     ArrowRight,
//     BookOpen,
//     GraduationCap,
//     School,
//     LibraryBig,
//     Sparkles,
// } from 'lucide-react'

// import institutions from "../data/institutions"
// import schoolImage from '../assets/school-image.webp'
// import collegeImage from '../assets/college-image.webp'

// const fallbackImages = {
//     school: schoolImage,
//     college: collegeImage,
// }

// function Institutions() {
//     const categories = institutions.map((institution) => {
//         const type =
//             institution.type?.toLowerCase() === 'college'
//                 ? 'college'
//                 : 'school'

//         return {
//             id: institution.id,
//             name: institution.name,
//             type,
//             description:
//                 type === 'college'
//                     ? 'Explore academic essentials selected for your college.'
//                     : 'Find books and school essentials for every class.',
//             image: institution.image || fallbackImages[type],
//             path: `/institution/${institution.slug}`,
//             icon: type === 'college' ? GraduationCap : BookOpen,
//         }
//     })

//     return (
//         <main className="min-h-screen bg-[#F5F7FA] text-[#292D32]">

//             {/* HERO SECTION */}
//             <section className="relative overflow-hidden border-b border-[#DCE3EB] bg-white">

//                 <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#EAF0EB] blur-3xl opacity-70" />

//                 <div className="relative mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20">

//                     <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

//                         <div className="max-w-2xl">

//                             <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#58765D]">
//                                 <Sparkles size={15} />
//                                 Your Academic Journey Starts Here
//                             </div>

//                             <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-[#203653] sm:text-5xl lg:text-6xl">
//                                 Find Your
//                                 <span className="block text-[#58765D]">
//                                     School or College
//                                 </span>
//                             </h1>

//                             <p className="mt-5 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
//                                 Discover your institution and find all the
//                                 books, stationery and academic essentials
//                                 you need to make your learning journey easier.
//                             </p>

//                             <div className="mt-7 flex flex-wrap items-center gap-3">

//                                 <a
//                                     href="#institutions"
//                                     className="inline-flex items-center gap-2 rounded-xl bg-[#203653] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#203653]/10 transition hover:-translate-y-0.5 hover:bg-[#2D496B]"
//                                 >
//                                     Browse Institutions
//                                     <ArrowRight size={17} />
//                                 </a>

//                                 <div className="flex items-center gap-2 px-2 text-sm font-medium text-[#64748B]">
//                                     <BookOpen size={17} className="text-[#77917A]" />
//                                     Books & Study Essentials
//                                 </div>

//                             </div>
//                         </div>

//                         {/* STATS CARD */}
//                         <div className="w-full max-w-sm rounded-3xl border border-[#DCE3EB] bg-[#F8FAFC] p-6 shadow-sm sm:p-8">

//                             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
//                                 <LibraryBig size={28} />
//                             </div>

//                             <p className="mt-7 text-sm font-medium text-[#64748B]">
//                                 Explore Our Collection
//                             </p>

//                             <div className="mt-2 flex items-end gap-3">
//                                 <span className="font-serif text-5xl font-bold text-[#203653]">
//                                     {institutions.length}
//                                 </span>

//                                 <span className="mb-1 text-sm font-semibold text-[#58765D]">
//                                     {institutions.length === 1
//                                         ? 'Institution'
//                                         : 'Institutions'}
//                                 </span>
//                             </div>

//                             <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
//                                 <div className="h-full w-full rounded-full bg-[#77917A]" />
//                             </div>

//                             <p className="mt-4 text-xs leading-5 text-[#64748B]">
//                                 Your trusted destination for school and
//                                 college learning essentials.
//                             </p>

//                         </div>

//                     </div>
//                 </div>
//             </section>

//             {/* INSTITUTION SECTION */}
//             <section
//                 id="institutions"
//                 className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20"
//             >

//                 <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

//                     <div>
//                         <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
//                             <span className="h-px w-7 bg-[#77917A]" />
//                             Find Your Institution
//                         </div>

//                         <h2 className="font-serif text-3xl font-bold text-[#203653] sm:text-4xl">
//                             Browse Institutions
//                         </h2>

//                         <p className="mt-3 max-w-lg text-sm leading-6 text-[#64748B]">
//                             Select your school or college to discover
//                             available classes, books and products.
//                         </p>
//                     </div>

//                     <div className="flex w-fit items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#526071]">
//                         <School size={17} className="text-[#77917A]" />
//                         {categories.length} Available
//                     </div>

//                 </div>

//                 {/* INSTITUTION CARDS */}
//                 {categories.length > 0 ? (

//                     <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

//                         {categories.map((category, index) => {
//                             const Icon = category.icon

//                             return (
//                                 <Link
//                                     to={category.path}
//                                     key={category.id}
//                                     className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#DCE3EB] bg-white transition-all duration-300 hover:-translate-y-2 hover:border-[#B8C7BA] hover:shadow-2xl hover:shadow-[#203653]/10"
//                                 >

//                                     {/* IMAGE */}
//                                     <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF1F7]">

//                                         <img
//                                             src={category.image}
//                                             alt={category.name}
//                                             loading="lazy"
//                                             className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                         />

//                                         <div className="absolute inset-0 bg-gradient-to-t from-[#142B46]/60 via-transparent to-[#142B46]/10" />

//                                         {/* TYPE BADGE */}
//                                         <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/95 px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest text-[#203653] shadow-sm backdrop-blur-sm">
//                                             <Icon size={14} className="text-[#58765D]" />
//                                             {category.type}
//                                         </div>

//                                         {/* IMAGE BOTTOM LABEL */}
//                                         <div className="absolute bottom-5 left-5 right-5">
//                                             <p className="text-xs font-medium tracking-wide text-white/80">
//                                                 BAHRIA STATIONERS
//                                             </p>

//                                             <h3 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
//                                                 {category.name}
//                                             </h3>
//                                         </div>

//                                         {/* INDEX */}
//                                         <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/20 text-xs font-bold text-white backdrop-blur-md">
//                                             {String(index + 1).padStart(2, '0')}
//                                         </div>

//                                     </div>

//                                     {/* CARD DETAILS */}
//                                     <div className="flex flex-1 flex-col p-5 sm:p-6">

//                                         <div className="flex items-center gap-2">
//                                             <span className="h-1.5 w-1.5 rounded-full bg-[#77917A]" />
//                                             <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#77917A]">
//                                                 Books & Study Essentials
//                                             </p>
//                                         </div>

//                                         <p className="mt-3 flex-1 text-sm leading-6 text-[#64748B]">
//                                             {category.description}
//                                         </p>

//                                         {/* EXPLORE BUTTON */}
//                                         <div className="mt-6 flex items-center justify-between border-t border-[#EDF0F4] pt-5">

//                                             <span className="text-sm font-bold text-[#203653] transition-colors group-hover:text-[#58765D]">
//                                                 Explore Institution
//                                             </span>

//                                             <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition-all duration-300 group-hover:bg-[#203653] group-hover:text-white group-hover:translate-x-1">
//                                                 <ArrowRight size={19} />
//                                             </span>

//                                         </div>

//                                     </div>

//                                 </Link>
//                             )
//                         })}

//                     </div>

//                 ) : (

//                     /* EMPTY STATE */
//                     <div className="mt-10 rounded-3xl border border-dashed border-[#C8D2DE] bg-white px-6 py-16 text-center">

//                         <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
//                             <BookOpen size={30} />
//                         </div>

//                         <h3 className="mt-6 font-serif text-2xl font-bold text-[#203653]">
//                             No Institutions Available
//                         </h3>

//                         <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64748B]">
//                             Schools and colleges will appear here once
//                             they are added to our collection.
//                         </p>

//                     </div>

//                 )}

//             </section>

//             {/* BOTTOM CTA */}
//             <section className="px-5 pb-14 sm:pb-20 lg:px-8">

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
//                                 From essential textbooks to everyday
//                                 stationery, find everything for your
//                                 academic journey in one place.
//                             </p>

//                         </div>

//                         <Link
//                             to="/"
//                             className="inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#203653] transition hover:-translate-y-1 hover:bg-[#EAF0EB]"
//                         >
//                             Back to Home
//                             <ArrowRight size={18} />
//                         </Link>

//                     </div>

//                 </div>

//             </section>

//         </main>
//     )
// }

// export default Institutions

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    School,
    LibraryBig,
    Sparkles,
} from 'lucide-react'

import institutions from "../data/institutions"
import schoolImage from '../assets/school-image.webp'
import collegeImage from '../assets/college-image.webp'

const fallbackImages = {
    school: schoolImage,
    college: collegeImage,
}

function Reveal({ children, delay = 0, className = '' }) {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-500 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                } ${className}`}
        >
            {children}
        </div>
    )
}

function Institutions() {
    const categories = institutions.map((institution) => {
        const type =
            institution.type?.toLowerCase() === 'college'
                ? 'college'
                : 'school'

        return {
            id: institution.id,
            name: institution.name,
            type,
            description:
                type === 'college'
                    ? 'Explore academic essentials selected for your college.'
                    : 'Find books and school essentials for every class.',
            image: institution.image || fallbackImages[type],
            path: `/institution/${institution.slug}`,
            icon: type === 'college' ? GraduationCap : BookOpen,
        }
    })

    return (
        <main className="min-h-screen bg-[#F5F7FA] text-[#292D32]">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden border-b border-[#DCE3EB] bg-white">
                <div className="relative mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
                    <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

                        <Reveal className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#58765D]">
                                <Sparkles size={15} />
                                Your Academic Journey Starts Here
                            </div>

                            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-[#203653] sm:text-5xl lg:text-6xl">
                                Find Your
                                <span className="block text-[#58765D]">
                                    School or College
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
                                Discover your institution and find all the
                                books, stationery and academic essentials
                                you need to make your learning journey easier.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-4">
                                <a
                                    href="#institutions"
                                    className="group inline-flex items-center gap-2 rounded-xl bg-[#203653] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D496B] hover:shadow-md active:scale-95"
                                >
                                    Browse Institutions
                                    <ArrowRight
                                        size={17}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </a>

                                <div className="flex items-center gap-2 px-1 text-sm font-medium text-[#64748B]">
                                    <BookOpen size={17} className="text-[#77917A]" />
                                    Books & Study Essentials
                                </div>
                            </div>
                        </Reveal>

                        {/* STATS CARD */}
                        <Reveal delay={120} className="w-full max-w-sm">
                            <div className="rounded-3xl border border-[#DCE3EB] bg-[#F8FAFC] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#77917A]/50 hover:shadow-md sm:p-8">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
                                    <LibraryBig size={28} />
                                </div>

                                <p className="mt-7 text-sm font-medium text-[#64748B]">
                                    Explore Our Collection
                                </p>

                                <div className="mt-2 flex items-end gap-3">
                                    <span className="font-serif text-5xl font-bold text-[#203653]">
                                        {institutions.length}
                                    </span>

                                    <span className="mb-1 text-sm font-semibold text-[#58765D]">
                                        {institutions.length === 1
                                            ? 'Institution'
                                            : 'Institutions'}
                                    </span>
                                </div>

                                {/* Animated Fill Line */}
                                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
                                    <div className="animate-[fillBar_1s_cubic-bezier(0.22,1,0.36,1)_300ms_both] h-full w-full origin-left rounded-full bg-[#77917A]" />
                                </div>

                                <p className="mt-4 text-xs leading-5 text-[#64748B]">
                                    Your trusted destination for school and
                                    college learning essentials.
                                </p>
                            </div>

                            <style>{`
        @keyframes fillBar {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
        }
    `}</style>
                        </Reveal>

                    </div>
                </div>
            </section>

            {/* INSTITUTION SECTION */}
            <section
                id="institutions"
                className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-20"
            >
                <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#77917A]">
                            <span className="h-px w-7 bg-[#77917A]" />
                            Find Your Institution
                        </div>

                        <h2 className="font-serif text-3xl font-bold text-[#203653] sm:text-4xl">
                            Browse Institutions
                        </h2>

                        <p className="mt-3 max-w-lg text-sm leading-6 text-[#64748B]">
                            Select your school or college to discover
                            available classes, books and products.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-xl border border-[#DCE3EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#526071] shadow-2xs">
                        <School size={17} className="text-[#77917A]" />
                        {categories.length} Available
                    </div>
                </Reveal>

                {/* INSTITUTION CARDS */}
                {categories.length > 0 ? (
                    <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.map((category, index) => {
                            const Icon = category.icon

                            return (
                                <Reveal
                                    key={category.id}
                                    delay={Math.min(index * 75, 260)}
                                    className="h-full"
                                >
                                    <Link
                                        to={category.path}
                                        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE3EB] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#77917A]/70 hover:shadow-xl hover:shadow-[#203653]/10"
                                    >
                                        {/* IMAGE */}
                                        <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF1F7]">
                                            <img
                                                src={category.image}
                                                alt={category.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-[#142B46]/65 via-[#142B46]/10 to-transparent" />

                                            {/* TYPE BADGE */}
                                            <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#203653] shadow-sm">
                                                <Icon size={13} className="text-[#58765D]" />
                                                {category.type}
                                            </div>

                                            {/* INDEX */}
                                            <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-[#203653]/75 text-xs font-bold text-white transition-transform duration-300 group-hover:scale-105">
                                                {String(index + 1).padStart(2, '0')}
                                            </div>

                                            {/* IMAGE BOTTOM LABEL */}
                                            <div className="absolute bottom-4 left-5 right-5">
                                                <p className="text-[11px] font-semibold tracking-wider text-white/80">
                                                    BAHRIA STATIONERS
                                                </p>

                                                <h3 className="mt-0.5 font-serif text-2xl font-bold text-white sm:text-[26px]">
                                                    {category.name}
                                                </h3>
                                            </div>
                                        </div>

                                        {/* CARD DETAILS */}
                                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                                            <div className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#77917A]" />
                                                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#77917A]">
                                                    Books & Study Essentials
                                                </p>
                                            </div>

                                            <p className="mt-3 flex-1 text-sm leading-6 text-[#64748B]">
                                                {category.description}
                                            </p>

                                            {/* EXPLORE BUTTON */}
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
                            )
                        })}
                    </div>
                ) : (
                    /* EMPTY STATE */
                    <Reveal className="mt-10 rounded-3xl border border-dashed border-[#C8D2DE] bg-white px-6 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0EB] text-[#58765D]">
                            <BookOpen size={30} />
                        </div>

                        <h3 className="mt-6 font-serif text-2xl font-bold text-[#203653]">
                            No Institutions Available
                        </h3>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64748B]">
                            Schools and colleges will appear here once
                            they are added to our collection.
                        </p>
                    </Reveal>
                )}
            </section>

            {/* BOTTOM CTA */}
            <section className="px-5 pb-14 sm:pb-20 lg:px-8">
                <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#203653] px-6 py-10 shadow-lg sm:px-10 sm:py-12">
                    <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/5" />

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
                                From essential textbooks to everyday
                                stationery, find everything for your
                                academic journey in one place.
                            </p>
                        </div>

                        <Link
                            to="/"
                            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#203653] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EAF0EB] active:scale-95"
                        >
                            Back to Home
                            <ArrowRight
                                size={18}
                                className="transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </Reveal>
            </section>

        </main>
    )
}

export default Institutions