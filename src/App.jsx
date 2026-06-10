import { useEffect, useMemo, useState } from "react";
import OpenToWorkBanner from "./components/OpenToWorkBanner";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import WhatIBuild from "./components/WhatIBuild";
import AboutSection from "./components/AboutSection";
import TechStackMarquee from "./components/TechStackMarquee";
import ProjectsSection from "./components/ProjectsSection";
import AiAssistantButton from "./components/AiAssistantButton";
import ContactFooter from "./components/ContactFooter";

const PROJECTS_ENDPOINT =
  "https://api.github.com/users/baieldevkg/repos?sort=updated&per_page=6";

function App() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(PROJECTS_ENDPOINT)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data.slice(0, 4));
        }
      })
      .catch(() => {
        setProjects([]);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const heroTags = useMemo(
    () => [
      "AI Engineer",
      "Machine Learning Engineer",
      "Full Stack Developer",
      "Python Developer",
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-bg text-slate-100">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-aurora opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.22),_transparent_20%),radial-gradient(circle_at_50%_50%,_rgba(6,182,212,0.1),_transparent_18%)]" />
        <div className="relative z-10">
          <OpenToWorkBanner />
          <Navbar />
          <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-8">
            <HeroSection tags={heroTags} />
            <StatsSection />
            <WhatIBuild />
            <AboutSection />
            <TechStackMarquee />
            <ProjectsSection projects={projects} isLoading={isLoading} />
          </main>
          <AiAssistantButton />
          <ContactFooter />
        </div>
      </div>
    </div>
  );
}

export default App;
