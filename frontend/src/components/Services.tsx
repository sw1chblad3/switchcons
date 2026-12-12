import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, Calculator, Check, FileText, HeartHandshake, Scale, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import type { Service } from '../types';

const ICONS: Record<string, LucideIcon> = {
  Scale,
  Building2,
  Calculator,
  ShieldCheck,
  HeartHandshake,
  FileText,
};

interface ServicesProps {
  services: Service[];
  onConsult: (serviceId: number) => void;
}

export function Services({ services, onConsult }: ServicesProps) {
  return (
    <section id="services" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Практики"
        title="Услуги, которые"
        accent="решают исход дела"
        subtitle="Шесть ключевых практик фирмы. В каждой — команда с судебной статистикой, а не общие обещания."
      />

      <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = ICONS[service.icon] ?? Scale;

          return (
            <Reveal key={service.id} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                }}
                className="spotlight glass group flex h-full flex-col rounded-3xl border border-line p-8 transition-colors duration-300 hover:border-jade/40"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-jade/25 bg-jade/10">
                    <Icon className="h-6 w-6 text-jade-soft" />
                  </span>
                  <span className="font-display text-5xl text-ice/10">0{index + 1}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-sage">{service.description}</p>

                <ul className="mt-5 space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-ice/80">
                      <Check className="h-4 w-4 shrink-0 text-jade" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between border-t border-line pt-5">
                    <span className="text-sm text-sage">
                      от{' '}
                      <span className="text-xl font-bold text-jade-soft">
                        {service.price_from.toLocaleString('ru-RU')} ₽
                      </span>
                    </span>
                    <button
                      onClick={() => onConsult(service.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ice transition-colors hover:text-jade-soft"
                    >
                      Обсудить
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}