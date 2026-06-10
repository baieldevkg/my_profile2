export default function ProjectsSection({ projects, isLoading }) {
  return (
    <section
      id="projects"
      className="mt-16 rounded-[36px] border border-white/10 bg-slate-950/70 px-6 py-10 shadow-glow backdrop-blur-3xl sm:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">
            Featured Projects
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Selected work from GitHub.
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          Real-world repositories showcasing AI modeling, tooling, automation,
          and full-stack architecture.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-44 rounded-[28px] border border-white/10 bg-slate-900/80 p-6 shadow-[0_0_35px_rgba(6,182,212,0.06)]"
            />
          ))
        ) : projects.length > 0 ? (
          projects.map((project) => (
            <a
              key={project.id}
              href={project.html_url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[28px] border border-white/10 bg-slate-900/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-slate-900/95"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">
                  {project.name}
                </h3>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200">
                  GitHub
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {project.description ||
                  "A refined project highlighting system design, performance, and automation."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-400">
                <span>⭐ {project.stargazers_count ?? 0}</span>
                <span>🍴 {project.forks_count ?? 0}</span>
                <span>{project.language ?? "Mixed stack"}</span>
              </div>
            </a>
          ))
        ) : (
          <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 text-center text-slate-300">
            Unable to load GitHub projects. Please check network connectivity or
            GitHub API limits.
          </div>
        )}
      </div>
    </section>
  );
}
