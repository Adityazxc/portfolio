
import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../contexts/LanguageContext'
const About = () => {
  const { language } = useLanguage();
  const content = {
    en: {
      eyebrow: '01 / ABOUT ME',
      title: 'More than just',
      titleAccent: 'writing code.',
      introLabel: 'A LITTLE INTRODUCTION',
      greeting: "Hi, I'm Aditya Firmansyah.",
      role: 'A Full Stack Web Developer',
      location: 'based in Bandung.',
      paragraphs: [
        "I enjoy building complete web applications, from crafting intuitive user interfaces to developing the backend systems that power them.",
        "What interests me most is seeing how every layer of an application connects. I like working across the stack, understanding the bigger picture, and turning ideas into functional, well-integrated digital products.",
        "For me, development is about more than just making things work. It's about building solutions that are practical, reliable, and thoughtfully designed.",
      ],
      focusLabel: 'AREAS OF INTEREST',
      profile: 'PERSONAL PROFILE',
      developer: 'DEVELOPER',
      job: 'Full Stack Web Developer',
      locationLabel: 'LOCATION',
      locationValue: 'Bandung',
      specialization: 'SPECIALIZATION',
      specializationValue: 'Full Stack Development',
      approach: 'APPROACH',
      approachValue: 'End-to-End Development',
      profileFooter: 'DESIGN / DEVELOP / IMPROVE',
      approachLabel: 'MY APPROACH',
      approachTitle: 'How I approach development.',
      principles: [
        {
          number: '01',
          title: 'Beyond the Interface',
          description:
            'Understanding how frontend, backend, databases, and APIs work together to create a complete application.',
        },
        {
          number: '02',
          title: 'Built to Work Together',
          description:
            'Creating integrated systems where every component has a purpose and contributes to the bigger picture.',
        },
        {
          number: '03',
          title: 'Always Evolving',
          description:
            'Exploring new technologies, improving development practices, and continuously expanding technical knowledge.',
        },
      ],
      focusAreas: [
        'Frontend Development',
        'Backend Development',
        'Database Design',
        'API Development',
        'System Integration',
        'Problem Solving',
      ],
    },

    id: {
      eyebrow: '04 / TENTANG SAYA',
      title: 'Lebih dari sekadar',
      titleAccent: 'menulis kode.',
      introLabel: 'PERKENALAN SINGKAT',
      greeting: 'Halo, saya Aditya Firmansyah.',
      role: 'Seorang Full Stack Web Developer',
      location: 'yang berbasis di Bandung.',
      paragraphs: [
        'Saya senang membangun aplikasi web secara menyeluruh, mulai dari merancang antarmuka yang intuitif hingga mengembangkan sistem backend yang mendukungnya.',
        'Hal yang paling menarik bagi saya adalah memahami bagaimana setiap bagian aplikasi saling terhubung. Saya senang bekerja di berbagai sisi pengembangan, memahami gambaran sistem secara keseluruhan, dan mengubah ide menjadi produk digital yang fungsional dan terintegrasi.',
        'Bagi saya, pengembangan software bukan sekadar membuat sesuatu berjalan. Lebih dari itu, bagaimana membangun solusi yang praktis, andal, dan dirancang dengan baik.',
      ],
      focusLabel: 'BIDANG YANG SAYA MINATI',
      profile: 'PROFIL PERSONAL',
      developer: 'DEVELOPER',
      job: 'Full Stack Web Developer',
      locationLabel: 'LOKASI',
      locationValue: 'Bandung',
      specialization: 'SPESIALISASI',
      specializationValue: 'Full Stack Development',
      approach: 'PENDEKATAN',
      approachValue: 'Pengembangan Menyeluruh',
      profileFooter: 'RANCANG / KEMBANGKAN / TINGKATKAN',
      approachLabel: 'PENDEKATAN SAYA',
      approachTitle: 'Bagaimana saya mengembangkan aplikasi.',
      principles: [
        {
          number: '01',
          title: 'Lebih dari Sekadar Interface',
          description:
            'Memahami bagaimana frontend, backend, database, dan API saling terhubung untuk membangun aplikasi yang utuh.',
        },
        {
          number: '02',
          title: 'Dibangun untuk Terintegrasi',
          description:
            'Mengembangkan sistem yang saling terhubung, di mana setiap komponen memiliki fungsi dan kontribusi terhadap keseluruhan aplikasi.',
        },
        {
          number: '03',
          title: 'Terus Berkembang',
          description:
            'Mengeksplorasi teknologi baru, meningkatkan praktik pengembangan, dan terus memperluas pengetahuan teknis.',
        },
      ],
      focusAreas: [
        'Frontend Development',
        'Backend Development',
        'Perancangan Database',
        'Pengembangan API',
        'Integrasi Sistem',
        'Pemecahan Masalah',
      ],
    },
  }
  const text = content[language] || content.en

  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 28,
      filter: shouldReduceMotion ? "blur(0px)" : "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };
  return (

    <section
      id="about"
      className="relative isolate overflow-hidden border-t border-slate-200 bg-[#F8FAFC] px-6 py-24 text-slate-900 md:px-12 md:py-32 lg:px-16"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">

        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC] to-[#EEF2FF]" />

        <motion.div
          animate={shouldReduceMotion ? {} : {
            x: [0, 35, 0],
            y: [0, -25, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-200/20 blur-[120px]"
        />

        <motion.div
          animate={shouldReduceMotion ? {} : {
            x: [0, -30, 0],
            y: [0, 25, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-sky-200/20 blur-[120px]"
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(#334155 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="mx-auto max-w-[1440px]">

        {/* HEADER */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >

          <motion.div
            variants={reveal}
            className="flex items-center gap-2"
          >
            <motion.span
              animate={shouldReduceMotion ? {} : {
                opacity: [1, 0.5, 1],
                scale: [1, 1.35, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="h-2 w-2 rounded-full bg-indigo-600"
            />

            <p className="font-mono text-xs tracking-[0.2em] text-slate-500">
              {text.eyebrow}
            </p>
          </motion.div>

          <motion.h2
            variants={reveal}
            className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-6xl"
          >
            {text.title}
            <br />
            {text.titleAccent}
            <span className="text-indigo-600">.</span>
          </motion.h2>

        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

          {/* LEFT: INTRODUCTION */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between"
          >

            <div>

              <motion.p
                variants={reveal}
                className="font-mono text-[10px] tracking-[0.2em] text-indigo-600"
              >
                {text.introLabel}
              </motion.p>

              <motion.h3
                variants={reveal}
                className="mt-5 max-w-2xl font-display text-2xl font-semibold leading-snug tracking-tight text-slate-900 md:text-3xl"
              >
                {text.greeting}
                <br />

                <span className="text-indigo-600">
                  {text.role}
                </span>{' '}

                {text.location}
              </motion.h3>

              <motion.div
                variants={stagger}
                className="mt-7 max-w-2xl space-y-5 text-sm leading-8 text-slate-600 md:text-base"
              >

                {text.paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    variants={reveal}
                  >
                    {paragraph}
                  </motion.p>
                ))}

              </motion.div>
            </div>

            {/* FOCUS AREAS */}
            <motion.div
              variants={reveal}
              className="mt-12"
            >

              <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-slate-400">
                {text.focusLabel}
              </p>

              <div className="flex flex-wrap gap-2">

                {text.focusAreas.map((item, index) => (
                  <motion.span
                    key={item}
                    initial={shouldReduceMotion ? false : {
                      opacity: 0,
                      y: 12,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.07,
                      duration: 0.5,
                    }}
                    whileHover={shouldReduceMotion ? {} : {
                      y: -4,
                      scale: 1.04,
                    }}
                    className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-mono text-[10px] text-slate-600 transition-all hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {item}
                  </motion.span>
                ))}

              </div>

            </motion.div>
          </motion.div>

          {/* RIGHT: PROFILE CARD */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {
                opacity: 0,
                y: shouldReduceMotion ? 0 : 35,
                scale: shouldReduceMotion ? 1 : 0.96,
                rotateY: shouldReduceMotion ? 0 : 6,
              },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                rotateY: 0,
                transition: {
                  duration: 1,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className="relative"
          >

            <motion.div
              animate={shouldReduceMotion ? {} : {
                y: [0, -7, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={shouldReduceMotion ? {} : {
                y: -5,
                transition: { duration: 0.3 },
              }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur-sm md:p-8"
            >

              {/* CARD HEADER */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-5">

                <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
                  {text.profile}
                </span>

                <span className="rounded-full bg-indigo-50 px-3 py-1 font-mono text-[9px] text-indigo-600">
                  {text.developer}
                </span>

              </div>


             
{/* AVATAR */}
<div className="mt-7 flex justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-100 via-slate-100 to-sky-100">

<motion.img
  src="https://res.cloudinary.com/hnkrwjaj/image/upload/v1798629733/foto_Adit.jpg"
  alt="Foto Adit"
  initial={shouldReduceMotion ? false : {
    scale: 0.9,
    opacity: 0,
  }}
  whileInView={{
    scale: 1,
    opacity: 1,
  }}
  viewport={{ once: true }}
  transition={{
    type: "spring",
    stiffness: 120,
    damping: 14,
    delay: 0.3,
  }}
  className="block h-[280px] w-auto max-w-full object-contain object-center"
/>

</div>



              {/* PROFILE INFO */}
              <div className="mt-7">

                <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
                  Aditya Firmansyah
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {text.job}
                </p>

              </div>

              {/* DETAILS */}
              <div className="mt-7 space-y-5 border-t border-slate-200 pt-6">

                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-wider text-slate-400">
                    {text.locationLabel}
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {text.locationValue}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-wider text-slate-400">
                    {text.specialization}
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {text.specializationValue}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-wider text-slate-400">
                    {text.approach}
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {text.approachValue}
                  </span>
                </div>

              </div>

            </motion.div>

            {/* FOOTER */}
            <div className="mt-5 flex items-center justify-between px-1">

              <span className="font-mono text-[9px] tracking-[0.2em] text-slate-400">
                {text.profileFooter}
              </span>

              <span className="font-mono text-[9px] text-indigo-500">
                AF — 2026
              </span>

            </div>

          </motion.div>
        </div>

        {/* PRINCIPLES */}
        <div className="mt-24 border-t border-slate-200 pt-10">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-10"
          >

            <motion.p
              variants={reveal}
              className="font-mono text-[10px] tracking-[0.2em] text-indigo-600"
            >
              {text.approachLabel}
            </motion.p>

            <motion.h3
              variants={reveal}
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl"
            >
              {text.approachTitle}
            </motion.h3>

          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
          >

            {text.principles.map((item) => (
              <motion.div
                key={item.number}
                variants={reveal}
                whileHover={shouldReduceMotion ? {} : {
                  y: -6,
                  transition: { duration: 0.25 },
                }}
                className="group border-t border-slate-200 pt-6 transition-colors hover:border-indigo-500"
              >

                <span className="font-mono text-xs tracking-widest text-indigo-600">
                  {item.number}
                </span>

                <h4 className="mt-5 font-display text-xl font-semibold text-slate-900 transition-colors group-hover:text-indigo-600">
                  {item.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </motion.div>
        </div>

      </div>
    </section>
  )


}

export default About
