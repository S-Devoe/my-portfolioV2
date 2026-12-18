import Background from "@/components/background";
import Loader from "@/components/loader/loader";
import { experience } from "@/data/profile";
import HeaderSection from "./sections/header";
import HeroSection from "./sections/hero";
import WorkSection from "./sections/work";
import ExperienceSection from "./sections/experience";
import AboutSection from "./sections/about";
import Skills from "./sections/skills";
import ContactSection from "./sections/contact";
import SiteFooter from "./sections/footer";

export default function Home() {
  // Sections are numbered in the order they appear, so hiding one keeps the count tidy.
  let n = 0;
  const next = () => String(++n).padStart(2, "0");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-paper focus:text-ink focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to content
      </a>
      <Loader />
      <Background />
      <HeaderSection />
      <main id="main" className="relative z-10">
        <HeroSection />
        <WorkSection index={next()} />
        {experience.length > 0 && <ExperienceSection index={next()} />}
        <AboutSection index={next()} />
        <Skills index={next()} />
        <ContactSection index={next()} />
      </main>
      <div className="relative z-10">
        <SiteFooter />
      </div>
    </>
  );
}
