import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <section
            id="contact"
            className="border-t border-white/10 bg-ink px-6 pt-24 pb-12 text-white md:px-12 lg:px-16"
        >
            <div className="mx-auto max-w-[1440px]">
                {/* Top CTA */}
                <p className="font-mono text-xs tracking-widest text-blue-300">
                    04 / GET IN TOUCH
                </p>

                <h2 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
                    Let's build something meaningful together.
                </h2>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                        href="mailto:adityaads623@gmail.com"
                        className="inline-flex items-center gap-3 bg-accent px-7 py-4 text-sm font-medium transition-colors hover:bg-white hover:text-ink"
                    >
                        Get in touch ↗
                    </a>
                    <span className="inline-flex items-center gap-2 border border-white/15 px-4 py-4 font-mono text-xs text-white/70">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        AVAILABLE FOR FREELANCE & FULL-TIME
                    </span>
                </div>

                {/* Links & Info Grid */}
                <div className="mt-24 grid grid-cols-1 gap-12 border-t border-white/20 pt-12 md:grid-cols-12">
                    {/* Brand / Bio */}
                    <div className="md:col-span-5">
                        <p className="font-display text-xl font-semibold">Aditya Firmansyah</p>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                            Web developer focused on crafting clean, performant, and accessible web
                            experiences.
                        </p>
                        <p className="mt-6 font-mono text-xs text-white/40">
                            BASED IN BANDUNG, ID — UTC+7
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="md:col-span-3">
                        <p className="font-mono text-xs tracking-widest text-white/40">
                            NAVIGATION
                        </p>
                        <ul className="mt-4 space-y-3 text-sm text-white/75">
                            <li>
                                <a href="#about" className="transition-colors hover:text-white">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="#work" className="transition-colors hover:text-white">
                                    Selected Work
                                </a>
                            </li>
                            <li>
                                <a href="#stack" className="transition-colors hover:text-white">
                                    Tech Stack
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="md:col-span-4">
                        <p className="font-mono text-xs tracking-widest text-white/40">
                            CONNECT
                        </p>

                        <div className="flex gap-4 mt-5">
                            <a
                                href="https://github.com/Adityazxc/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 transition-colors hover:text-white"
                            >
                                <FaGithub className="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />

                            </a>
                            <a
                                href="https://www.linkedin.com/in/aditya-firmansyah-4b2763454/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 transition-colors hover:text-white"
                            >
                                <FaLinkedin className="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />

                            </a>
                            <a href="https://wa.me/6288218018668"
                                target="_blank"
                            >
                                <FaWhatsapp className="h-6 w-6 text-white transition-colors hover:text-[#6F4E37] md:h-8 md:w-8 lg:h-10 lg:w-10" />
                            </a>
                            <a
                                href="https://www.instagram.com/aditya.firmansyah59/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 transition-colors hover:text-white"
                            >
                                <FaInstagram className="h-6 w-6 md:h-8 md:w-8 lg:h-10 lg:w-10" />

                            </a>

                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center">
                    <p className="text-xs text-white/50">© 2026 Aditya Firmansyah</p>
                    <div className="flex items-center gap-6">
                        <p className="font-mono text-xs text-white/50">
                            DESIGNED & DEVELOPED WITH PURPOSE.
                        </p>
                        <a
                            href="#"
                            className="font-mono text-xs text-white/70 transition-colors hover:text-white"
                        >
                            BACK TO TOP ↑
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer