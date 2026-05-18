import Link from "next/link";
import Avatar from "./avatar";
import { profile, currentlyBuilding } from "@/lib/data";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto max-w-content px-5 sm:px-6 lg:px-10 h-12 flex items-center gap-4 sm:gap-6">
        <Link
          href="#top"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Top of page"
        >
          <span className="overflow-hidden rounded-full w-7 h-7 ring-1 ring-line group-hover:ring-emerald/40 transition-all bg-bg-card">
            <Avatar size={28} />
          </span>
          <span className="text-[11.5px] tracking-wider uppercase text-ink hidden sm:inline">
            {profile.name}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-5 text-[11px] tracking-wider uppercase text-ink-dim ml-auto mr-auto">
          <a href="#work" className="hover:text-ink">Work</a>
          <a href="#experience" className="hover:text-ink">Experience</a>
          <a href="#skills" className="hover:text-ink">Skills</a>
          <a href="#writing" className="hover:text-ink">Writing</a>
          <a href="#contact" className="hover:text-ink">Contact</a>
        </div>

        <a
          href={currentlyBuilding.url}
          target="_blank"
          rel="noreferrer"
          className="ml-auto md:ml-0 flex items-center gap-2 text-[10.5px] tracking-wider uppercase text-emerald-ice hover:text-emerald transition-colors group"
        >
          <span className="dot dot-live" aria-hidden="true" />
          <span className="hidden sm:inline">Shipping</span>
          <span className="hidden sm:inline text-ink-faint group-hover:text-ink-dim">·</span>
          <span>{currentlyBuilding.name}</span>
        </a>
      </div>
    </nav>
  );
}
