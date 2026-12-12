import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import type { ContactInfo } from '../types';

const MAP_SRC =
  'https://yandex.ru/map-widget/v1/?text=%D0%91%D0%B0%D0%BB%D0%B0%D1%88%D0%B8%D1%85%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%97%D0%B0%D1%80%D0%B5%D1%87%D0%BD%D0%B0%D1%8F%2C%2032&z=17';

interface MapSectionProps {
  contact: ContactInfo;
  onOpenModal: () => void;
}

export function MapSection({ contact, onOpenModal }: MapSectionProps) {
  const socials = [
    { href: contact.telegram, icon: Send, label: 'Телеграм', color: 'hover:border-sky-400/60 hover:text-sky-300' },
    { href: contact.max, icon: MessageCircle, label: 'Макс', color: 'hover:border-violet-400/60 hover:text-violet-300' },
  ].filter((s) => s.href && s.href.trim() !== '');

  return (
    <section id="contacts" className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Контакты"
        title="Приходите на встречу"
        accent="или напишите"
        subtitle="Офис в Балашихе на улице Заречной, 32. Карта ниже построит маршрут за вас."
      />

      <div className="mx-auto mt-16 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="glass flex h-full flex-col justify-between rounded-3xl border border-line p-8">
            <div className="space-y-5">
              <a
                href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-4 text-ice transition-colors hover:text-jade-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-jade/25 bg-jade/10">
                  <Phone className="h-5 w-5 text-jade-soft" />
                </span>
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 text-ice transition-colors hover:text-jade-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-jade/25 bg-jade/10">
                  <Mail className="h-5 w-5 text-jade-soft" />
                </span>
                {contact.email}
              </a>
              <div className="flex items-center gap-4 text-ice">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-jade/25 bg-jade/10">
                  <MapPin className="h-5 w-5 text-jade-soft" />
                </span>
                {contact.address}
              </div>
              <div className="flex items-center gap-4 text-ice">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-jade/25 bg-jade/10">
                  <Clock className="h-5 w-5 text-jade-soft" />
                </span>
                {contact.hours}
              </div>
            </div>

            <div>
              {socials.length > 0 && (
                <div className="mb-6 flex gap-3">
                  {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className={`flex h-12 w-12 items-center justify-center rounded-full border border-line text-sage transition-all duration-200 hover:scale-110 ${s.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              )}
              <button
                onClick={onOpenModal}
                className="w-full rounded-xl bg-gradient-to-r from-jade to-jade-deep py-4 font-semibold text-ink transition-all hover:brightness-110"
              >
                Записаться на консультацию
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="h-full min-h-[420px] overflow-hidden rounded-3xl border border-line">
            <iframe
              src={MAP_SRC}
              title="Карта: Балашиха, ул. Заречная, 32"
              className="h-full min-h-[420px] w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}