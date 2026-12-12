import { Mail, MapPin, MessageCircle, Phone, Scale, Send } from 'lucide-react';
import type { ContactInfo, Service } from '../types';

interface FooterProps {
  contact: ContactInfo;
  services: Service[];
}

const NAV = [
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
];

export function Footer({ contact, services }: FooterProps) {
  const socials = [
    { href: contact.telegram, icon: Send, label: 'Телеграм' },
    { href: contact.max, icon: MessageCircle, label: 'Макс' },
    { href: `mailto:${contact.email}`, icon: Mail, label: 'Почта' },
  ].filter((s) => s.href && s.href.trim() !== '');

  return (
    <footer className="border-t border-line bg-ink-2/60 px-4 pb-8 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-jade/30 bg-gradient-to-br from-jade/25 to-jade/5">
              <Scale className="h-5 w-5 text-jade-soft" />
            </span>
            <span className="font-display text-xl font-semibold">
              Юлия <span className="text-gradient">Курилина</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sage">
            Частная юридическая практика: арбитраж, семейное право, недвижимость и банкротство.
            Балашиха и онлайн по всей России.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              const isExternal = s.href.startsWith('http');
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full border border-line text-sage transition-all duration-200 hover:scale-110 hover:border-jade/50 hover:text-jade-soft"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-ice">Навигация</h4>
          <div className="mt-4 space-y-2">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="block text-sm text-sage transition-colors hover:text-jade-soft">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-ice">Услуги</h4>
          <div className="mt-4 space-y-2">
            {services.slice(0, 5).map((service) => (
              <a key={service.id} href="#services" className="block text-sm text-sage transition-colors hover:text-jade-soft">
                {service.title}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-ice">Контакты</h4>
          <div className="mt-4 space-y-3 text-sm text-sage">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-jade" />
              {contact.phone}
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-jade" />
              {contact.email}
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-jade" />
              {contact.address}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-3 border-t border-line pt-6 text-sm text-sage sm:flex-row">
        <p>© {new Date().getFullYear()} Курилина Юлия · switchcons</p>
        <p>Сделано с уважением к праву и к вам.</p>
      </div>
    </footer>
  );
}