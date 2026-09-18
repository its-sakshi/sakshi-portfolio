import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

/**
 * Project card with dark surface, tech pill tags, description,
 * and a GitHub "View Code" link. Hover: blue-purple glow border + 4px lift.
 */
export default function ProjectCard({ title, description, tech, github }) {
  return (
    <motion.div
      whileHover={{
        y: -4,
        boxShadow:
          '0 0 0 1px rgba(0,212,255,0.35), 0 0 28px rgba(0,212,255,0.12), 0 0 55px rgba(168,85,247,0.08), 0 20px 40px rgba(0,0,0,0.45)',
      }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="group relative bg-surface border border-white/[0.06] rounded-2xl p-6 flex flex-col h-full cursor-default"
    >
      {/* Subtle inner gradient overlay on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(0,212,255,0.04) 0%, rgba(168,85,247,0.04) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Title */}
        <h3 className="font-space text-xl font-semibold text-white mb-3 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-text-primary/55 text-sm leading-relaxed mb-5 flex-1">
          {description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-md bg-electric-blue/10 text-electric-blue border border-electric-blue/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* GitHub link */}
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-text-primary/50 hover:text-electric-blue transition-colors duration-200 w-fit"
        >
          <Github size={15} />
          <span className="font-mono">View Code</span>
        </a>
      </div>
    </motion.div>
  );
}
