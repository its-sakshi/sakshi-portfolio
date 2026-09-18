/**
 * Consistent section heading with monospace number prefix,
 * title, optional subtitle, and a gradient accent line.
 */
export default function SectionTitle({ number, title, subtitle }) {
  return (
    <div className="mb-12">
      {number && (
        <p className="font-mono text-electric-blue text-sm mb-2 tracking-widest">{number}</p>
      )}
      <h2 className="font-space text-4xl sm:text-5xl font-bold text-white mb-3 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-primary/55 text-lg max-w-xl leading-relaxed">{subtitle}</p>
      )}
      <div className="mt-5 h-px w-20 bg-gradient-to-r from-electric-blue to-purple-accent rounded-full" />
    </div>
  );
}
