import { skills } from "@/lib/data";
import SectionHeading from "./section-heading";

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow="The toolbox"
          title="Stack"
          description="What I reach for when shipping. Not a checklist — these are the ones I've actually used to solve real production problems."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((s) => (
            <div key={s.group} className="card p-5">
              <div className="eyebrow mb-4">{s.group}</div>
              <ul className="space-y-1.5">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="text-[13px] text-ink-dim flex items-baseline gap-2"
                  >
                    <span className="text-emerald text-[10px]">●</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
