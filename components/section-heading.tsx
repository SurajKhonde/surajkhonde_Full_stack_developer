type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[10.5px] tracking-widest text-ink-faint font-mono">
          {index}
        </span>
        <span className="h-px w-12 bg-line-strong" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="display text-[40px] sm:text-[52px] lg:text-[60px] mb-4">
        {title}
      </h2>
      {description && (
        <p className="max-w-prose text-[14px] text-ink-dim leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
