import { featuredProjects, clientWork } from "@/lib/data";
import ProjectCard from "./project-card";
import SectionHeading from "./section-heading";

export default function Projects() {
  return (
    <section id="work" className="py-20 lg:py-28">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow="Built solo"
          title="The work I'm proud of"
          description="Real problems. Real users. Each one solved end-to-end — from schema design to AWS deploy. Open the GitHub repos and read the code."
        />

        <div className="space-y-6">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        {/* Client work — smaller, secondary */}
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="eyebrow">Also — client production work</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <p className="text-[13px] text-ink-faint max-w-prose mb-8">
            Projects I built for clients during agency work. Less of a soul story, more of a "I shipped what was needed."
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {clientWork.map((p) => (
              <ProjectCard key={p.slug} project={p} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
