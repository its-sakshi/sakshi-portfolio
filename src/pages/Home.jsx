import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';
import {
  SiReact, SiNodedotjs, SiPython, SiTypescript, SiTensorflow,
  SiFlask, SiMongodb, SiGit, SiDocker, SiJavascript, SiMysql,
} from 'react-icons/si';
import AnimatedSection from '../components/AnimatedSection';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';

/* ── Data ──────────────────────────────────────────────── */
const techStack = [
  { Icon: SiReact,      name: 'React',      color: '#61DAFB' },
  { Icon: SiNodedotjs,  name: 'Node.js',    color: '#6CC24A' },
  { Icon: SiPython,     name: 'Python',     color: '#3776AB' },
  { Icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
  { Icon: SiTensorflow, name: 'TensorFlow', color: '#FF6F00' },
  { Icon: SiFlask,      name: 'Flask',      color: '#E8E8F0' },
  { Icon: SiMongodb,    name: 'MongoDB',    color: '#47A248' },
  { Icon: SiGit,        name: 'Git',        color: '#F05032' },
  { Icon: SiDocker,     name: 'Docker',     color: '#2496ED' },
  { Icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { Icon: SiMysql,      name: 'MySQL',      color: '#4479A1' },
];

const experiences = [
  {
    role: 'Full Stack Development Intern',
    company: 'Rixi Lab',
    period: 'Jul – Aug 2026',
    points: ['Built frontend & backend components with React.js, Node.js, Python, and REST APIs.', 'Contributed to feature development, debugging, testing, and integration.'],
  },
  {
    role: 'Data Analytics Intern',
    company: 'Edulyt India',
    period: 'Jul 2025',
    points: ['Data cleaning, preprocessing, and analysis using Python, Pandas, NumPy, and SQL.', 'Created analytical reports and dashboards using Excel and Power BI.'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Atomics Technology',
    period: 'Jul 2024',
    points: ['Developed and optimised software modules using C/C++ and Data Structures.', 'Contributed to testing, documentation, and collaborative development.'],
  },
];

const featuredProjects = [
  {
    title: 'AI-Powered Job & Resume Platform',
    description: 'Full-stack AI platform for resume analysis and intelligent job matching, with LLM-powered insights and responsive React frontend.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Python', 'AI/LLM APIs'],
    github: 'https://github.com/its-sakshi',
  },
  {
    title: 'Fake News Detection System (XAI)',
    description: 'End-to-end NLP + ML web app for fake news classification using LIME for model explainability — ~95% accuracy.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'LIME', 'NLP'],
    github: 'https://github.com/its-sakshi',
  },
  {
  title: 'Generative Art Studio',
  description: 'An interactive creative-coding project that generates dynamic visual artwork through programmable patterns, shapes, colors, and motion, combining software development with digital art.',
  tech: ['JavaScript', 'HTML', 'CSS', 'Generative Art', 'Creative Coding'],
  github: 'https://github.com/its-sakshi',
  },
];

const socials = [
  { href: 'https://github.com/its-sakshi',                       Icon: Github,   label: 'GitHub'   },
  { href: 'https://www.linkedin.com/in/sakshi-jain-961728325/',  Icon: Linkedin, label: 'LinkedIn' },
  { href: 'mailto:77jainsakshi@gmail.com',                       Icon: Mail,     label: 'Email'    },
];

/* ── Hero stagger variants ──────────────────────────────── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] } },
};

/* ── Component ──────────────────────────────────────────── */
export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated blobs + particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
          <div className="particles" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-28 text-center">
          <motion.div variants={container} initial="hidden" animate="show">

            {/* Name */}
            <motion.h1
              variants={item}
              className="font-space font-bold text-[clamp(4rem,14vw,9rem)] text-white leading-[0.9] tracking-tight mb-5"
            >
              SAKSHI
              <br />
              JAIN
            </motion.h1>

            {/* Role — gradient text */}
            <motion.p
              variants={item}
              className="font-space text-[clamp(1.25rem,3.5vw,2rem)] font-semibold gradient-text mb-6"
            >
              Full Stack Developer &amp; AI/ML
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={item}
              className="text-text-primary/55 text-lg max-w-2xl mx-auto mb-11 leading-relaxed"
            >
              "Crafting clean web experiences, powered by a little machine learning magic."
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 28px rgba(0,212,255,0.45)' }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 rounded-xl font-space font-semibold text-sm text-white bg-gradient-to-r from-blue-mid to-purple-accent shadow-lg transition-all duration-300"
                >
                  View Projects →
                </motion.button>
              </Link>

              <motion.a
                href="/resume.png"
                download="Sakshi_Jain_Resume.png"
                whileHover={{ scale: 1.03, borderColor: 'rgba(0,212,255,0.8)', boxShadow: '0 0 18px rgba(0,212,255,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-space font-semibold text-sm text-electric-blue border border-electric-blue/35 transition-all duration-300"
              >
                <Download size={15} /> Download Resume
              </motion.a>
            </motion.div>

            {/* Social icons */}
            <motion.div variants={item} className="flex items-center justify-center gap-7">
              {socials.map(({ href, Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.22, color: '#00D4FF' }}
                  className="text-text-primary/35 hover:text-electric-blue transition-colors duration-200"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-primary/25"
        >
          <ChevronDown size={26} />
        </motion.div>
      </section>

      {/* ── TECH STACK STRIP ──────────────────────────────── */}
      <AnimatedSection>
        <section className="py-14 border-y border-white/[0.05] overflow-hidden">
          <p className="font-mono text-electric-blue/50 text-xs tracking-[0.3em] text-center mb-8 uppercase">
            Tech Stack
          </p>
          <div className="overflow-hidden">
            <div className="marquee-track gap-14 items-center">
              {[...techStack, ...techStack].map(({ Icon, name, color }, i) => (
                <div key={i} className="flex items-center gap-3 shrink-0 group">
                  <Icon size={26} style={{ color }} className="opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="font-mono text-sm text-text-primary/45 group-hover:text-text-primary/80 transition-colors duration-300 whitespace-nowrap">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ── FEATURED PROJECTS ─────────────────────────────── */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionTitle
            number="02. Work"
            title="Featured Projects"
            subtitle="A couple of things I'm proud of."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {featuredProjects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.12}>
              <ProjectCard {...project} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.28}>
          <div className="text-center mt-4">
            <Link to="/projects">
              <motion.span
                whileHover={{ x: 4 }}
                className="inline-flex items-center gap-1 font-mono text-sm text-electric-blue hover:underline cursor-pointer"
              >
                View all projects →
              </motion.span>
            </Link>
          </div>
        </AnimatedSection>
      </section>

      {/* ── EXPERIENCE TIMELINE ───────────────────────────── */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionTitle
            number="03. Journey"
            title="Experience"
            subtitle="Where I've worked and what I built."
          />
        </AnimatedSection>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-electric-blue via-purple-light to-purple-accent" />

          <div className="space-y-7 pl-10">
            {experiences.map((exp, i) => (
              <AnimatedSection key={exp.company} delay={i * 0.14}>
                <div className="relative">
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-10 top-[1.1rem] w-3.5 h-3.5 rounded-full border-2 border-bg-base"
                    style={{
                      background: i === 0 ? '#00D4FF' : i === 1 ? '#8B5CF6' : '#A855F7',
                      boxShadow: i === 0
                        ? '0 0 10px rgba(0,212,255,0.7)'
                        : '0 0 10px rgba(168,85,247,0.7)',
                    }}
                  />

                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="bg-surface border border-white/[0.06] rounded-2xl p-5 hover:border-electric-blue/20 transition-colors duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h3 className="font-space font-semibold text-white text-base leading-snug">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-xs text-electric-blue/65 shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-text-primary/45 text-sm font-medium mb-3">{exp.company}</p>
                    <ul className="space-y-1">
                      {exp.points.map((pt) => (
                        <li key={pt} className="text-text-primary/50 text-xs leading-relaxed flex gap-2">
                          <span className="text-electric-blue/60 mt-0.5 shrink-0">▹</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
