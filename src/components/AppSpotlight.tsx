import { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  Database,
  UserCheck,
  Lock,
  Cpu,
} from 'lucide-react';
import { APPS, buildClosedTestMailto, type StudioApp } from '../data/apps';

interface AppSpotlightProps {
  onOpenGallery: (app: StudioApp, index: number) => void;
}

const SPOTLIGHT_APPS = APPS.filter((app) => app.screenshots.length > 0);

export function AppSpotlight({ onOpenGallery }: AppSpotlightProps) {
  const [activeId, setActiveId] = useState<StudioApp['id']>(SPOTLIGHT_APPS[0].id);
  const [slideIndex, setSlideIndex] = useState(0);

  const activeApp = SPOTLIGHT_APPS.find((app) => app.id === activeId) ?? SPOTLIGHT_APPS[0];
  const currentShot = activeApp.screenshots[slideIndex] ?? activeApp.screenshots[0];

  useEffect(() => {
    setSlideIndex(0);
  }, [activeId]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + activeApp.screenshots.length) % activeApp.screenshots.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % activeApp.screenshots.length);
  };

  return (
    <section id="spotlight" className="section reveal">
      <div className="container">
        <div className="section-head section-head-center">
            <span className="section-kicker">Interactive Preview</span>
            <h2 className="section-title">Inside every release</h2>
            <p className="section-subtitle">
              Switch between all five apps to explore real screenshots, technical specifications, and
              how each app handles your data.
            </p>
        </div>

        <div className="spotlight-tabs" role="tablist" aria-label="Select app to preview">
          {SPOTLIGHT_APPS.map((app) => {
            const selected = app.id === activeId;
            return (
              <button
                key={app.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`spotlight-tab ${selected ? 'is-active' : ''}`}
                style={{ '--tab-accent': app.accent } as React.CSSProperties}
                onClick={() => setActiveId(app.id)}
              >
                <img src={app.icon} alt="" className="spotlight-tab-icon" />
                <span>{app.name}</span>
              </button>
            );
          })}
        </div>

        <div
          className="spotlight-panel"
          style={
            {
              '--app-accent': activeApp.accent,
              '--app-accent-soft': activeApp.accentSoft,
              '--app-accent-border': activeApp.accentBorder,
            } as React.CSSProperties
          }
        >
          <div className="spotlight-stage">
            <button
              type="button"
              className="carousel-arrow carousel-arrow-prev"
              onClick={handlePrev}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="spotlight-phone-btn"
              onClick={() => onOpenGallery(activeApp, slideIndex)}
              aria-label={`Expand ${activeApp.name} screenshot`}
            >
              <div className={`spotlight-frame ${currentShot.hasFrame ? 'is-framed-asset' : 'is-raw-screen'}`}>
                <img
                  key={currentShot.src}
                  src={currentShot.src}
                  alt={currentShot.alt}
                  className="spotlight-img"
                />
              </div>
            </button>

            <button
              type="button"
              className="carousel-arrow carousel-arrow-next"
              onClick={handleNext}
              aria-label="Next screenshot"
            >
              <ChevronRight size={20} />
            </button>

            <div className="spotlight-caption-bar">
              <span>{currentShot.caption}</span>
              <div className="spotlight-dots" role="group" aria-label="Screenshot slides">
                {activeApp.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    className={`dot-btn ${idx === slideIndex ? 'is-active' : ''}`}
                    aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="spotlight-info">
            <div className="spotlight-brand">
              <img src={activeApp.icon} alt={`${activeApp.name} icon`} className="spotlight-app-icon" />
              <div>
                <div className="spotlight-name-row">
                  <h3>{activeApp.name}</h3>
                  <span className="version-pill">{activeApp.version}</span>
                  <span className={`testing-inline-pill ${activeApp.status === 'live' ? 'is-live' : ''}`}>
                    {activeApp.statusLabel}
                  </span>
                </div>
                <p className="spotlight-tagline">{activeApp.tagline}</p>
              </div>
            </div>

            <p className="spotlight-desc">{activeApp.longDescription}</p>

            <div className="spec-grid">
              <div className="spec-card">
                <Database size={16} />
                <div>
                  <span className="spec-label">Data Storage</span>
                  <strong>{activeApp.specs.storage}</strong>
                </div>
              </div>
              <div className="spec-card">
                <UserCheck size={16} />
                <div>
                  <span className="spec-label">Account</span>
                  <strong>{activeApp.specs.account}</strong>
                </div>
              </div>
              <div className="spec-card">
                <ShieldCheck size={16} />
                <div>
                  <span className="spec-label">Monetization</span>
                  <strong>{activeApp.specs.monetization}</strong>
                </div>
              </div>
              <div className="spec-card">
                <Cpu size={16} />
                <div>
                  <span className="spec-label">Permissions</span>
                  <strong>{activeApp.specs.permissions}</strong>
                </div>
              </div>
            </div>

            <div className="spotlight-actions">
              {activeApp.status === 'live' && activeApp.playStoreUrl ? (
                <a
                  href={activeApp.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-sm"
                >
                  <ExternalLink size={15} />
                  <span>Open on Google Play</span>
                </a>
              ) : (
                <a
                  href={buildClosedTestMailto(activeApp.name)}
                  className="btn btn-accent btn-sm"
                >
                  <FlaskConical size={15} />
                  <span>Join Closed Test</span>
                </a>
              )}
              {activeApp.privacyPolicyUrl && (
                <a
                  href={activeApp.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  <Lock size={15} />
                  <span>Privacy Policy</span>
                </a>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onOpenGallery(activeApp, slideIndex)}
              >
                <span>Full Gallery ({activeApp.screenshots.length})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
