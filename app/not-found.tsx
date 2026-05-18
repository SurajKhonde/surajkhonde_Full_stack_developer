import Link from "next/link";
import { ArrowUpRight, Github, Mail } from "@/components/icons";
import { profile } from "@/lib/data";

export const metadata = {
  title: "404 — route not found",
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-5 sm:px-6 lg:px-10 py-20">
      <div className="w-full max-w-2xl mx-auto">
        <div className="card overflow-hidden">
          {/* terminal header */}
          <div className="card-bar">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-coral/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald/70" />
            </span>
            <span className="ml-2">~/surajkhonde — zsh — 80×24</span>
            <span className="ml-auto text-coral">exit code 404</span>
          </div>

          {/* terminal body */}
          <div className="p-6 sm:p-8 font-mono text-[12.5px] sm:text-[13.5px] leading-relaxed">
            <div className="space-y-2 text-ink-dim">
              <p>
                <span className="text-emerald">suraj@portfolio</span>
                <span className="text-ink-faint">:</span>
                <span className="text-emerald-ice">~</span>
                <span className="text-ink-faint">$ </span>
                <span className="text-ink">cd ./that-page</span>
              </p>
              <p>
                <span className="text-coral">cd:</span> no such file or directory:{" "}
                <span className="text-ink">./that-page</span>
              </p>

              <p className="pt-3">
                <span className="text-emerald">suraj@portfolio</span>
                <span className="text-ink-faint">:</span>
                <span className="text-emerald-ice">~</span>
                <span className="text-ink-faint">$ </span>
                <span className="text-ink">ls -la</span>
              </p>

              <div className="grid grid-cols-[auto_1fr] gap-x-4 text-[12px] sm:text-[12.5px] pl-1 pt-1">
                <code className="text-ink-faint">drwxr-xr-x</code>
                <Link href="/#top" className="text-emerald hover:underline">
                  /
                  <span className="text-ink-faint"> — home</span>
                </Link>
                <code className="text-ink-faint">drwxr-xr-x</code>
                <Link href="/#work" className="text-emerald hover:underline">
                  /work
                  <span className="text-ink-faint"> — projects</span>
                </Link>
                <code className="text-ink-faint">drwxr-xr-x</code>
                <Link href="/#experience" className="text-emerald hover:underline">
                  /experience
                  <span className="text-ink-faint"> — work history</span>
                </Link>
                <code className="text-ink-faint">drwxr-xr-x</code>
                <Link href="/#skills" className="text-emerald hover:underline">
                  /skills
                  <span className="text-ink-faint"> — the stack</span>
                </Link>
                <code className="text-ink-faint">drwxr-xr-x</code>
                <Link href="/#writing" className="text-emerald hover:underline">
                  /writing
                  <span className="text-ink-faint"> — notes</span>
                </Link>
                <code className="text-ink-faint">drwxr-xr-x</code>
                <Link href="/#contact" className="text-emerald hover:underline">
                  /contact
                  <span className="text-ink-faint"> — say hi</span>
                </Link>
              </div>

              <p className="pt-4">
                <span className="text-emerald">suraj@portfolio</span>
                <span className="text-ink-faint">:</span>
                <span className="text-emerald-ice">~</span>
                <span className="text-ink-faint">$ </span>
                <span className="text-ink">echo "the page you wanted doesn't exist."</span>
              </p>
              <p className="pl-1">the page you wanted doesn't exist.</p>

              <p className="pt-2">
                <span className="text-emerald">suraj@portfolio</span>
                <span className="text-ink-faint">:</span>
                <span className="text-emerald-ice">~</span>
                <span className="text-ink-faint">$ </span>
                <span className="caret align-baseline" aria-hidden="true" />
              </p>
            </div>
          </div>
        </div>

        {/* the 404 itself, large */}
        <div className="mt-12 text-center">
          <div className="font-display italic text-[80px] sm:text-[120px] leading-none text-emerald">
            404
          </div>
          <p className="mt-4 text-[13px] text-ink-dim max-w-md mx-auto">
            Maybe a typo. Maybe an old link. Either way — head back to the home
            page, or reach out if you think something's actually broken.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <Link href="/" className="btn btn-primary">
            <ArrowUpRight /> Back home
          </Link>
          <a href={`mailto:${profile.email}`} className="btn">
            <Mail /> Email me
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn">
            <Github /> GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
