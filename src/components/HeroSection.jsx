import { useEffect, useMemo, useState } from "react";

const typingPhrases = [
  "Building intelligent AI-powered systems...",
  "Creating scalable full-stack applications...",
  "Crafting futuristic digital experiences...",
  "Delivering production-ready solutions...",
];

function useTypewriter(phrases) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const currentPhrase = phrases[phraseIndex];
        const updated = isDeleting
          ? currentPhrase.slice(0, charIndex - 1)
          : currentPhrase.slice(0, charIndex + 1);

        setText(updated);

        if (!isDeleting && updated === currentPhrase) {
          setTimeout(() => setIsDeleting(true), 1000);
        } else if (isDeleting && updated === "") {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }

        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? 55 : 90,
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases]);

  return text;
}

export default function HeroSection() {
  const typedText = useTypewriter(typingPhrases);
  const roles = useMemo(
    () => [
      "AI Engineer",
      "Machine Learning Engineer",
      "Full Stack Developer",
      "Python Developer",
    ],
    [],
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/70 px-6 py-12 shadow-glow backdrop-blur-3xl sm:px-10 lg:px-14"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.12),_transparent_24%)]" />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_minmax(420px,0.9fr)] lg:items-center">
        <div className="max-w-2xl space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/5 px-4 py-2 text-sm text-cyan-100 shadow-[0_0_40px_rgba(6,182,212,0.14)]">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-neon" />
            Premium AI Portfolio
          </div>
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/70">
                FUTURISTIC AI PORTFOLIO
              </p>
              <div className="h-0.5 flex-1 rounded-full bg-white/5" />
            </div>
            <h1 className="text-5xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              BAIEL <span className="text-cyan-300">DUISHEGAZIEV</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
              AI Engineer • Machine Learning Engineer • Full Stack Developer •
              Python Developer. Crafting premium intelligent systems and
              immersive digital experiences for the next generation.
            </p>
            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-[0_0_40px_rgba(6,182,212,0.12)] backdrop-blur-2xl">
              <div className="flex items-center justify-between gap-4 text-sm text-slate-300 sm:text-base">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                    Current Focus
                  </p>
                  <p className="font-medium text-white">
                    Transforming AI research into production-ready solutions
                  </p>
                </div>
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-200">
                  Remote-first
                </span>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 text-sm text-slate-200">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="ml-3 text-cyan-100">{typedText}&nbsp;</span>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {roles.map((role) => (
              <div
                key={role}
                className="group rounded-3xl border border-white/10 bg-slate-950/80 p-5 transition hover:border-cyan-300/40 hover:bg-slate-900/90"
              >
                <p className="text-sm text-slate-400">Role</p>
                <p className="mt-2 text-xl font-semibold text-white group-hover:text-cyan-200">
                  {role}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="photo-frame overflow-hidden rounded-[42px] p-0 shadow-neon">
            <div className="absolute -right-8 top-4 h-24 w-24 rounded-full border border-cyan-300/20 bg-cyan-400/10 blur-3xl" />
            <div className="absolute -left-10 top-20 h-28 w-28 rounded-full border border-indigo-300/20 bg-indigo-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[34px]">
              <img
                src="/baiel-hero-baiel.png"
                alt="Baiel Duishegaziev"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/baiel-hero.svg";
                }}
                className="h-[520px] w-full object-cover transition duration-700 ease-out hover:scale-105"
              />
              <div className="scanline" />
            </div>
            <div className="absolute inset-0 pointer-events-none">
              <span className="ring -left-8 top-10 h-36 w-36 opacity-70" />
              <span className="ring right-6 top-28 h-24 w-24 opacity-60" />
              <span className="ring left-10 bottom-10 h-28 w-28 opacity-50" />
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between rounded-3xl border border-cyan-400/15 bg-slate-950/75 px-5 py-4 shadow-[0_0_30px_rgba(6,182,212,0.12)] backdrop-blur-2xl">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Status
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Available for Remote Work Worldwide
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.55)] animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] text-slate-400">
                Online
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
