const navItems = ["About", "Work", "Projects", "Contact"];

export default function Navbar() {
  return (
    <header className="sticky top-[46px] z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-6 border-b border-white/10 bg-slate-950/75 px-6 py-4 backdrop-blur-xl backdrop-saturate-150 sm:px-8">
      <div className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-cyan-300/80 sm:text-base">
        <span className="font-semibold text-white">BAIEL</span>
      </div>
      <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="transition hover:text-white"
          >
            {item}
          </a>
        ))}
      </nav>
      <a
        href="mailto:baya01676@gmail.com"
        className="inline-flex rounded-full border border-cyan-400/20 bg-white/5 px-4 py-2 text-sm text-cyan-100 transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
      >
        Hire Me
      </a>
    </header>
  );
}
