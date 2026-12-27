
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'


const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8FAFC]">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">

        <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#F8FAFC] to-[#EEF2FF]" />

        {/* Indigo Glow */}
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-indigo-200/25 blur-[130px]" />

        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-sky-200/20 blur-[120px]" />

        {/* Dot Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(#334155 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

      </div>

      <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-24 md:px-12 md:pb-32 md:pt-36 lg:px-16">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >

          {/* INTRO LABEL */}
          <div className="mb-10 flex items-center gap-3">

            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-600" />
            </span>

            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 md:text-xs">
              Full Stack Web Developer / Indonesia
            </p>

          </div>

          {/* MAIN HEADLINE */}
          <h1 className="max-w-6xl font-display text-[clamp(3.2rem,8.5vw,8rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-slate-950">

            Building digital
            <br />

            solutions for
            <br />

            <span className="text-indigo-600">
              real-world
            </span>{' '}

            problems.

          </h1>

          {/* DESCRIPTION & CTA */}
          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-slate-200 pt-8 md:flex-row md:items-end">

            <div className="max-w-md">

              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-600">
                Hello, I'm Aditya Firmansyah
              </p>

              <p className="text-base leading-relaxed text-slate-600 md:text-lg">
                I build functional web applications
                and turn complex workflows into practical
                digital solutions.
              </p>

            </div>

            <a
              href="#works"
              className="group inline-flex w-fit items-center gap-4 rounded-full bg-slate-900 px-7 py-4 text-sm font-medium text-white shadow-lg shadow-slate-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-600 hover:shadow-indigo-600/20"
            >
              Explore selected works

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>

          {/* BOTTOM METADATA */}
          <div className="mt-24 flex flex-col justify-between gap-5 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">

            <div className="flex flex-col gap-1">

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                Personal Portfolio
              </span>

              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                Independent Developer / 2026
              </span>

            </div>

            <a
              href="#about"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-indigo-600"
            >
              Scroll to explore

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white">

                <ArrowDown
                  size={14}
                  className="transition-transform group-hover:translate-y-0.5"
                />

              </span>
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  )
}


export default Hero
