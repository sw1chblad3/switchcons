import { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { getContent } from './api/client';
import type { ContentResponse } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBand } from './components/StatsBand';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { AboutLawyer } from './components/AboutLawyer';
import { Formats } from './components/Formats';
import { Process } from './components/Process';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { FAQ } from './components/FAQ';
import { MapSection } from './components/MapSection';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { ScrollTopButton } from './components/ScrollTopButton';
import { SocialDock } from './components/SocialDock';
import { ToastHost } from './components/ToastHost';

export function App() {
  const [content, setContent] = useState<ContentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalServiceId, setModalServiceId] = useState<number | null>(null);

  const openModal = (serviceId: number | null = null) => {
    setModalServiceId(serviceId);
    setModalOpen(true);
  };

  useEffect(() => {
    let alive = true;

    getContent()
      .then((data) => {
        if (alive) setContent(data);
      })
      .catch((err) => {
        if (alive) setError(err instanceof Error ? err.message : 'Ошибка загрузки данных');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <div className="flex flex-col items-center gap-4">
          <span className="flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl border border-jade/30 bg-jade/10">
            <Scale className="h-8 w-8 text-jade-soft" />
          </span>
          <span className="font-display text-xl">Юлия Курилина</span>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink px-4">
        <div className="text-center">
          <p className="text-lg text-red-400">{error ?? 'Не удалось загрузить контент'}</p>
          <p className="mt-2 text-sm text-sage">Убедитесь, что бэкенд запущен на порту 8000.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-gradient-to-r from-jade to-jade-deep px-8 py-3 font-semibold text-ink"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-ink text-ice">
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar onOpenModal={() => openModal(null)} contact={content.contact} />
      <SocialDock contact={content.contact} />
      <main>
        <Hero lawyer={content.lawyer} tagline={content.tagline} onOpenModal={() => openModal(null)} />
        <StatsBand stats={content.stats} />
        <Marquee />
        <Services services={content.services} onConsult={(id) => openModal(id)} />
        <AboutLawyer lawyer={content.lawyer} />
        <Formats formats={content.formats} onOpenModal={() => openModal(null)} />
        <Process steps={content.process} />
        <Gallery items={content.gallery} />
        <Testimonials testimonials={content.testimonials} />
        <CTA contact={content.contact} onOpenModal={() => openModal(null)} />
        <FAQ faq={content.faq} contact={content.contact} onOpenModal={() => openModal(null)} />
        <MapSection contact={content.contact} onOpenModal={() => openModal(null)} />
      </main>
      <Footer contact={content.contact} services={content.services} />
      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        services={content.services}
        initialServiceId={modalServiceId}
      />
      <ScrollTopButton />
      <ToastHost />
    </div>
  );
}