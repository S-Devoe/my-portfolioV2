import Reveal from "@/components/reveal";
import Section from "@/components/section";
import { stack } from "@/data/profile";

export default function Skills({ index }: { index: string }) {
  return (
    <Section id="stack" index={index} label="Stack" title="The tools I reach for.">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-14">
        {stack.map((group, i) => (
          <Reveal key={group.group} delay={i * 70}>
            <h3 className="label pb-4 border-b border-line">{group.group}</h3>
            <ul className="mt-5 space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="text-xl tracking-tight leading-snug">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
