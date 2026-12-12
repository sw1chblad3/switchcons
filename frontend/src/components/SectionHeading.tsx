import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, accent, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.3em] text-jade">{eyebrow}</span>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
        {title} {accent ? <span className="text-gradient italic">{accent}</span> : null}
      </h2>
      {subtitle ? <p className="mt-4 text-lg leading-relaxed text-sage">{subtitle}</p> : null}
    </Reveal>
  );
}