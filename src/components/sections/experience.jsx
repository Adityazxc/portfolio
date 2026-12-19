const experiences = [
    {
      period: "2024 — PRESENT",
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
        className="border-t border-black/10 px-6 py-24 text-ink md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-[1440px]">
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent">
                03 / EXPERIENCE
              </p>
              <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Where I've contributed.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/60">
              Professional experience, freelance work, and selected engineering
              contributions.
            </p>
          </div>
  
          {/* Experience List */}
          <div className="mt-16 divide-y divide-black/10 border-y border-black/10">
            {experiences.map((item, index) => (
              <div
                key={index}
                className="group grid grid-cols-1 gap-6 py-10 transition-colors hover:bg-black/[0.02] md:grid-cols-12 md:px-4"
              >
                {/* Kolom Kiri: Periode & Tipe */}
                <div className="md:col-span-4">
                  <p className="font-mono text-xs tracking-wider text-ink/60">
                    {item.period}
                  </p>
                  <p className="mt-2 font-mono text-xs text-ink/45">
                    {item.type}
                  </p>
                </div>
  
                {/* Kolom Kanan: Role, Perusahaan, Detail, & Tech Stack */}
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold tracking-tight">
                      {item.role}
                    </h3>
                    <span className="font-mono text-sm font-medium text-accent">
                      @ {item.company}
                    </span>
                  </div>
  
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/70">
                    {item.description}
                  </p>
  
                  {/* Bullet Points Pencapaian */}
                  <ul className="mt-4 space-y-2 text-sm text-ink/65">
                    {item.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
  
                  {/* Tech Stack Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-black/15 px-3 py-1 font-mono text-xs text-ink/70 transition-colors group-hover:border-black/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
  
          {/* Optional Resume Link */}
          <div className="mt-10 flex justify-end">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-ink/70 transition-colors hover:text-accent"
            >
              VIEW FULL RESUME (PDF) ↗
            </a>
          </div>
        </div>
      </section>
    );
  }
  