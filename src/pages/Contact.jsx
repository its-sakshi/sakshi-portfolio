import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const socials = [
  {
    label: 'Email',
    value: '77jainsakshi@gmail.com',
    href: 'mailto:77jainsakshi@gmail.com',
    Icon: Mail,
    note: 'Best way to reach me',
    from: 'from-electric-blue/10 to-blue-mid/5',
    border: 'border-electric-blue/20',
    textColor: 'text-electric-blue',
  },
  {
    label: 'GitHub',
    value: 'github.com/its-sakshi',
    href: 'https://github.com/its-sakshi',
    Icon: Github,
    note: 'My code lives here',
    from: 'from-white/[0.04] to-white/[0.02]',
    border: 'border-white/[0.08]',
    textColor: 'text-white',
  },
  {
    label: 'LinkedIn',
    value: 'sakshi-jain-961728325',
    href: 'https://www.linkedin.com/in/sakshi-jain-961728325/',
    Icon: Linkedin,
    note: "Let's connect professionally",
    from: 'from-blue-mid/10 to-blue-mid/5',
    border: 'border-blue-mid/20',
    textColor: 'text-blue-mid',
  },
];

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-20"
    >
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">

        {/* ── Heading ──────────────────────────────────────── */}
        <AnimatedSection>
          <p className="font-mono text-electric-blue text-sm tracking-[0.3em] uppercase mb-5">
            04. Contact
          </p>
          <h1 className="font-space text-5xl sm:text-6xl font-bold text-white mb-5 leading-tight">
            Let's Build
            <span className="block gradient-text">Something Great</span>
          </h1>
          <p className="text-text-primary/60 text-lg leading-relaxed mb-4 max-w-lg mx-auto">
            Whether it's a new project, a collab, or just a chat about cool tech —
            my inbox is always open.
          </p>
          <p className="text-text-primary/35 text-base mb-14">
            I respond fast, I promise. 🤝
          </p>
        </AnimatedSection>

        {/* ── Primary CTA ──────────────────────────────────── */}
        <AnimatedSection delay={0.14}>
          <motion.a
            href="mailto:77jainsakshi@gmail.com"
            whileHover={{
              scale: 1.04,
              boxShadow: '0 0 32px rgba(0,212,255,0.45), 0 0 65px rgba(168,85,247,0.22)',
            }}
            whileTap={{ scale: 0.97 }}
            className="
              inline-flex items-center gap-3 px-10 py-4 rounded-2xl
              font-space font-semibold text-base text-white
              bg-gradient-to-r from-blue-mid to-purple-accent
              shadow-lg transition-all duration-300 mb-16
            "
          >
            <Send size={18} /> Say Hello →
          </motion.a>
        </AnimatedSection>

        {/* ── Social cards ──────────────────────────────────── */}
        <AnimatedSection delay={0.24}>
          <p className="font-mono text-text-primary/25 text-xs uppercase tracking-[0.3em] mb-6">
            or find me on
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-3 gap-4">
          {socials.map(({ label, value, href, Icon, note, from, border, textColor }, i) => (
            <AnimatedSection key={label} delay={i * 0.1 + 0.3}>
              <motion.a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={`
                  block bg-gradient-to-br ${from} border ${border}
                  rounded-2xl p-5 text-left
                  transition-all duration-300 hover:brightness-110
                `}
              >
                <Icon size={20} className={`${textColor} mb-3`} />
                <p className="font-space font-semibold text-white text-sm mb-1">{label}</p>
                <p className="font-mono text-xs text-text-primary/40 truncate mb-2">{value}</p>
                <p className="text-xs text-text-primary/30">{note}</p>
              </motion.a>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
