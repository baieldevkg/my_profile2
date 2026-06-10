export default function AboutSection() {
  return (
    <section
      id="about"
      className="mt-16 rounded-[36px] border border-white/10 bg-slate-950/70 px-6 py-12 shadow-glow backdrop-blur-3xl sm:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">
            About Me
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Driven by curiosity, engineering, and impact.
          </h2>
          <p className="max-w-xl text-base leading-8 text-slate-300">
            I build powerful software systems that turn data into action. From
            machine learning pipelines to full-stack applications, I design
            experiences that feel polished, reliable, and future-ready.
          </p>
          <div className="rounded-[28px] border border-cyan-300/10 bg-slate-900/80 p-6 shadow-[0_0_40px_rgba(6,182,212,0.1)]">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
              Daily Philosophy
            </p>
            <p className="mt-4 text-xl font-semibold leading-8 text-white">
              "Build systems with clarity, ship with confidence, and always
              elevate the human experience."
            </p>
          </div>
        </div>
        <div className="space-y-4 rounded-[32px] border border-white/10 bg-slate-900/80 p-6 shadow-[0_0_40px_rgba(99,102,241,0.1)]">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
                Expertise
              </p>
              <p className="mt-3 text-lg font-semibold text-white">
                AI Systems & ML Ops
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
                Tech
              </p>
              <p className="mt-3 text-lg font-semibold text-white">
                Python, React, Node, TensorFlow
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">
              Approach
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li>• Architecting resilient production solutions</li>
              <li>• Merging design with automation</li>
              <li>• Optimizing systems for scale and speed</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
