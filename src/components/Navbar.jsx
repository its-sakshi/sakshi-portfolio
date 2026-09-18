import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { path: '/',         label: 'Home'     },
  { path: '/projects', label: 'Projects' },
  { path: '/about',    label: 'About'    },
  { path: '/contact',  label: 'Contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  /* Solid background on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Main navbar bar ──────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled
            ? 'bg-bg-base/95 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'}
        `}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-space font-bold text-xl text-white tracking-tight select-none"
          >
            <span className="text-electric-blue">&lt;</span>
            SJ
            <span className="text-electric-blue"> /&gt;</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ path, label }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`
                    relative text-sm font-medium transition-colors duration-200 group
                    ${active ? 'text-white' : 'text-text-primary/60 hover:text-white'}
                  `}
                >
                  {label}
                  {/* Glowing underline */}
                  <span
                    className={`
                      absolute -bottom-1 left-0 h-0.5 rounded-full
                      bg-gradient-to-r from-electric-blue to-purple-accent
                      transition-all duration-300
                      ${active
                        ? 'w-full shadow-[0_0_8px_rgba(0,212,255,0.8)]'
                        : 'w-0 group-hover:w-full group-hover:shadow-[0_0_6px_rgba(0,212,255,0.5)]'}
                    `}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile hamburger — sits in front of overlay (z-50 > z-40) */}
          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden relative z-50 p-2 text-white/80 hover:text-white transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile slide-in overlay ───────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="
              md:hidden fixed inset-0 z-40
              bg-bg-base/97 backdrop-blur-2xl
              flex flex-col items-center justify-center gap-10
            "
          >
            {NAV_LINKS.map(({ path, label }, i) => {
              const active = location.pathname === path;
              return (
                <motion.div
                  key={path}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1, duration: 0.35 }}
                >
                  <Link
                    to={path}
                    className={`
                      font-space text-3xl font-semibold tracking-tight transition-colors duration-200
                      ${active ? 'text-electric-blue' : 'text-white/70 hover:text-white'}
                    `}
                  >
                    {label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
