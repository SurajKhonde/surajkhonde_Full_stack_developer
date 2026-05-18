import { profile } from "@/lib/data";
import SectionHeading from "./section-heading";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Medium,
  Phone,
} from "./icons";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: "Phone / WhatsApp",
    value: profile.phone,
    href: `https://wa.me/917348887772`,
    Icon: Phone,
  },
  {
    label: "GitHub",
    value: "SurajKhonde",
    href: profile.github,
    Icon: Github,
  },
  {
    label: "LinkedIn",
    value: "surajrkhonde",
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: "Medium",
    value: "@surajrkhonde",
    href: profile.medium,
    Icon: Medium,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32 relative">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Let's talk"
          title="Get in touch"
          description="I'm open to senior backend / full-stack roles, contract work, and interesting builds. I reply to every message — usually within a day."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {channels.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="card block p-5 group hover:border-emerald/40"
            >
              <div className="flex items-start gap-3">
                <Icon size={16} className="text-emerald shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] tracking-widest uppercase text-ink-faint mb-1">
                    {label}
                  </div>
                  <div className="text-[13px] text-ink truncate">{value}</div>
                </div>
                <ArrowUpRight
                  size={13}
                  className="text-ink-faint group-hover:text-emerald transition-colors shrink-0"
                />
              </div>
            </a>
          ))}
        </div>

        {/* big closing line */}
        <div className="mt-20 lg:mt-28 text-center">
          <p className="font-display italic text-[36px] sm:text-[48px] lg:text-[64px] text-ink leading-tight">
            Let's build something <span className="text-emerald">that ships.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
