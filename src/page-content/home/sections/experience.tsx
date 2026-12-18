import Reveal from "@/components/reveal";
import Section from "@/components/section";
import { experience } from "@/data/profile";

export default function ExperienceSection({ index }: { index: string }) {
  return (
    <Section id="experience" index={index} label="Experience" title="Where I have worked.">
      <ol>
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`}>
            <Reveal
              delay={(i % 3) * 60}
              className="grid md:grid-cols-12 gap-x-6 gap-y-4 py-9 md:py-11 border-t border-line"
            >
              <div className="md:col-span-3">
                <p className="label tabular-nums">{job.period}</p>
                <p className="text-sm text-mute mt-2">{job.type}</p>
              </div>

              <div className="md:col-span-4">
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
                  {job.title}
                </h3>
                <p className="mt-2 text-lg">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener" className="link-line text-accent pb-0.5">
                      {job.company}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-accent">{job.company}</span>
                  )}
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="text-lg leading-relaxed font-extralight text-paper/85">{job.summary}</p>
                {job.highlights && job.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-mute leading-relaxed">
                        <span aria-hidden="true" className="mt-2.5 w-1 h-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className="border-t border-line" />
    </Section>
  );
}
