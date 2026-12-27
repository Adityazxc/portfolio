
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, setLanguage } = useLanguage()

  const content = {
    en: {
      links: [
        { label: 'About', href: '#about' },
        { label: 'Works', href: '#works' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: "Let's talk",
    },
    id: {
      links: [
        { label: 'Tentang', href: '#about' },
        { label: 'Proyek', href: '#works' },
        { label: 'Pengalaman', href: '#experience' },
        { label: 'Kontak', href: '#contact' },
      ],
      cta: 'Hubungi saya',
    },
  }

  const { links, cta } = content[language]

  const LanguageSwitcher = () => (
    <div className="flex items-center gap-1 rounded-full border border-black/10 p-1">
      {['en', 'id'].map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase transition-all ${
            language === lang
              ? 'bg-ink text-white'
              : 'text-ink/50 hover:text-accent'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8FAFC] backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12 lg:px-16">

        <a href="#" className="font-display text-2xl font-bold tracking-tighter">
          AF<span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/60 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}

          <a
            href="https://wa.me/6288218018668"
            className="flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-white transition-all hover:bg-accent"
          >
            {cta}
            <ArrowUpRight size={15} />
          </a>

          <LanguageSwitcher />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher />

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-black/10 bg-paper px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium"
              >
                {link.label}
              </a>
            ))}

            <a
              href="https://wa.me/6288218018668"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 font-medium text-accent"
            >
              {cta}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
