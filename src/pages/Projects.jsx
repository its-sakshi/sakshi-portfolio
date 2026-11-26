import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'AI-Powered Job & Resume Platform',
    description:
      'A full-stack AI platform for resume analysis and intelligent job matching. Built responsive interfaces integrated with backend REST APIs, and incorporated LLM capabilities to analyse resumes and job descriptions for smart, contextual matching insights.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Python', 'AI/LLM APIs'],
    github: 'https://github.com/its-sakshi/JopPilot',
  },
  {
    title: 'Games & Rewards Platform',
    description:
      'Developing a responsive browser-based gaming platform featuring a centralized token balance and reusable game-entry system with a 20-token entry cost per game. Built multiple interactive games, including Blade Master, NutCraft, Bowlexa, Block Crush, Slice Storm, and Cosmo Warrior, with Toilet Tactics currently in development. Implemented gameplay logic, state management, collision detection, scoring systems, restart and navigation flows, responsive layouts, and interactive UI feedback. Performed iterative debugging and cross-device testing while maintaining version control with Git.',
      tech: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Game Development', 'State Management', 'Git'],
      github: 'https://github.com/its-sakshi/veloop-games',
  },
  {
     title: 'Playful Pages Studio',
     description:
      'Developed a responsive web storefront for a preschool educational publishing brand. Showcases activity workbooks, book covers, and multi-page previews, helping parents and caregivers explore learning resources. Implemented interactive book previews, responsive layouts, and a clean, user-friendly browsing experience.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design', 'Netlify'],
      netlify: 'https://playfulpagesstudio.netlify.app/',
  },
  {
    title: 'Fake News Detection System (XAI)',
    description:
      'An end-to-end NLP & Machine Learning web app for fake news classification. Implemented TF-IDF, Logistic Regression, and LIME explainability for transparent model predictions — achieving approximately 95% classification accuracy on the evaluated dataset.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'LIME', 'NLP', 'TF-IDF'],
    github: 'https://github.com/its-sakshi/lime-fake-news-detector',
  },
  
  {
  title: 'Generative Art Studio',
  description:
    'An interactive creative-coding project that generates dynamic visual artwork through programmable patterns, shapes, colors, and motion, combining software development with digital art.',
  tech: ['JavaScript', 'HTML', 'CSS', 'Generative Art', 'Creative Coding'],
  github: 'https://github.com/its-sakshi/generative-art-studio',
  },
];

export default function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-20"
    >
      <div className="max-w-6xl mx-auto px-6 py-20">
        <AnimatedSection>
          <SectionTitle
            number="02. Work"
            title="Projects"
            subtitle="Things I've built — from AI platforms to explainable ML systems."
          />
        </AnimatedSection>

        {/* Card grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.14}>
              <ProjectCard {...project} />
            </AnimatedSection>
          ))}
        </div>

        {/* "More coming" stub */}
        <AnimatedSection delay={0.38}>
          <div className="mt-16 flex justify-center">
            <div className="border border-dashed border-white/10 rounded-2xl px-10 py-7 text-center">
              <p className="font-mono text-text-primary/25 text-sm">
                // more projects coming soon
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </motion.div>
  );
}
