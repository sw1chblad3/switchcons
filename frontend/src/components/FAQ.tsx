import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Mail, MapPin, MessageCircle, Phone, Plus, Send } from 'lucide-react';
import { Reveal } from './Reveal';
import type { ContactInfo, FAQItem } from '../types';

interface FAQProps {
  faq: FAQItem[];
  contact: ContactInfo;
  onOpenModal: () => void;
}

export function FAQ({ faq, contact, onOpenModal }: FAQProps) {
  const [openId, setOpenId] = useState<number | null>(1);

  const socials = [
    { href: contact.telegram, icon: Send, label: 'Телеграм' },
    { href: contact.max, icon: MessageCircle, label: 'Макс' },
  ].filter((s) => s.href && s.href.trim() !== '');

  return (
    <section id="faq" className="bg-ink-2/40 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-jade">FAQ</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Отвечаю <span className="text-gradient">честно</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-sage">
            Не нашли свой вопрос? Напишите в мессенджер или позвоните — отвечу в течение рабочего дня.
          </p>

          <div className="glass mt-8 space-y-4 rounded-3xl border border-line p-6">
            <div className="flex items-center gap-3 text-sm text-sage">
              <Phone className="h-4 w-4 shrink-0 text-jade" />
              {contact.phone}
            </div>
            <div className="flex items-center gap-3 text-sm text-sage">
              <Mail className="h-4 w-4 shrink-0 text-jade" />
              {contact.email}
            </div>
            <div className="flex items-center gap-3 text-sm text-sage">
              <MapPin className="h-4 w-4 shrink-0 text-jade" />
              {contact.address}
            </div>
            <div className="flex items-center gap-3 text-sm text-sage">
              <Clock className="h-4 w-4 shrink-0 text-jade" />
              {contact.hours}
            </div>

            {socials.length > 0 && (
              <div className="flex gap-3 pt-2">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-sage transition-all duration-200 hover:scale-110 hover:border-jade/50 hover:text-jade-soft"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}

            <button
              onClick={onOpenModal}
              className="w-full rounded-xl bg-gradient-to-r from-jade to-jade-deep py-3 font-semibold text-ink transition-all hover:brightness-110"
            >
              Задать свой вопрос
            </button>
          </div>
        </Reveal>

        <div className="space-y-4">
          {faq.map((item, i) => {
            const isOpen = openId === item.id;

            return (
              <Reveal key={item.id} delay={i * 0.06}>
                <div className="glass overflow-hidden rounded-2xl border border-line">
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-ice">{item.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-jade/30 text-jade-soft transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                      >
                        <p className="px-6 pb-6 leading-relaxed text-sage">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}