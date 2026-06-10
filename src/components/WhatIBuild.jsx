const buildItems = [
  {
    title: "AI Platforms",
    description:
      "Data-driven pipelines, intelligent automation, and adaptive recommendation engines.",
    accent: "indigo",
  },
  {
    title: "Full Stack Apps",
    description:
      "Scalable web applications with React, Node, and cloud native infrastructure.",
    accent: "cyan",
  },
  {
    title: "ML Workflows",
    description:
      "Robust model training, deployment, monitoring, and MLOps orchestration.",
    accent: "purple",
  },
  {
    title: "Python Services",
    description:
      "Backend systems, API design, automation scripts, and production-grade tooling.",
    accent: "indigo",
  },
];

export default function WhatIBuild() {
  return (
    <section className="mt-16 rounded-[36px] border border-white/10 bg-slate-950/70 px-6 py-10 shadow-glow backdrop-blur-3xl sm:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">
            What I Build
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Elegant systems with visionary precision.
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
          Combining engineering excellence with sleek experience design for
          AI-first and cloud-native products.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {buildItems.map((item) => {
          const accentMap = {
            indigo: "text-indigo-200 bg-indigo-500/10",
            cyan: "text-cyan-200 bg-cyan-500/10",
            purple: "text-premium-200 bg-premium/10",
          };

          return (
            <div
              key={item.title}
              className="group rounded-[28px] border border-white/10 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900/90"
            >
              <div
                className={`mb-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${accentMap[item.accent]}`}
              >
                {item.title}
              </div>
              <p className="text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
