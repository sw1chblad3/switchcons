import { ArrowRight, Check, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';
import { asset } from '../utils/asset';
import type { ContactInfo } from '../types';

const CTA_IMAGE = 'images/backgrounds/dJQSFJI.jpg';

const TRUST_CHIPS = [
  'Первая консультация — бесплатно',
  'Договор и чек до начала работы',
  'Отвечаю в течение 15 минут',
];

interface CTAProps {
  contact: ContactInfo;
  onOpenModal: () => void;
}

export function CTA({ contact, onOpenModal }: CTAProps) {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-jade/20">
          <SmartImage src={asset(CTA_IMAGE)} alt="Работа с клиентом" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
          <div className="relative max-w-2xl px-8 py-20 sm:px-16 lg:px-24">
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Обсудим вашу задачу <span className="text-gradient italic">сегодня</span>?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-sage">
              Первая консультация бесплатна и ни к чему не обязывает. Вы получите честную оценку
              перспектив и план действий — даже если решите не работать со мной.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {TRUST_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="glass inline-flex items-center gap-2 rounded-full border border-jade/20 bg-ink/70 px-4 py-2 text-sm text-sage"
                >
                  <Check className="h-4 w-4 text-jade-soft" />
                  {chip}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={onOpenModal}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-jade to-jade-deep px-8 py-4 font-semibold text-ink shadow-[0_12px_40px_-12px_rgba(139,92,246,0.7)] transition-all hover:-translate-y-0.5"
              >
                Оставить заявку
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                className="glass inline-flex items-center justify-center gap-3 rounded-full border border-ice/15 bg-ink/70 px-8 py-4 font-semibold text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
              >
                <Phone className="h-5 w-5 text-jade" />
                {contact.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}