export default function OpenToWorkBanner() {
  return (
    <div className="sticky top-0 z-30 mx-auto flex w-full items-center justify-center border-b border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur-xl backdrop-saturate-150 sm:px-6">
      <div className="flex max-w-7xl items-center gap-3 text-sm text-slate-300 sm:text-base">
        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-medium text-slate-100">Open to Work</span>
        <span className="text-slate-400">
          — Available for Remote Work Worldwide. Let&apos;s build intelligent
          experiences.
        </span>
      </div>
    </div>
  );
}
