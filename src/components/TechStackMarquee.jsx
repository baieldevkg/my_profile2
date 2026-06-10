const stackRows = [
  [
    "Python",
    "React",
    "Node.js",
    "TensorFlow",
    "Docker",
    "FastAPI",
    "PostgreSQL",
    "Next.js",
  ],
  [
    "AWS",
    "PyTorch",
    "Kubernetes",
    "Redis",
    "GitHub",
    "Supabase",
    "Kafka",
    "Linux",
  ],
];

export default function TechStackMarquee() {
  return (
    <section className="mt-16 overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/70 px-6 py-10 shadow-glow backdrop-blur-3xl sm:px-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">
              Tech Stack
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Tools that power every build.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            A modern stack for scalable architecture, ML infrastructure, and
            polished front-end experiences.
          </p>
        </div>
        <div className="space-y-5">
          {stackRows.map((items, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3"
            >
              <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-slate-950 via-slate-950/30 to-slate-950 pointer-events-none" />
              <div
                className={`flex items-center gap-5 whitespace-nowrap ${index % 2 === 1 ? "animate-marqueeRight" : "animate-marqueeLeft"}`}
              >
                {items.concat(items).map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-[0_0_20px_rgba(6,182,212,0.06)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
