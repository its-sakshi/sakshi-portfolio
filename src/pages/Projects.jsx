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
    github: 'https://github.com/its-sakshi',
  },
  {
    title: 'Fake News Detection System (XAI)',
    description:
      'An end-to-end NLP & Machine Learning web app for fake news classification. Implemented TF-IDF, Logistic Regression, and LIME explainability for transparent model predictions — achieving approximately 95% classification accuracy on the evaluated dataset.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'LIME', 'NLP', 'TF-IDF'],
    github: 'https://github.com/its-sakshi',
  },
  {
  title: 'Generative Art Studio',
  description:
    'An interactive creative-coding project that generates dynamic visual artwork through programmable patterns, shapes, colors, and motion, combining software development with digital art.',
  tech: ['JavaScript', 'HTML', 'CSS', 'Generative Art', 'Creative Coding'],
  github: 'https://github.com/its-sakshi',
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
