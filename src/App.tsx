import { useEffect, useMemo, useState } from 'react';
import { APPS, type AppCategory, type ReleaseStatus, type StudioApp } from './data/apps';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AppCard } from './components/AppCard';
import { AppSpotlight } from './components/AppSpotlight';
import { Philosophy } from './components/Philosophy';
import { PrivacyHub } from './components/PrivacyHub';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GalleryModal } from './components/GalleryModal';

type FilterValue = 'All' | ReleaseStatus | AppCategory;

const FILTER_OPTIONS: Array<{ value: FilterValue; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'live', label: 'Live' },
  { value: 'testing', label: 'Closed Testing' },
  { value: 'AI', label: 'AI' },
  { value: 'Productivity', label: 'Productivity' },
  { value: 'Game', label: 'Games' },
];

export default function App() {
  const [filter, setFilter] = useState<FilterValue>('All');
  const [modalState, setModalState] = useState<{ app: StudioApp | null; index: number }>({
    app: null,
    index: 0,
  });

  const filteredApps = useMemo(() => {
    if (filter === 'All') return APPS;
    if (filter === 'live' || filter === 'testing') {
      return APPS.filter((app) => app.status === filter);
    }
    return APPS.filter((app) => app.category === filter);
  }, [filter]);

  const counts: Record<FilterValue, number> = useMemo(
    () => ({
      All: APPS.length,
      live: APPS.filter((a) => a.status === 'live').length,
      testing: APPS.filter((a) => a.status === 'testing').length,
      AI: APPS.filter((a) => a.category === 'AI').length,
      Productivity: APPS.filter((a) => a.category === 'Productivity').length,
      Game: APPS.filter((a) => a.category === 'Game').length,
    }),
    []
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openGallery = (app: StudioApp, index = 0) => {
    if (app.screenshots.length === 0) return;
    setModalState({ app, index });
  };

  const featuredLiveApp = filter === 'All' ? filteredApps.find((a) => a.status === 'live') : undefined;
  const gridApps = featuredLiveApp
    ? filteredApps.filter((a) => a.id !== featuredLiveApp.id)
    : filteredApps;

  return (
    <div className="page-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-grid" />
      </div>

      <Header />

      <main>
        <Hero onSelectApp={(app) => openGallery(app, 0)} />

        <section id="apps" className="section reveal">
          <div className="container">
            <div className="apps-section-bar">
              <div className="section-head">
                <span className="section-kicker">Our Catalog</span>
                <h2 className="section-title">Apps &amp; Games</h2>
                <p className="section-subtitle">
                  <strong>QR Scanner Generator</strong> is live on Google Play today. Our next four
                  releases—<strong>RaptorAI</strong>, <strong>Stacko</strong>,{' '}
                  <strong>PaperPing</strong>, and <strong>TypeRush</strong>—are open for closed
                  testing.
                </p>
              </div>

              <div className="filter-pills" role="group" aria-label="Filter apps">
                {FILTER_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    className={`filter-pill ${filter === value ? 'is-active' : ''}`}
                    onClick={() => setFilter(value)}
                    aria-pressed={filter === value}
                  >
                    <span>{label}</span>
                    <span className="pill-count">{counts[value]}</span>
                  </button>
                ))}
              </div>
            </div>

            {featuredLiveApp && (
              <div className="featured-app-wrap">
                <AppCard
                  app={featuredLiveApp}
                  featured
                  onOpenGallery={openGallery}
                />
              </div>
            )}

            <div className={`apps-grid apps-grid-2col ${gridApps.length === 1 ? 'is-single' : ''}`}>
              {gridApps.map((app) => (
                <AppCard key={app.id} app={app} onOpenGallery={openGallery} />
              ))}
            </div>
          </div>
        </section>

        <AppSpotlight onOpenGallery={openGallery} />
        <Philosophy />
        <PrivacyHub />
        <ContactSection />
      </main>

      <Footer />

      <GalleryModal
        app={modalState.app}
        initialIndex={modalState.index}
        onClose={() => setModalState({ app: null, index: 0 })}
      />
    </div>
  );
}
