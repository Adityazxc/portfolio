
import { motion } from 'framer-motion'
import { useLanguage } from '../../contexts/LanguageContext'
const About = () => {
  const { language } = useLanguage();
  const content = {
    en: {
      eyebrow: '04 / ABOUT ME',
      title: 'More than just',
      titleAccent: 'writing code.',
      introLabel: 'A LITTLE INTRODUCTION',
      greeting: "Hi, I'm Aditya Firmansyah.",
      role: 'A Full Stack Web Developer',
      location: 'based in Indonesia.',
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
      locationValue: 'Indonesia',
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
      location: 'yang berbasis di Indonesia.',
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
      locationValue: 'Indonesia',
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

  return (
    
      <section
        id="about"
        className="relative isolate overflow-hidden border-t border-slate-200 bg-[#F8FAFC] px-6 py-24 text-slate-900 md:px-12 md:py-32 lg:px-16"
      >
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 -z-10">
  
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC] to-[#EEF2FF]" />
  
          <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-200/20 blur-[120px]" />
  
          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-sky-200/20 blur-[120px]" />
  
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
          <div className="mb-16">
  
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
  
              <p className="font-mono text-xs tracking-[0.2em] text-slate-500">
                {text.eyebrow}
              </p>
            </div>
  
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-6xl">
              {text.title}
              <br />
              {text.titleAccent}
              <span className="text-indigo-600">.</span>
            </h2>
  
          </div>
  
          {/* MAIN CONTENT */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
  
            {/* LEFT: INTRODUCTION */}
            <div className="flex flex-col justify-between">
  
              <div>
  
                <p className="font-mono text-[10px] tracking-[0.2em] text-indigo-600">
                  {text.introLabel}
                </p>
  
                <h3 className="mt-5 max-w-2xl font-display text-2xl font-semibold leading-snug tracking-tight text-slate-900 md:text-3xl">
                  {text.greeting}
                  <br />
  
                  <span className="text-indigo-600">
                    {text.role}
                  </span>{' '}
  
                  {text.location}
                </h3>
  
                <div className="mt-7 max-w-2xl space-y-5 text-sm leading-8 text-slate-600 md:text-base">
  
                  {text.paragraphs.map((paragraph, index) => (
                    <p key={index}>
                      {paragraph}
                    </p>
                  ))}
  
                </div>
              </div>
  
              {/* FOCUS AREAS */}
              <div className="mt-12">
  
                <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-slate-400">
                  {text.focusLabel}
                </p>
  
                <div className="flex flex-wrap gap-2">
  
                  {text.focusAreas.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-mono text-[10px] text-slate-600 transition-all hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      {item}
                    </span>
                  ))}
  
                </div>
  
              </div>
            </div>
  
            {/* RIGHT: PROFILE CARD */}
            <div className="relative">
  
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] backdrop-blur-sm md:p-8">
  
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
                <div className="mt-7 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-100 via-slate-100 to-sky-100">
  
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/80 bg-white/70 shadow-lg">
                    <span className="font-display text-3xl font-semibold tracking-tight text-indigo-600">
                      AF.
                    </span>
                  </div>
  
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
  
              </div>
  
              {/* FOOTER */}
              <div className="mt-5 flex items-center justify-between px-1">
  
                <span className="font-mono text-[9px] tracking-[0.2em] text-slate-400">
                  {text.profileFooter}
                </span>
  
                <span className="font-mono text-[9px] text-indigo-500">
                  AF — 2026
                </span>
  
              </div>
  
            </div>
          </div>
  
          {/* PRINCIPLES */}
          <div className="mt-24 border-t border-slate-200 pt-10">
  
            <div className="mb-10">
  
              <p className="font-mono text-[10px] tracking-[0.2em] text-indigo-600">
                {text.approachLabel}
              </p>
  
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                {text.approachTitle}
              </h3>
  
            </div>
  
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
  
              {text.principles.map((item) => (
                <div
                  key={item.number}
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
  
                </div>
              ))}
  
            </div>
          </div>
  
        </div>
      </section>
  )
}

export default About
