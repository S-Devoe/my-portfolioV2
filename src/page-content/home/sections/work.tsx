import Image from "next/image";
import Reveal from "@/components/reveal";
import Section from "@/components/section";
import { work } from "@/data/profile";

export default function WorkSection({ index }: { index: string }) {
  return (
    <Section id="work" index={index} label="Selected work" title="Products I have helped build and ship.">
      <ol>
        {work.map((item, i) => (
          <li key={item.slug}>
            <Reveal delay={(i % 3) * 60}>
              <a
                href={item.caseStudy}
                target="_blank"
                rel="noopener"
                className="group grid md:grid-cols-12 gap-x-6 gap-y-5 py-9 md:py-11 border-t border-line items-start transition-colors duration-500 hover:bg-panel md:-mx-6 md:px-6"
              >
                <div aria-hidden="true" className="md:col-span-1 label pt-2 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <div className="md:col-span-4 flex items-center gap-5">
                  <div className="shrink-0 h-14 min-w-14 max-w-32 bg-paper rounded-xl p-2.5 flex items-center justify-center">
                    <Image
                      src={item.logo.src}
                      alt=""
                      width={item.logo.width}
                      height={item.logo.height}
                      sizes="128px"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-none transition-colors duration-300 group-hover:text-accent">
                      {item.name}
                    </h3>
                    <p className="label mt-2.5">{item.kind}</p>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <p className="text-lg leading-relaxed font-extralight text-paper/85">{item.summary}</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-4 font-mono text-xs text-mute">
                    {item.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  {item.partner && (
                    <p className="text-sm text-mute mt-3">In partnership with {item.partner}</p>
                  )}
                </div>

                <div className="md:col-span-2 flex md:flex-col md:items-end justify-between gap-3 md:text-right">
                  <div>
                    <p className="text-sm">{item.role}</p>
                    <p className="label mt-1.5">{item.period}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm text-mute transition-colors duration-300 group-hover:text-paper">
                    <span>
                      Case study
                      <span className="sr-only">
                        : {item.name} (opens in a new tab)
                      </span>
                    </span>
                    <svg
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </span>
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className="border-t border-line" />
    </Section>
  );
}
