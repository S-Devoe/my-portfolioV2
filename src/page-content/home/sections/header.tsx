"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { experience } from "@/data/profile";

const links = [
  { id: "work", label: "Work" },
  ...(experience.length ? [{ id: "experience", label: "Experience" }] : []),
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
];

export default function HeaderSection() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const sections = [...links.map((l) => l.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 px-6 md:px-10 transition-[transform,background-color,border-color] duration-500 border-b",
        hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
        scrolled || menuOpen ? "bg-ink/90 backdrop-blur-md border-line" : "bg-transparent border-transparent",
      )}
    >
      <nav className="max-w-6xl mx-auto" aria-label="Main">
        <div className="h-[72px] flex items-center justify-between">
          <a href="#top" className="text-lg font-extrabold tracking-tighter" aria-label="Deevoe, back to top">
            DEEVOE<span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-4 md:gap-8">
            <ul className="hidden sm:flex items-center gap-8">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cn(
                      "label !text-[0.72rem] transition-colors duration-300 hover:!text-paper",
                      active === link.id && "!text-paper",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              aria-current={active === "contact" ? "location" : undefined}
              className="inline-flex items-center border border-line rounded-full px-4 py-2 text-sm transition-colors duration-300 hover:bg-paper hover:text-ink hover:border-paper"
            >
              Contact
            </a>

            <button
              type="button"
              className="sm:hidden w-10 h-10 -mr-2 flex flex-col items-center justify-center gap-1.5"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "block w-6 h-px bg-paper transition-transform duration-300",
                  menuOpen && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "block w-6 h-px bg-paper transition-transform duration-300",
                  menuOpen && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>

        <ul id="mobile-menu" hidden={!menuOpen} className="sm:hidden pb-6 border-t border-line">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
                className="block py-4 text-2xl font-extrabold tracking-tight border-b border-line"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
