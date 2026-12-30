import { useState } from 'react';
import { ArrowDownRight, ShieldCheck, Sparkles, Smartphone } from 'lucide-react';
import { APPS, type StudioApp } from '../data/apps';
import { HeroBackdrop } from './HeroBackdrop';

interface HeroProps {
  onSelectApp: (app: StudioApp) => void;
}

export function Hero({ onSelectApp }: HeroProps) {
  const [focusedId, setFocusedId] = useState<StudioApp['id']>('raptorai');

  const stacko = APPS.find((a) => a.id === 'stacko')!;
  const raptor = APPS.find((a) => a.id === 'raptorai')!;
  const typerush = APPS.find((a) => a.id === 'typerush')!;

  const fanOrder: Array<{ app: StudioApp; slot: 'left' | 'center' | 'right' }> = [
    { app: stacko, slot: 'left' },
    { app: raptor, slot: 'center' },
    { app: typerush, slot: 'right' },
  ];

  const liveCount = APPS.filter((a) => a.status === 'live').length;
  const testingCount = APPS.filter((a) => a.status === 'testing').length;
  const activeApp = APPS.find((a) => a.id === focusedId) ?? raptor;

  return (
    <section id="top" className="hero-section">
      <HeroBackdrop accentHex={activeApp.accent} />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Independent Mobile Studio &middot; {liveCount} Live &middot; {testingCount} In Closed Testing</span>
          </div>

          <h1 className="hero-title">
            Mobile apps crafted for <span className="text-gradient">speed, clarity &amp; privacy.</span>
          </h1>

          <p className="hero-lead">
            Blue Sky Technologies builds lightweight, offline-first mobile apps, on-device AI tools,
            and arcade games. <strong>QR Scanner Generator</strong> is live on Google Play, while{' '}
            <strong>RaptorAI</strong>, <strong>Stacko</strong>, <strong>PaperPing</strong>, and{' '}
            <strong>TypeRush</strong> are in closed testing.
          </p>

          <div className="hero-cta-row">
            <a href="#apps" className="btn btn-primary btn-lg">
              <Sparkles size={17} />
              <span>Explore All {APPS.length} Apps</span>
              <ArrowDownRight size={17} />
            </a>
            <a href="#privacy" className="btn btn-ghost btn-lg">
              <ShieldCheck size={17} />
              <span>Privacy &amp; app-ads.txt</span>
            </a>
          </div>

          <div className="hero-stats" role="list" aria-label="Studio highlights">
            <div className="stat-item" role="listitem">
              <strong>{APPS.length}</strong>
              <span>Studio Apps</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item" role="listitem">
              <strong>{liveCount}</strong>
              <span>Live on Play Store</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item" role="listitem">
              <strong>{testingCount}</strong>
              <span>Closed Testing</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item" role="listitem">
              <strong>100%</strong>
              <span>Local-First Data</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="App preview showcase">
          <div className="hero-glow" aria-hidden="true" />
          <div className="phone-fan">
            {fanOrder.map(({ app, slot }) => {
              const isFocused = focusedId === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  className={`fan-card fan-${slot} ${isFocused ? 'is-focused' : ''}`}
                  style={{ '--card-accent': app.accent } as React.CSSProperties}
                  onMouseEnter={() => setFocusedId(app.id)}
                  onFocus={() => setFocusedId(app.id)}
                  onClick={() => onSelectApp(app)}
                  aria-label={`Preview ${app.name}: ${app.tagline}`}
                >
                  <div className="fan-screen">
                    <img
                      src={app.heroPreview}
                      alt={`${app.name} mobile screenshot`}
                      loading="eager"
                    />
                  </div>
                  <div className="fan-chip">
                    <img src={app.icon} alt="" className="fan-chip-icon" />
                    <div className="fan-chip-text">
                      <strong>{app.name}</strong>
                      <span>{app.statusLabel}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="hero-visual-hint">
            <Smartphone size={14} />
            <span>Click any preview to inspect screenshots &amp; closed testing details</span>
          </p>
        </div>
      </div>
    </section>
  );
}
