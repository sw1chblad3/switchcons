import { motion } from 'framer-motion';
import { BadgeCheck, HeartHandshake, MessageCircle, Quote, ShieldCheck, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';
import { asset } from '../utils/asset';
import type { LawyerProfile } from '../types';

const PRINCIPLE_ICONS: LucideIcon[] = [HeartHandshake, ShieldCheck, MessageCircle];

interface AboutLawyerProps {
  lawyer: LawyerProfile;
}

export function AboutLawyer({ lawyer }: AboutLawyerProps) {
  return (
    <section id="about" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="aurora -left-32 top-20 h-[420px] w-[420px] bg-violet-600/15" />
      <div className="aurora -right-32 bottom-20 h-[420px] w-[420px] bg-fuchsia-500/10" style={{ animationDelay: '5s' }} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-ice/10 shadow-2xl">
              <SmartImage
                src={asset(lawyer.photo_url)}
                alt={lawyer.name}
                className="animate-kenburns h-[560px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -left-4 top-14 flex items-center gap-3 rounded-2xl border border-jade/30 bg-ink/90 px-4 py-3 shadow-xl sm:-left-8"
            >
              <Trophy className="h-6 w-6 text-jade-soft" />
              <div>
                <p className="text-sm font-semibold text-ice">350+ дел выиграно</p>
                <p className="text-xs text-sage">в судах Москвы и области</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="glass absolute -right-4 bottom-16 flex items-center gap-3 rounded-2xl border border-jade/30 bg-ink/90 px-4 py-3 shadow-xl sm:-right-8"
            >
              <BadgeCheck className="h-6 w-6 text-jade-soft" />
              <div>
                <p className="text-sm font-semibold text-ice">100% конфиденциально</p>
                <p className="text-xs text-sage">адвокатская тайна по закону</p>
              </div>
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-jade">Обо мне</span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {lawyer.name.split(' ')[0]} <span className="text-gradient">{lawyer.name.split(' ')[1]}</span>
            </h2>
            <p className="mt-3 text-lg font-medium text-jade-soft">{lawyer.role}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 leading-relaxed text-sage">
              {lawyer.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {lawyer.achievements.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-ice/85">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-jade-soft" />
                  {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <blockquote className="mt-8 border-l-2 border-jade pl-6">
              <Quote className="mb-2 h-6 w-6 text-jade/50" />
              <p className="font-display text-2xl italic leading-snug text-ice">{lawyer.quote}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>

      <div className="relative mx-auto mt-24 grid max-w-7xl gap-6 md:grid-cols-3">
        {lawyer.principles.map((principle, i) => {
          const Icon = PRINCIPLE_ICONS[i] ?? ShieldCheck;

          return (
            <Reveal key={principle.slice(0, 24)} delay={i * 0.1}>
              <div className="glass h-full rounded-3xl border border-line p-8 transition-colors duration-300 hover:border-jade/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-jade/25 bg-jade/10">
                  <Icon className="h-6 w-6 text-jade-soft" />
                </span>
                <p className="mt-5 leading-relaxed text-ice/85">{principle}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}