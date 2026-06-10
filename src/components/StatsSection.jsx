const statItems = [
  { label: "AI systems delivered", value: "28+" },
  { label: "Projects shipped", value: "18+" },
  { label: "Years experience", value: "6+" },
  { label: "Satisfied stakeholders", value: "14+" },
];

export default function StatsSection() {
  return (
    <section id="work" className="mt-14 grid gap-5 md:grid-cols-4">
      {statItems.map((stat) => (
        <div
          key={stat.label}
          className="rounded-[28px] border border-white/10 bg-slate-950/75 px-6 py-8 text-center shadow-[0_0_35px_rgba(6,182,212,0.08)] backdrop-blur-2xl transition hover:-translate-y-1 hover:border-cyan-300/40"
        >
          <p className="text-4xl font-semibold text-white">{stat.value}</p>
          <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  );
}
