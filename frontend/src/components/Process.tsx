import { motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import type { ProcessStep } from '../types';

interface ProcessProps {
  steps: ProcessStep[];
}

export function Process({ steps }: ProcessProps) {
  return (
    <section id="process" className="bg-ink-2/40 px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Как мы работаем"
        title="Прозрачный путь"
        accent="до результата"
        subtitle="Никакой магии: понятные этапы, фиксированные сроки и еженедельные отчёты о статусе дела."
      />

      <div className="relative mx-auto mt-16 max-w-7xl">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-gradient-to-r from-jade/60 via-jade/30 to-transparent lg:block"
        />
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.12}>
              <div className="relative">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-jade/30 bg-ink font-display text-xl text-jade-soft">
                  0{i + 1}
                </span>
                <span className="mt-4 inline-block rounded-full border border-line px-3 py-1 text-xs text-sage">
                  {step.duration}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}