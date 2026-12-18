import { profile } from "@/data/profile";

export default function SiteFooter() {
  return (
    <footer className="px-6 md:px-10 pb-10">
      <div className="max-w-6xl mx-auto pt-6 border-t border-line flex flex-wrap justify-between gap-3 label">
        <p>
          <small className="text-[length:inherit]">
            &copy; {new Date().getFullYear()} {profile.name}
          </small>
        </p>
        <p>{profile.location}</p>
        <a href="#top" className="hover:text-paper transition-colors duration-300">
          Back to top
        </a>
      </div>
    </footer>
  );
}
