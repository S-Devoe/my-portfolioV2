import Reveal from "./reveal";

/** A numbered page section with a consistent header. */
export default function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-6 md:px-10 py-24 md:py-36 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal className="grid md:grid-cols-12 gap-6 mb-14 md:mb-20">
          <p className="label md:col-span-3 pt-2">
            <span className="text-accent">{index}</span> / {label}
          </p>
          <h2 id={`${id}-title`} className="md:col-span-9 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.02]">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
