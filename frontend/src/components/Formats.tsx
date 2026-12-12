import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, Check, Home, Video } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import type { ConsultFormat } from '../types';

const ICONS: Record<string, LucideIcon> = { Video, Building2, Home };

interface FormatsProps {
  formats: ConsultFormat[];
  onOpenModal: () => void;
}

export function Formats({ formats, onOpenModal }: FormatsProps) {
  const [activeId, setActiveId] = useState(formats[0]?.id ?? 0);
  const active = formats.find((format) => format.id === activeId) ?? formats[0];

  if (!active) return null;

  const ActiveIcon = ICONS[active.icon] ?? Video;

  return (
    <section className="bg-ink-2/40 px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Форматы работы"
        title="Выберите, как вам"
        accent="удобнее"
        subtitle="Онлайн из любой точки России, встреча в офисе в Балашихе или выезд к вам."
      />

      <Reveal className="mx-auto mt-12 max-w-4xl">
        <div className="glass flex flex-wrap justify-center gap-2 rounded-full border border-line p-2">
          {formats.map((format) => (
            <button
              key={format.id}
              onClick={() => setActiveId(format.id)}
              className={`relative rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                format.id === activeId ? 'text-ink' : 'text-sage hover:text-ice'
              }`}
            >
              {format.id === activeId && (
                <motion.span
                  layoutId="format-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-jade to-jade-deep"
                  transition={{ type: 'spring', damping: 26, stiffness: 300 }}
                />
              )}
              <span className="relative z-10">{format.title}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-10 max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="glass rounded-[2rem] border border-line p-8 sm:p-12"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-jade/25 bg-jade/10">
                <ActiveIcon className="h-9 w-9 text-jade-soft" />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-3xl font-semibold">{active.title}</h3>
                <p className="mt-1 text-sage">{active.subtitle}</p>
                <ul className="mt-5 space-y-2">
                  {active.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-sm text-ice/85">
                      <Check className="h-4 w-4 shrink-0 text-jade" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={onOpenModal}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-jade to-jade-deep px-7 py-3.5 font-semibold text-ink transition-all hover:-translate-y-0.5"
              >
                Записаться
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </section>
  );
}