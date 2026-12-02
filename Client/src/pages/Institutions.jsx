import { Link } from 'react-router-dom'
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
} from 'lucide-react'

import institutions from "../data/institutions"
import schoolImage from '../assets/school-image.webp'
import collegeImage from '../assets/college-image.webp'

const fallbackImages = {
    school: schoolImage,
    college: collegeImage,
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
            type: type.toUpperCase(),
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

            {/* PAGE INTRODUCTION */}
            <section className="border-b border-[#DCE3EB] bg-white">
                <div className="mx-auto max-w-7xl px-5 py-10 sm:py-12 lg:px-8">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-3.5 py-2 text-xs font-semibold text-[#58765D]">
                                <GraduationCap size={16} />
                                Find your school or college
                            </div>

                            <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#203653] sm:text-4xl lg:text-5xl">
                                Choose Your School or College
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-[#526071] sm:text-base">
                                Explore your school or college to find the
                                books, copies and academic essentials you need.
                            </p>
                        </div>

                        <div className="flex w-fit items-center gap-3 rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF0EB] text-[#58765D]">
                                <BookOpen size={20} />
                            </span>

                            <div>
                                <p className="text-xl font-bold text-[#203653]">
                                    {institutions.length}
                                </p>
                                <p className="text-xs font-medium text-[#64748B]">
                                    {institutions.length === 1
                                        ? 'School / College'
                                        : 'Schools / Colleges'}
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* INSTITUTIONS */}
            <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8 lg:py-16">

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                        <h2 className="font-serif text-2xl font-bold text-[#203653] sm:text-3xl">
                            Browse Schools & Colleges
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-[#526071]">
                            Select your school or college to explore its
                            available classes and products.
                        </p>
                    </div>

                    <span className="text-sm font-medium text-[#64748B]">
                        {categories.length} available
                    </span>
                </div>

                {/* INSTITUTION CARDS */}
                {categories.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {categories.map((category) => {
                            const Icon = category.icon

                            return (
                                <Link
                                    to={category.path}
                                    key={category.id}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#B8C7BA] hover:shadow-xl hover:shadow-slate-200/60"
                                >

                                    {/* IMAGE */}
                                    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#EAF1F7]">

                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#203653] shadow-sm">
                                            <Icon size={14} />
                                            {category.type}
                                        </span>
                                    </div>

                                    {/* DETAILS */}
                                    <div className="flex flex-1 flex-col p-5 sm:p-6">

                                        <div className="flex-1">
                                            <p className="text-xs font-medium uppercase tracking-wide text-[#77917A]">
                                                Books & Study Essentials
                                            </p>

                                            <h3 className="mt-2 font-serif text-2xl font-bold text-[#203653]">
                                                {category.name}
                                            </h3>

                                            <p className="mt-2 text-sm leading-6 text-[#526071]">
                                                {category.description}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-[#203653] transition group-hover:text-[#58765D]">
                                            Explore school

                                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF0EB] text-[#58765D] transition group-hover:bg-[#203653] group-hover:text-white">
                                                <ArrowRight size={18} />
                                            </span>
                                        </div>

                                    </div>
                                </Link>
                            )
                        })}

                    </div>
                ) : (
                    <div className="mt-8 rounded-2xl border border-dashed border-[#C8D2DE] bg-white px-6 py-12 text-center">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF1F7] text-[#203653]">
                            <BookOpen size={30} />
                        </span>

                        <h3 className="mt-4 font-serif text-2xl font-bold text-[#203653]">
                            No schools or colleges available yet
                        </h3>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#526071]">
                            Schools and colleges will appear here once
                            they are added.
                        </p>
                    </div>
                )}
            </section>

            {/* BOTTOM BANNER */}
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
                            Find the right books and essentials for your
                            academic journey.
                        </p>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-[#203653] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2D496B]"
                    >
                        Back to home
                        <ArrowRight size={17} />
                    </Link>

                </div>
            </section>

        </main>
    )
}

export default Institutions;