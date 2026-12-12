import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck, Star } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { MagneticButton } from './MagneticButton';
import { asset } from '../utils/asset';
import type { LawyerProfile } from '../types';

const ROTATING_WORDS = ['бизнес', 'семью', 'репутацию', 'имущество', 'ваши права'];

interface HeroProps {
  lawyer: LawyerProfile;
  tagline: string;
  onOpenModal: () => void;
}

export function Hero({ lawyer, tagline, onOpenModal }: HeroProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 140]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const [firstName, lastName] = lawyer.name.split(' ');

  return (
    <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden pb-24 pt-36">
      <div className="aurora -left-40 -top-40 h-[600px] w-[600px] bg-violet-600/20" />
      <div className="aurora -right-48 top-1/4 h-[700px] w-[700px] bg-fuchsia-500/15" style={{ animationDelay: '4s' }} />
      <div className="aurora bottom-0 left-1/3 h-[500px] w-[500px] bg-cyan-500/10" style={{ animationDelay: '8s' }} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(244,241,251,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(244,241,251,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]" />

      <div ref={ref} className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <motion.div style={{ y: yText }}>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-jade/25 bg-jade/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-jade-soft"
          >
            Частная практика · Балашиха и онлайн
          </motion.span>

          <h1 className="mt-6 font-display text-6xl font-semibold leading-[1.02] sm:text-7xl xl:text-8xl">
            <span className="line-mask">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {firstName}
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span
                className="text-gradient block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {lastName}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-lg font-medium text-jade-soft"
          >
            {lawyer.role} · стаж {lawyer.experience_years}+ лет
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 flex flex-wrap items-center gap-2 text-lg text-sage"
          >
            Я защищаю:
            <span className="inline-flex h-8 items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient font-semibold"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-lg leading-relaxed text-sage"
          >
            {tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton
              onClick={onOpenModal}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-jade to-jade-deep px-8 py-4 font-semibold text-ink shadow-[0_12px_40px_-12px_rgba(139,92,246,0.7)] transition-shadow hover:shadow-[0_20px_50px_-12px_rgba(139,92,246,0.9)]"
            >
              Бесплатная консультация
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-ice/15 px-8 py-4 font-semibold text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
            >
              Мои услуги
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-jade text-jade" />
              ))}
            </div>
            <p className="text-sm text-sage">350+ выигранных дел · 98% клиентов рекомендуют</p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yImage }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-ice/10">
            <SmartImage src={asset(lawyer.photo_url)} alt={lawyer.name} className="h-[560px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="glass absolute inset-x-6 bottom-6 rounded-2xl border border-jade/20 bg-ink/85 p-5 shadow-xl">
              <div className="flex items-center gap-4">
                <ShieldCheck className="h-8 w-8 shrink-0 text-jade-soft" />
                <div>
                  <p className="font-semibold text-ice">Конфиденциальность гарантирована</p>
                  <p className="text-xs text-sage">Всё сказанное остаётся между нами</p>
                </div>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass absolute -right-6 top-10 rounded-2xl border border-jade/30 bg-ink/90 px-5 py-4 shadow-xl"
          >
            <p className="font-display text-2xl font-semibold text-jade-soft">15+ лет</p>
            <p className="text-xs text-ice/80">непрерывной практики</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sage"
      >
        <ChevronDown />
      </motion.div>
    </section>
  );
}