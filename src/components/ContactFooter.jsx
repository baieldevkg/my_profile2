export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="mt-16 border-t border-white/10 bg-slate-950/70 px-6 py-12 backdrop-blur-3xl sm:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:justify-between lg:items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">
            Contact
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Let&apos;s build something legendary together.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Reach out with your project details, AI ambitions, or full-stack
            initiatives. Baiel is ready to collaborate globally.
          </p>
        </div>
        <div className="grid gap-4 rounded-[32px] border border-white/10 bg-slate-900/90 p-8 shadow-[0_0_40px_rgba(6,182,212,0.12)]">
          <a
            href="mailto:baya01676@gmail.com"
            className="text-sm text-cyan-200 hover:text-white"
          >
            baya01676@gmail.com
          </a>
          <a
            href="tel:+996708047154"
            className="text-sm text-slate-200 hover:text-white"
          >
            +996 708 047 154
          </a>
          <a
            href="https://t.me/BAIEL_DEV"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-slate-200 hover:text-white"
          >
            Telegram
          </a>
          <a
            href="https://github.com/baieldevkg"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-slate-200 hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
        © 2026 Baiel Duishegaziev. Powered by AI-first engineering and premium
        digital craftsmanship.
      </div>
    </footer>
  );
}
