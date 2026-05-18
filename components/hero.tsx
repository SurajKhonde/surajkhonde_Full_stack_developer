import { profile, currentlyBuilding } from "@/lib/data";
import Avatar from "./avatar";
import { ArrowUpRight, Download, Github, Mail, MapPin } from "./icons";

export default function Hero() {
  return (
    <header id="top" className="relative pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-content px-5 sm:px-6 lg:px-10">
        {/* Avatar + meta row */}
        <div className="flex items-start gap-5 sm:gap-7 mb-8 animate-fade-in reveal-1">
          <div className="shrink-0 relative">
            <Avatar
              size={88}
              className="sm:!w-[112px] sm:!h-auto rounded-full border border-line bg-bg-card"
            />
            <span
              className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald border-2 border-bg animate-pulse"
              aria-hidden="true"
            />
          </div>

          <div className="flex-1 min-w-0 pt-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] sm:text-[10.5px] tracking-widest uppercase text-ink-faint mb-3">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={11} /> {profile.location}
              </span>
              <span className="text-ink-ghost hidden sm:inline">/</span>
              <span className="hidden sm:inline">
                {profile.yearsExperience} years shipping
              </span>
              <span className="text-ink-ghost">/</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="dot dot-live" /> Open to work
              </span>
            </div>
            <div className="text-[11px] sm:text-[12px] tracking-wider uppercase text-ink-dim sm:hidden">
              {profile.yearsExperience} years shipping
            </div>
          </div>
        </div>

        <h1
          className="display animate-rise-in reveal-2"
          style={{
            fontSize: "clamp(2.5rem, 13vw, 9rem)",
            lineHeight: "0.92",
          }}
        >
          {profile.name}
          <span className="caret align-baseline" aria-hidden="true" />
        </h1>

        <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1.5 text-[11px] sm:text-[13px] tracking-wider uppercase text-ink-dim animate-rise-in reveal-3">
          <span className="text-emerald">›</span>
          <span className="text-ink">{profile.role}</span>
          <span className="text-ink-ghost">·</span>
          <span>{profile.focus}</span>
          <span className="text-ink-ghost hidden sm:inline">·</span>
          <span className="hidden sm:inline">Node.js / TypeScript / AWS</span>
        </div>

        <p className="mt-8 sm:mt-10 max-w-prose text-[14.5px] sm:text-[16px] leading-relaxed text-ink-dim animate-rise-in reveal-4">
          {profile.tagline}
        </p>

        <div className="mt-8 sm:mt-10 animate-rise-in reveal-5">
          <div className="card max-w-prose">
            <div className="card-bar">
              <span className="dot dot-live" aria-hidden="true" />
              <span className="text-emerald-ice">{currentlyBuilding.label}</span>
              <span className="ml-auto text-ink-faint hidden sm:inline">
                live · production
              </span>
            </div>
            <a
              href={currentlyBuilding.url}
              target="_blank"
              rel="noreferrer"
              className="block p-4 sm:p-5 group"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display italic text-[26px] sm:text-[28px] text-ink leading-none">
                  {currentlyBuilding.name}
                </span>
                <span className="text-[10.5px] sm:text-[11px] tracking-wider uppercase text-ink-faint group-hover:text-emerald-ice transition-colors inline-flex items-center gap-1">
                  pilooopu.shop
                  <ArrowUpRight size={11} />
                </span>
              </div>
              <p className="mt-3 text-[12.5px] sm:text-[13px] leading-relaxed text-ink-dim">
                {currentlyBuilding.description}
              </p>
            </a>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 flex flex-wrap gap-2 animate-rise-in reveal-6">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            <Download /> Resume
          </a>
          <a href={`mailto:${profile.email}`} className="btn">
            <Mail /> Email
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
            <Github /> GitHub
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-content px-5 sm:px-6 lg:px-10 mt-16 sm:mt-20">
        <div className="accent-line" aria-hidden="true" />
      </div>
    </header>
  );
}
