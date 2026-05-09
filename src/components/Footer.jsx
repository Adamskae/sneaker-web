import { motion } from 'framer-motion';

const socials = [
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.84l-5.36-6.96L4.6 22H1.34l8.04-9.18L1 2h6.93l4.84 6.4L18.24 2zm-2.39 18h1.9L7.27 4H5.27l10.58 16z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full items-center px-6 py-24 sm:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative z-10 mx-auto w-full max-w-6xl rounded-3xl p-10 sm:p-14"
        style={{
          borderImage:
            'linear-gradient(135deg, rgba(204,255,0,0.6), rgba(255,0,255,0.6), rgba(0,255,255,0.6)) 1',
        }}
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="text-[11px] uppercase tracking-[0.5em] text-volt">
              Get in touch
            </p>
            <h3 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Step into the next dimension.
            </h3>
            <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">
              Be the first to hear about drops, restocks and exclusive
              collaborations. We'll only reach out when something is worth your
              attention.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              style={{ pointerEvents: 'auto' }}
            >
              <input
                type="email"
                required
                placeholder="you@beyondgravity.com"
                className="flex-1 rounded-full border border-white/15 bg-black/40 px-5 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-volt"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-volt px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black shadow-glow"
              >
                Notify me
              </motion.button>
            </form>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.5em] text-cyan">
              Reach us
            </p>
            <ul className="mt-3 space-y-3 text-sm text-white/80">
              <li>
                <span className="block text-white/40">Email</span>
                <a
                  href="mailto:hello@mb03.studio"
                  className="hover:text-volt"
                  style={{ pointerEvents: 'auto' }}
                >
                  hello@mb03.studio
                </a>
              </li>
              <li>
                <span className="block text-white/40">Phone</span>
                <a
                  href="tel:+15555550103"
                  className="hover:text-volt"
                  style={{ pointerEvents: 'auto' }}
                >
                  +1 (555) 555-0103
                </a>
              </li>
              <li>
                <span className="block text-white/40">Studio</span>
                223 Lunar Ave, Charlotte, NC
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <ul className="flex flex-wrap items-center gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-volt hover:text-volt"
                  style={{ pointerEvents: 'auto' }}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">
            © 2025 MB.03 — PUMA × LaMelo Ball
          </p>
        </div>
      </motion.div>
    </section>
  );
}
