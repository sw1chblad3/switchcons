import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Mail, Menu, MessageCircle, Phone, Scale, Send, X } from 'lucide-react';
import type { ContactInfo } from '../types';

interface NavbarProps {
  onOpenModal: () => void;
  contact: ContactInfo;
}

const LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
];

export function Navbar({ onOpenModal, contact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const socials = [
    { href: contact.telegram, icon: Send, label: 'Телеграм' },
    { href: contact.max, icon: MessageCircle, label: 'Макс' },
    { href: `mailto:${contact.email}`, icon: Mail, label: 'Почта' },
  ].filter((s) => s.href && s.href.trim() !== '');

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-0.5 origin-left bg-gradient-to-r from-jade-deep via-jade to-jade-soft"
      />
      <div
        className={`transition-all duration-500 ${
          scrolled ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-jade/30 bg-gradient-to-br from-jade/25 to-jade/5">
              <Scale className="h-5 w-5 text-jade-soft" />
            </span>
            <span className="font-display text-lg font-semibold tracking-wide sm:text-xl">
              Юлия <span className="text-gradient">Курилина</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-sage transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-jade after:transition-all after:duration-300 hover:text-ice hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <div className="flex items-center gap-2">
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
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-sage transition-all duration-200 hover:scale-110 hover:border-jade/50 hover:text-jade-soft"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <a
              href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center gap-2 text-sm text-sage transition-colors hover:text-ice"
            >
              <Phone className="h-4 w-4 text-jade" />
              {contact.phone}
            </a>
            <button
              onClick={onOpenModal}
              className="rounded-full bg-gradient-to-r from-jade to-jade-deep px-6 py-2.5 text-sm font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(139,92,246,0.7)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(139,92,246,0.9)]"
            >
              Консультация
            </button>
          </div>

          <button onClick={() => setOpen(!open)} className="p-2 text-ice lg:hidden">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-center gap-2 px-8">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="py-3 font-display text-3xl text-ice transition-colors hover:text-jade-soft"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-6 flex gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  const isExternal = s.href.startsWith('http');
                  return (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-sage transition-colors hover:border-jade/50 hover:text-jade-soft"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.a>
                  );
                })}
              </div>
              <motion.button
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => {
                  setOpen(false);
                  onOpenModal();
                }}
                className="mt-4 rounded-full bg-gradient-to-r from-jade to-jade-deep px-8 py-4 font-semibold text-ink"
              >
                Получить консультацию
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}