const experiences = [
    {
      period: "Jun 2026 — PRESENT",
      role: "Frontend Web Developer",
      company: "PT Teknologi Digital Nusantara",
      type: "Full-time · Remote",
      description:
        "Membangun dan mengoptimalkan aplikasi web skala produksi dengan fokus pada kecepatan akses, arsitektur komponen yang rapi, dan pengalaman pengguna yang responsif.",
      highlights: [
        "Meningkatkan skor Core Web Vitals dan performa muat halaman hingga 35%.",
        "Merancang design system internal berbasis React dan Tailwind CSS.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    },
    {
      period: "Jan 2024 — Jun 2026",
      role: "Full-Stack Web Developer",
      company: "PT Tiki Jalur Nugraha Ekakurir",
      type: "Fulltime · Bandung, ID",
      description:
        "Mengembangkan dashboard internal yang berkaitan dengan operasional logistik dengan fokus kecepatan pemrosesan data dan keamanan data",
      highlights: [
        "Optimasi query untuk proses data harian ± 100.000 resi",
        "Penggunaan google authenticator dan perlindungan CSRF/XSS",
        "Mengelola deployment ke Ubuntu Server serta melakukan tuning konfigurasi (alokasi RAM, limit eksekusi PHP, dan web server) untuk menjaga waktu load tetap optimal",
      ],
      stack: ["PHP", "CodeIgniter3", "MySql", "Bootstrap","Javascript","Figma"],
    },
    
  ];
  
  
export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden border-t border-slate-200 bg-[#F8FAFC] px-6 py-24 text-slate-900 md:px-12 md:py-32 lg:px-16"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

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
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />

              <p className="font-mono text-xs tracking-[0.2em] text-slate-500">
                03 / EXPERIENCE
              </p>
            </div>

            <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
              Where I've contributed
              <span className="text-indigo-600">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-500">
            Professional experience, freelance work, and selected engineering
            contributions.
          </p>
        </div>

        {/* EXPERIENCE LIST */}
        <div className="mt-16 border-y border-slate-200">

          {experiences.map((item, index) => (
            <div
              key={index}
              className="group relative grid grid-cols-1 gap-6 border-b border-slate-200 py-10 transition-all duration-300 last:border-b-0 hover:bg-white/70 md:grid-cols-12 md:px-5 md:py-12"
            >

              {/* HOVER INDICATOR */}
              <div className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-indigo-600 transition-transform duration-300 group-hover:scale-y-100" />

              {/* LEFT: PERIOD */}
              <div className="md:col-span-4">

                <div className="flex items-center gap-3">

                  <span className="font-mono text-xs tracking-[0.15em] text-indigo-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="h-px w-8 bg-slate-300" />

                  <p className="font-mono text-xs tracking-wider text-slate-500">
                    {item.period}
                  </p>

                </div>

                <p className="mt-3 pl-0 font-mono text-xs text-slate-400">
                  {item.type}
                </p>

              </div>

              {/* RIGHT: DETAILS */}
              <div className="md:col-span-8">

                {/* ROLE & COMPANY */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">

                  <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700 md:text-3xl">
                    {item.role}
                  </h3>

                  <span className="font-mono text-sm font-medium text-indigo-600">
                    @ {item.company}
                  </span>

                </div>

                {/* DESCRIPTION */}
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                {/* HIGHLIGHTS */}
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">

                  {item.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3"
                    >

                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />

                      <span>{point}</span>

                    </li>
                  ))}

                </ul>

                {/* TECH STACK */}
                <div className="mt-7">

                  <p className="mb-3 font-mono text-[9px] tracking-[0.2em] text-slate-400">
                    TECHNOLOGIES
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-[10px] text-slate-600 transition-all duration-300 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* RESUME LINK */}
        <div className="mt-10 flex justify-end">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 font-mono text-xs tracking-wider text-slate-500 transition-colors hover:text-indigo-600"
          >
            VIEW FULL RESUME (PDF)

            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}
