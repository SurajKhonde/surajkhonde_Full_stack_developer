import { experience } from "@/lib/data";
import SectionHeading from "./section-heading";
import { ChevronRight } from "./icons";

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-bg-raised border-y border-line">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionHeading
          index="02"
          eyebrow="Where I've shipped"
          title="Experience"
          description="Three engineering roles, and the finance career that came before them. One thread runs through all of it — a quiet focus on performance, reliability, and results measured from real production."
        />

        <div className="space-y-12">
          {experience.map((exp, i) => (
            <article key={i} className="grid lg:grid-cols-[180px_1fr] gap-6 lg:gap-12">
              {/* meta column */}
              <div className="lg:sticky lg:top-20 lg:self-start">
                <div className="text-[10.5px] tracking-widest uppercase text-ink-faint mb-2">
                  {exp.dates}
                </div>
                <div className="text-[11px] tracking-wider uppercase text-ink-dim">
                  {exp.location}
                </div>
              </div>

              {/* content column */}
              <div className="border-l border-line pl-6 lg:pl-8 relative">
                {/* node dot on the line */}
                <span
                  className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-bg border border-emerald"
                  aria-hidden="true"
                />
                <h3 className="text-[18px] text-ink mb-1 font-medium">
                  {exp.role}
                  <span className="text-ink-faint"> · </span>
                  <span className="text-emerald">{exp.company}</span>
                </h3>
                <div className="text-[12px] tracking-wider uppercase text-ink-faint mb-5">
                  {exp.context}
                </div>

                <ul className="space-y-3 max-w-[68ch]">
                  {exp.wins.map((w, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-[13px] leading-relaxed text-ink-dim"
                    >
                      <ChevronRight
                        size={12}
                        className="text-emerald shrink-0 mt-1"
                      />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
