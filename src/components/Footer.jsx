export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-8 px-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-space text-sm text-white/25">
          <span className="text-electric-blue">&lt;</span>
          SJ
          <span className="text-electric-blue"> /&gt;</span>
        </p>
        <p className="font-mono text-xs text-text-primary/20">
          © {new Date().getFullYear()} Sakshi Jain — Built with React &amp; ♥
        </p>
      </div>
    </footer>
  );
}
