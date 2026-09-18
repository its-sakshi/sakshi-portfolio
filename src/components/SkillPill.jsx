/**
 * Color-coded pill tag for skills, grouped by category.
 * Each category maps to a distinct accent color from the palette.
 */
const styles = {
  language:  'bg-blue-mid/10     text-blue-mid      border-blue-mid/25',
  frontend:  'bg-electric-blue/10 text-electric-blue border-electric-blue/25',
  backend:   'bg-purple-light/10  text-purple-light  border-purple-light/25',
  'ai-ml':   'bg-purple-accent/10 text-purple-accent border-purple-accent/25',
  database:  'bg-emerald-400/10   text-emerald-400   border-emerald-400/25',
  tools:     'bg-amber-400/10     text-amber-400     border-amber-400/25',
  core:      'bg-pink-400/10      text-pink-400      border-pink-400/25',
};

export default function SkillPill({ label, category = 'frontend' }) {
  return (
    <span
      className={`
        font-mono text-xs px-3 py-1.5 rounded-full border
        transition-all duration-200 cursor-default select-none
        hover:scale-105 hover:brightness-125
        ${styles[category] ?? styles.frontend}
      `}
    >
      {label}
    </span>
  );
}
