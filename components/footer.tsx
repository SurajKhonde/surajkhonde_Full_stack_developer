import { profile } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line py-8 bg-bg">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[10.5px] tracking-wider uppercase text-ink-faint">
          <div className="flex items-center gap-2">
            <span className="dot dot-live" aria-hidden="true" />
            <span>All systems operational</span>
          </div>
          <div className="flex items-center gap-3">
            <span>© {year} {profile.name}</span>
            <span className="text-ink-ghost">·</span>
            <span>Built with Next.js</span>
            <span className="text-ink-ghost">·</span>
            <span>Deployed on Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
