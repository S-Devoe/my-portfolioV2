import ContactForm from "@/components/contact-form";
import Reveal from "@/components/reveal";
import { profile } from "@/data/profile";

const links = [
  ...(profile.links.linkedin ? [{ label: "LinkedIn", href: profile.links.linkedin }] : []),
  { label: "GitHub", href: profile.links.github },
  { label: "X (Twitter)", href: profile.links.x },
  { label: "DeeVoe agency", href: profile.links.agency },
];

export default function ContactSection({ index }: { index: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 md:px-10 py-24 md:py-36 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="label">
            <span className="text-accent">{index}</span> / Contact
          </p>
          <h2 id="contact-title" className="mt-8 font-extrabold tracking-[-0.045em] leading-[0.92] text-[clamp(2.8rem,10vw,9rem)]">
            Looking for
            <br />
            an engineer<span className="text-accent">?</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="grid md:grid-cols-12 gap-14 md:gap-6 mt-12 md:mt-20">
          <div className="md:col-span-5">
            <p className="text-xl md:text-2xl font-extralight leading-snug text-paper/85">
              I am open to full-time and contract roles in backend, full-stack and technical lead
              positions. Tell me about the role and I will reply within a day.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="link-line inline-block mt-8 text-2xl md:text-3xl font-extrabold tracking-tight pb-1 hover:text-accent transition-colors duration-300"
            >
              {profile.email}
            </a>

            <ul className="mt-12 space-y-3 max-w-sm">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener me"
                    className="group flex items-center justify-between border-b border-line pb-3 text-lg transition-colors duration-300 hover:border-paper"
                  >
                    <span>
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <svg
                      className="w-4 h-4 text-mute transition-all duration-300 group-hover:text-paper group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
