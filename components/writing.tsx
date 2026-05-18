import { writing } from "@/lib/data";
import SectionHeading from "./section-heading";
import { ArrowUpRight, PenLine } from "./icons";

export default function Writing() {
  return (
    <section
      id="writing"
      className="py-20 lg:py-28 bg-bg-raised border-y border-line"
    >
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="Notes from production"
          title="Writing"
          description={writing.intro}
        />

        <div className="space-y-3 mb-8">
          {writing.posts.map((post) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="card block p-6 group hover:border-emerald/40 transition-colors"
            >
              <div className="flex flex-wrap items-start gap-4">
                <PenLine
                  size={16}
                  className="text-emerald shrink-0 mt-1"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] tracking-widest uppercase text-ink-faint">
                      {post.tag}
                    </span>
                  </div>
                  <h3 className="text-[18px] sm:text-[20px] text-ink leading-snug font-medium mb-2 group-hover:text-emerald-mist transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[13px] text-ink-dim leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-ink-faint group-hover:text-emerald transition-colors shrink-0"
                />
              </div>
            </a>
          ))}
        </div>

        <a
          href={writing.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-[11.5px] tracking-wider uppercase text-ink-dim hover:text-emerald transition-colors"
        >
          Read more on Medium
          <ArrowUpRight size={12} />
        </a>
      </div>
    </section>
  );
}
