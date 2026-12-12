import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { SmartImage } from './SmartImage';
import { asset } from '../utils/asset';
import type { GalleryItem } from '../types';

interface GalleryProps {
  items: GalleryItem[];
}

export function Gallery({ items }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((current) => (current === null ? current : (current + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((current) => (current === null ? current : (current - 1 + items.length) % items.length));
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length]);

  const active = activeIndex === null ? null : items[activeIndex];

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Галерея"
        title="Офис и практика"
        accent="в фотографиях"
        subtitle="Пространство, где рождаются решения, и моменты, которые имеют значение."
      />

      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.06}>
            <button
              onClick={() => setActiveIndex(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line text-left"
            >
              <SmartImage
                src={asset(item.image_url)}
                alt={item.caption}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-jade/30 bg-ink/80 text-jade-soft opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="rounded-full border border-jade/30 bg-jade/15 px-2.5 py-1 text-xs text-jade-soft">
                  {item.tag}
                </span>
                <p className="mt-2 font-semibold text-ice">{item.caption}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-2xl"
            >
              <SmartImage
                src={asset(active.image_url)}
                alt={active.caption}
                className="max-h-[70vh] w-full bg-ink object-contain"
              />
              <div className="flex items-center justify-between gap-4 px-6 py-4">
                <div>
                  <p className="font-semibold text-ice">{active.caption}</p>
                  <p className="text-xs text-sage">{active.tag}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveIndex((activeIndex! - 1 + items.length) % items.length)}
                    className="glass flex h-10 w-10 items-center justify-center rounded-full border border-line text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setActiveIndex((activeIndex! + 1) % items.length)}
                    className="glass flex h-10 w-10 items-center justify-center rounded-full border border-line text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => setActiveIndex(null)}
                aria-label="Закрыть"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ink/80 text-ice transition-colors hover:border-jade/50 hover:text-jade-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}