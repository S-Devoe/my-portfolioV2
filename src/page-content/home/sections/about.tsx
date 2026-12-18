import Reveal from "@/components/reveal";
import Section from "@/components/section";
import { profile, strengths } from "@/data/profile";

export default function AboutSection({ index }: { index: string }) {
  return (
    <Section id="about" index={index} label="About" title="Frontend finesse, backend discipline.">
      <div className="grid md:grid-cols-12 gap-10 md:gap-6">
        <Reveal className="md:col-span-7 md:col-start-4 space-y-6">
          {profile.about.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-2xl md:text-3xl leading-snug"
                  : "text-lg md:text-xl leading-relaxed font-extralight text-paper/85"
              }
            >
              {paragraph}
            </p>
          ))}
          <a
            href={profile.links.agency}
            target="_blank"
            rel="noopener"
            className="link-line inline-block text-accent pb-0.5"
          >
            Visit the DeeVoe agency site
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mt-20 md:mt-28">
        {strengths.map((item, i) => (
          <Reveal key={item.title} delay={i * 70} className="border-t border-paper pt-5">
            <p aria-hidden="true" className="label tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="text-xl font-extrabold tracking-tight mt-4">{item.title}</h3>
            <p className="text-mute leading-relaxed mt-3">{item.body}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
