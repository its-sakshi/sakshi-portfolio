import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import SectionTitle from '../components/SectionTitle';
import SkillPill from '../components/SkillPill';

/* ── Data ──────────────────────────────────────────────── */
const skills = [
  { label: 'Languages',  category: 'language', items: ['Python', 'JavaScript', 'Java', 'C', 'C++'] },
  { label: 'Frontend',   category: 'frontend', items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'TypeScript'] },
  { label: 'Backend',    category: 'backend',  items: ['Node.js', 'Flask', 'REST APIs'] },
  { label: 'AI / ML',   category: 'ai-ml',    items: ['Generative AI', 'LLMs', 'Machine Learning', 'NLP', 'Scikit-learn', 'TensorFlow'] },
  { label: 'Database',   category: 'database', items: ['SQL', 'MySQL'] },
  { label: 'Tools',      category: 'tools',    items: ['Git', 'GitHub', 'Docker', 'VS Code'] },
  { label: 'Core CS',    category: 'core',     items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Software Engineering'] },
];

const education = [
  {
    degree: 'B.Tech Computer Science & Engineering',
    institution: 'Quantum University, Roorkee',
    period: 'Aug 2023 – Present',
    detail: 'CGPA 9 / 10',
    highlight: true,
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Greenway Modern School, Roorkee',
    period: '2023',
    detail: '89%',
    highlight: false,
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Greenway Modern School, Roorkee',
    period: '2021',
    detail: '94%',
    highlight: false,
  },
];

const achievements = [
  {
    emoji: '📄',
    title: 'Published Research Paper',
    sub: '"Stock Prediction Using LSTM"',
    from: 'from-electric-blue/10 to-blue-mid/5',
    border: 'border-electric-blue/20',
  },
  {
    emoji: '🤖',
    title: 'Gen AI Powered Data Analytics',
    sub: 'Job Simulation — Forage, 2025',
    from: 'from-purple-light/10 to-purple-accent/5',
    border: 'border-purple-light/20',
  },
  {
    emoji: '📚',
    title: 'Operating Systems',
    sub: 'Saylor Academy, 2025',
    from: 'from-purple-accent/10 to-purple-light/5',
    border: 'border-purple-accent/20',
  },
];

/* ── Component ──────────────────────────────────────────── */
export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-20"
    >
      <div className="max-w-6xl mx-auto px-6 py-20">

        {/* ── INTRO ──────────────────────────────────────── */}
        <AnimatedSection>
          <SectionTitle number="00. About" title="Hey, I'm Sakshi 👋" />
        </AnimatedSection>

        {/* Photo + Bio grid */}
        <div className="grid md:grid-cols-[auto_1fr] gap-14 items-center mb-24">

          {/* Headshot placeholder with gradient ring */}
          <AnimatedSection>
            <div className="flex justify-center md:justify-start">
              <div className="relative animate-float">
                {/* Outer ambient glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-electric-blue to-purple-accent blur-2xl opacity-25 scale-110 pointer-events-none" />
                {/* Gradient ring */}
                <div className="gradient-ring animate-pulse-glow">
                  <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-surface flex flex-col items-center justify-center overflow-hidden">
                    <span className="font-space font-bold text-5xl text-white/15 select-none tracking-tight">SJ</span>
                    <span className="font-mono text-[10px] text-electric-blue/30 mt-2">headshot.jpg</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Bio */}
          <AnimatedSection delay={0.18}>
            <div className="space-y-5">
              <p className="text-text-primary/80 text-base leading-relaxed">
                I'm a CS undergrad obsessed with building things that actually work — from clean,
                responsive web apps to machine learning models that make sense of messy data.
              </p>
              <p className="text-text-primary/80 text-base leading-relaxed">
                Over the past couple of years I've picked up React, Node.js, Python, and a healthy
                dose of AI/ML through internships and projects I genuinely cared about. Whether
                it's a full-stack platform or an explainable AI model, I love writing code that's
                as elegant as it is practical.
              </p>
              <p className="text-text-primary/80 text-base leading-relaxed">
                Currently pursuing B.Tech CSE at Quantum University with a CGPA of 9/10 — and
                always on the hunt for the next interesting problem to solve.
              </p>
              <div className="pt-2">
                <motion.a
                  href="/resume.png"
                  download="Sakshi_Jain_Resume.png"
                  whileHover={{ scale: 1.03, boxShadow: '0 0 22px rgba(0,212,255,0.35)' }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-space font-semibold text-sm text-white bg-gradient-to-r from-blue-mid to-purple-accent shadow-lg"
                >
                  <Download size={15} /> Download Resume
                </motion.a>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ── EDUCATION ──────────────────────────────────── */}
        <div className="mb-24">
          <AnimatedSection>
            <SectionTitle number="01." title="Education" />
          </AnimatedSection>

          <div className="relative pl-8">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-electric-blue to-purple-accent" />
            <div className="space-y-5">
              {education.map((edu, i) => (
                <AnimatedSection key={edu.degree} delay={i * 0.1}>
                  <div className="relative">
                    <div
                      className={`absolute -left-8 top-[1.15rem] w-3 h-3 rounded-full border-2 border-bg-base ${
                        edu.highlight
                          ? 'bg-electric-blue shadow-[0_0_10px_rgba(0,212,255,0.7)]'
                          : 'bg-purple-accent shadow-[0_0_8px_rgba(168,85,247,0.5)]'
                      }`}
                    />
                    <div
                      className={`bg-surface rounded-2xl border p-5 ${
                        edu.highlight ? 'border-electric-blue/25' : 'border-white/[0.06]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h3 className="font-space font-semibold text-white">{edu.degree}</h3>
                          <p className="text-text-primary/45 text-sm mt-0.5">{edu.institution}</p>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <p className="font-mono text-xs text-electric-blue/65">{edu.period}</p>
                          <p
                            className={`font-mono text-sm font-bold mt-1 ${
                              edu.highlight ? 'text-electric-blue' : 'text-purple-accent'
                            }`}
                          >
                            {edu.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* ── SKILLS ─────────────────────────────────────── */}
        <div className="mb-24">
          <AnimatedSection>
            <SectionTitle number="02." title="Skills" subtitle="What I work with every day." />
          </AnimatedSection>

          <div className="space-y-7">
            {skills.map(({ label, category, items }, i) => (
              <AnimatedSection key={label} delay={i * 0.06}>
                <div>
                  <p className="font-mono text-xs text-text-primary/35 uppercase tracking-[0.25em] mb-3">
                    {label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <SkillPill key={skill} label={skill} category={category} />
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* ── ACHIEVEMENTS ───────────────────────────────── */}
        <div>
          <AnimatedSection>
            <SectionTitle number="03." title="Achievements & Certifications" />
          </AnimatedSection>

          <div className="grid sm:grid-cols-3 gap-5">
            {achievements.map((ach, i) => (
              <AnimatedSection key={ach.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className={`bg-gradient-to-br ${ach.from} border ${ach.border} rounded-2xl p-6 text-center`}
                >
                  <div className="text-4xl mb-4">{ach.emoji}</div>
                  <h4 className="font-space font-semibold text-white text-sm mb-1.5 leading-snug">
                    {ach.title}
                  </h4>
                  <p className="font-mono text-xs text-text-primary/45 leading-relaxed">{ach.sub}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
