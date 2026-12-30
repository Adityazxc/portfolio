import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ArrowUpRight,
    ArrowLeft,
    ArrowRight,
    MoveHorizontal,
    Sparkles,
} from 'lucide-react'

import { projects } from '../../data/projects'
import { useLanguage } from '../../contexts/LanguageContext'
import PreviewMedia from './previewMedia'

// ==========================================
// PROJECT CARD
// ==========================================

const ProjectCard = ({
    project,
    index,
    activeIndex,
    setActiveIndex,
    language,
}) => {
    const offset = index - activeIndex
    const isActive = offset === 0
    const [isHovered, setIsHovered] = useState(false)

    return (
        <motion.article
            initial={false}
            animate={{
                x: `${offset * 108}%`,
                scale: isActive ? 1 : 0.82,
                opacity: Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.65,
            }}
            transition={{
                type: 'spring',
                stiffness: 100,
                damping: 24,
            }}
            onClick={() => {
                if (!isActive) setActiveIndex(index)
            }}
            className={`absolute left-1/2 top-0 w-[86vw] max-w-[790px] -translate-x-1/2 ${isActive ? 'z-20' : 'z-10 cursor-pointer'
                }`}
        >
            <a
                href={`/projects/${project.slug}`}
                onClick={(e) => {
                    if (!isActive) e.preventDefault()
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="group block"
            >
                <div className="overflow-hidden rounded-[18px] border border-slate-200/80 bg-white p-2.5 shadow-[0_24px_80px_rgba(15,23,42,0.10)] md:rounded-[22px] md:p-3.5">

                    {/* Preview */}
                    <div className="relative aspect-[5/3] overflow-hidden rounded-xl bg-[#E7E5DE]">

                        <PreviewMedia
                            image={project.image}
                            videoUrl={project.videoUrl}
                            alt={project.title}
                            isHovered={isHovered && isActive}
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

                        {/* Category */}
                        <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-2 md:left-5 md:top-5">

                            <span className="rounded-full bg-white/95 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-[#243B50] shadow-sm">
                                {project.category[language]}
                            </span>

                            {project.featured && (
                                <span className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white">
                                    <Sparkles size={10} />
                                    Featured
                                </span>
                            )}
                        </div>

                        {/* Open */}
                        <div className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-slate-950/40 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-indigo-600 md:right-5 md:top-5 md:h-11 md:w-11">
                            <ArrowUpRight size={19} />
                        </div>

                        {/* Project ID */}
                        <div className="absolute bottom-3 left-3 z-10 md:bottom-5 md:left-5">
                            <span className="font-mono text-[9px] tracking-[0.2em] text-white">
                                PROJECT / {project.id}
                            </span>
                        </div>

                        {/* Year */}
                        <div className="absolute bottom-3 right-3 z-10 md:bottom-5 md:right-5">
                            <span className="font-mono text-[10px] tracking-wider text-white">
                                {project.year}
                            </span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 md:px-2.5 md:pt-4">

                        <div className="flex min-w-0 items-center gap-2.5">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-600" />

                            <h3 className="truncate font-display text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
                                {project.title}
                            </h3>
                        </div>

                        <span className="shrink-0 font-mono text-[9px] text-black/40">
                            {project.id} / {String(projects.length).padStart(2, '0')}
                        </span>
                    </div>

                </div>
            </a>
        </motion.article>
    )
}

// ==========================================
// PROJECT SECTION
// ==========================================

const Projects = () => {
    const { language } = useLanguage()

    const [activeIndex, setActiveIndex] = useState(0)
    const [isDragging, setIsDragging] = useState(false)

    const total = projects.length

    const content = {
        en: {
            eyebrow: '02 / SELECTED WORKS',
            title: 'A little showcase',
            description:
                'A collection of digital experiences, systems, and creative solutions built with purpose.',
            drag: 'DRAG TO EXPLORE',
            overview: 'PROJECT OVERVIEW',
            details: 'PROJECT DETAILS',
            stack: 'BUILT WITH',
            year: 'YEAR',
            status: 'STATUS',
            category: 'CATEGORY',
            explore: 'EXPLORE PROJECT',
            closing: 'Have something in mind?',
            cta: "Let's create together",
        },

        id: {
            eyebrow: '02 / PROYEK PILIHAN',
            title: 'A little showcase',
            description:
                'Kumpulan pengalaman digital, sistem, dan solusi kreatif yang dibangun dengan tujuan.',
            drag: 'GESER UNTUK MENJELAJAHI',
            overview: 'RINGKASAN PROJECT',
            details: 'DETAIL PROJECT',
            stack: 'DIBANGUN DENGAN',
            year: 'TAHUN',
            status: 'STATUS',
            category: 'KATEGORI',
            explore: 'JELAJAHI PROJECT',
            closing: 'Punya sesuatu untuk dibuat?',
            cta: 'Mari berkolaborasi',
        },
    }

    const text = content[language] || content.en

    const statusLabels = {
        'Professional Experience': {
            en: 'Professional Experience',
            id: 'Pengalaman Profesional',
        },
        'Personal Project': {
            en: 'Personal Project',
            id: 'Proyek Personal',
        },
        'In Development / Concept': {
            en: 'In Development / Concept',
            id: 'Dalam Pengembangan / Konsep',
        },
    }

    const nextProject = () => {
        setActiveIndex((prev) => (prev + 1) % total)
    }

    const prevProject = () => {
        setActiveIndex((prev) => (prev - 1 + total) % total)
    }

    const handleDragEnd = (_, info) => {
        setIsDragging(false)

        if (info.offset.x < -60) {
            nextProject()
        } else if (info.offset.x > 60) {
            prevProject()
        }
    }

    if (!total) return null

    const activeProject = projects[activeIndex]
    return (
        <section
            id="works"
            className="relative isolate overflow-hidden border-t border-slate-200 bg-[#F8FAFC]"
        >
            {/* BACKGROUND */}
            <div className="pointer-events-none absolute inset-0 -z-10">

                {/* Main background */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC] to-[#EEF2FF]" />

                {/* Indigo glow */}
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-200/30 blur-[120px]" />

                <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-sky-200/30 blur-[140px]" />

                {/* Center glow */}
                <div className="absolute left-1/2 top-[40%] h-96 w-[80%] -translate-x-1/2 rounded-full bg-white/70 blur-[120px]" />

                {/* Dot grid */}
                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            'radial-gradient(#334155 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                    }}
                />

            </div>

            <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-12 md:py-32 lg:px-16">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-16 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end"
                >
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-indigo-600" />
                            <p className="font-mono text-xs tracking-[0.2em] text-slate-500">
                                {text.eyebrow}
                            </p>
                        </div>

                        <h2 className="mt-5 font-display text-5xl font-semibold tracking-tight text-slate-950 md:text-7xl">
                            {text.title}
                            <span className="text-indigo-600">.</span>
                        </h2>
                    </div>

                    <p className="max-w-xs text-sm leading-relaxed text-slate-500">
                        {text.description}
                    </p>
                </motion.div>

                {/* CAROUSEL */}
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                >
                    {/* DRAG AREA */}
                    <motion.div
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.12}
                        dragMomentum={false}
                        onDragStart={() => setIsDragging(true)}
                        onDragEnd={handleDragEnd}
                        className={`relative h-[260px] touch-pan-y select-none sm:h-[360px] md:h-[490px] lg:h-[530px] ${isDragging ? "cursor-grabbing" : "cursor-grab"
                            }`}
                    >
                        {projects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                activeIndex={activeIndex}
                                setActiveIndex={setActiveIndex}
                                language={language}
                            />
                        ))}
                    </motion.div>

                    {/* DRAG HINT */}
                    <div className="mt-2 flex items-center justify-center gap-2 text-[#24536F]/60">
                        <MoveHorizontal size={14} />
                        <span className="font-mono text-[9px] tracking-[0.2em]">
                            {text.drag}
                        </span>
                    </div>

                    {/* PAGINATION */}
                    <div className="mt-6 flex items-center justify-center gap-2">
                        {projects.map((project, index) => (
                            <button
                                key={project.id}
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Go to project ${index + 1}`}
                                className={`h-1.5 rounded-full transition-all duration-500 ${activeIndex === index
                                        ? "w-7 bg-indigo-600"
                                        : "w-5 bg-slate-300 hover:bg-indigo-300"
                                    }`}
                            />
                        ))}
                    </div>

                    {/* NAVIGATION */}
                    <div className="mt-5 flex justify-center gap-3">
                        <button
                            onClick={prevProject}
                            aria-label="Previous project"
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/70 bg-white text-[#173B53] shadow-sm transition-all hover:-translate-y-1 hover:bg-[#EF633E] hover:text-white"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <button
                            onClick={nextProject}
                            aria-label="Next project"
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-600 hover:bg-indigo-600 hover:text-white"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </motion.div>

                {/* ================================== */}
                {/* PROJECT INFORMATION */}
                {/* DESCRIPTION LEFT / DETAILS RIGHT */}
                {/* ================================== */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeProject.id}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.35 }}
                            className="mx-auto mt-14 max-w-6xl"
                        >
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.35fr_0.85fr] md:gap-12 lg:gap-20">
                                {/* LEFT: DESCRIPTION */}
                                <div className="flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="h-2 w-2 rounded-full bg-[#EF633E]" />
                                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#24536F]/70">
                                                {text.overview} / {activeProject.id}
                                            </p>
                                        </div>

                                        <h3 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-[#102F43] md:text-4xl lg:text-5xl">
                                            {activeProject.title}
                                            <span className="text-white">.</span>
                                        </h3>

                                        <p className="mt-5 max-w-xl text-sm leading-7 text-[#24536F]/85 md:text-base">
                                            {activeProject.description[language]}
                                        </p>
                                    </div>

                                    {/* EXPLORE BUTTON */}
                                    {activeProject.link && (
                                        <div className="mt-7 flex flex-wrap items-center gap-3">
                                            <a
                                                href={`${activeProject.link}`}
                                                className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3 font-mono text-[10px] tracking-widest text-white transition-all hover:bg-indigo-600"
                                            >
                                                {text.explore}
                                                <ArrowUpRight
                                                    size={15}
                                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                                />
                                            </a>
                                        </div>
                                    )}
                                </div>

                                {/* RIGHT: METADATA */}
                                <div className="border-t border-[#24536F]/20 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0 lg:pl-12">
                                    <p className="mb-6 font-mono text-[10px] tracking-[0.2em] text-[#24536F]/60">
                                        {text.details}
                                    </p>

                                    <div className="grid grid-cols-2 gap-x-5 gap-y-7">
                                        {/* YEAR */}
                                        <div>
                                            <p className="font-mono text-[9px] tracking-widest text-[#24536F]/55">
                                                {text.year}
                                            </p>
                                            <p className="mt-2 text-sm font-semibold text-[#173B53]">
                                                {activeProject.year}
                                            </p>
                                        </div>

                                        {/* CATEGORY */}
                                        <div>
                                            <p className="font-mono text-[9px] tracking-widest text-[#24536F]/55">
                                                {text.category}
                                            </p>
                                            <p className="mt-2 text-sm font-semibold text-[#173B53]">
                                                {activeProject.category[language]}
                                            </p>
                                        </div>

                                        {/* STATUS */}
                                        <div className="col-span-2">
                                            <p className="font-mono text-[9px] tracking-widest text-[#24536F]/55">
                                                {text.status}
                                            </p>
                                            <p className="mt-2 text-sm font-semibold text-[#173B53]">
                                                {statusLabels[activeProject.status]?.[language] ||
                                                    activeProject.status}
                                            </p>
                                        </div>

                                        {/* TECH STACK */}
                                        <div className="col-span-2">
                                            <p className="font-mono text-[9px] tracking-widest text-[#24536F]/55">
                                                {text.stack}
                                            </p>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {activeProject.stack.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-[10px] text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {/* BOTTOM CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#24536F]/20 pt-8 md:flex-row md:items-center"
                >
                    <h3 className="font-display text-xl font-medium text-[#102F43] md:text-2xl">
                        {text.closing}
                    </h3>

                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-3 rounded-full bg-[#173B53] px-6 py-3 text-sm text-white transition-all duration-300 hover:bg-[#EF633E]"
                    >
                        {text.cta}
                        <ArrowUpRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>
                </motion.div>

            </div>

        </section>
    )
}

export default Projects