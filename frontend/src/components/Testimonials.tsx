import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  MapPin,
  Send,
  Star,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { SmartImage } from './SmartImage';
import { asset } from '../utils/asset';
import { showToast } from '../utils/toast';
import type { Testimonial } from '../types';

const SOURCE_ICONS: Record<string, LucideIcon> = {
  'Яндекс Карты': MapPin,
  'Google Maps': Globe,
  VK: Users,
  Telegram: Send,
};

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (paused || count === 0) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  if (count === 0) return null;

  const current = testimonials[index];
  const SourceIcon = SOURCE_ICONS[current.source] ?? MapPin;

  const handleSource = (item: Testimonial) => {
    showToast(`Открываю источник отзыва: ${item.source}...`);
    window.setTimeout(() => {
      window.open(item.source_url, '_blank', 'noopener');
    }, 900);
  };

  return (
    <section id="testimonials" className="bg-ink-2/40 px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Отзывы"
        title="Клиенты говорят"
        accent="вместо меня"
        subtitle="Реальные отзывы с публичных площадок. Нажмите «Источник отзыва», чтобы убедиться."
      />

      <Reveal className="mx-auto mt-16 max-w-4xl">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="glass rounded-[2rem] border border-line p-8 sm:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45 }}
            >
              {/* Шапка отзыва как на площадке */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <SmartImage
                    src={asset(current.avatar_url)}
                    alt={current.client_name}
                    fallbackText={current.client_name.charAt(0)}
                    className="h-12 w-12 rounded-full border border-jade/30 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-ice">{current.client_name}</p>
                    <p className="flex items-center gap-1.5 text-xs text-sage">
                      <BadgeCheck className="h-3.5 w-3.5 text-jade-soft" />
                      Подтверждённый отзыв · {current.date_label}
                    </p>
                  </div>
                </div>
                <span className="flex items-center gap-2 rounded-full border border-jade/25 bg-jade/10 px-3 py-1.5 text-xs font-medium text-jade-soft">
                  <SourceIcon className="h-3.5 w-3.5" />
                  {current.source}
                </span>
              </div>

              <div className="mt-5 flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className={i < current.rating ? 'h-4 w-4 fill-jade text-jade' : 'h-4 w-4 text-line'}
                  />
                ))}
              </div>

              <blockquote className="mt-4 font-display text-xl italic leading-relaxed text-ice/90 sm:text-2xl">
                «{current.text}»
              </blockquote>

              {current.reply && (
                <div className="mt-6 rounded-2xl border border-line bg-ink/60 p-5 sm:ml-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-jade/20 font-display text-sm font-semibold text-jade-soft">
                      Ю
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ice">Юлия Курилина</p>
                      <p className="text-xs text-sage">ответ владельца практики</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{current.reply}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="rounded-full border border-line px-3 py-1 text-xs text-sage">
                  {current.case_type}
                </span>
                <button
                  onClick={() => handleSource(current)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-jade-soft transition-colors hover:text-ice"
                >
                  Источник отзыва
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Отзыв ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-jade' : 'w-2 bg-ice/20 hover:bg-ice/40'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIndex((index - 1 + count) % count)}
                className="glass flex h-11 w-11 items-center justify-center rounded-full border border-line text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIndex((index + 1) % count)}
                className="glass flex h-11 w-11 items-center justify-center rounded-full border border-line text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}