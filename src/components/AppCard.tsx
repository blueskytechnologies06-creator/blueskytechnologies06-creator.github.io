import { ExternalLink, ShieldCheck, Images, FileText, FlaskConical, Mail } from 'lucide-react';
import { buildClosedTestMailto, type StudioApp } from '../data/apps';

interface AppCardProps {
  app: StudioApp;
  featured?: boolean;
  onOpenGallery: (app: StudioApp, index: number) => void;
}

export function AppCard({ app, featured = false, onOpenGallery }: AppCardProps) {
  const hasScreenshots = app.screenshots.length > 0;
  const isLive = app.status === 'live';

  const handleOpenGallery = () => {
    if (hasScreenshots) onOpenGallery(app, 0);
  };

  return (
    <article
      className={`app-card ${featured ? 'is-featured' : ''}`}
      style={
        {
          '--app-accent': app.accent,
          '--app-accent-soft': app.accentSoft,
          '--app-accent-border': app.accentBorder,
        } as React.CSSProperties
      }
    >
      <div
        className={`app-card-banner ${hasScreenshots ? 'is-clickable' : ''}`}
        onClick={hasScreenshots ? handleOpenGallery : undefined}
        role={hasScreenshots ? 'button' : undefined}
        tabIndex={hasScreenshots ? 0 : undefined}
        onKeyDown={
          hasScreenshots
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenGallery();
                }
              }
            : undefined
        }
        aria-label={hasScreenshots ? `Open ${app.name} screenshot gallery` : undefined}
      >
        <img src={app.featureGraphic} alt={`${app.name} feature graphic`} loading="lazy" />
        <span className={`release-pill ${isLive ? 'is-live' : 'is-testing'}`}>
          <span className="release-pill-dot" aria-hidden="true" />
          <span>{app.statusLabel}</span>
        </span>
        {hasScreenshots && (
          <div className="banner-overlay" aria-hidden="true">
            <span className="banner-zoom-pill">
              <Images size={14} />
              <span>View Screenshots</span>
            </span>
          </div>
        )}
      </div>

      <div className="app-card-body">
        <div className="app-card-header">
          <img src={app.icon} alt={`${app.name} app icon`} className="app-card-icon" />
          <div className="app-card-title-group">
            <div className="app-card-title-row">
              <h3>{app.name}</h3>
              <span className="category-badge">{app.categoryLabel}</span>
            </div>
            <p className="app-card-meta">
              {app.packageId ? (
                <>
                  <code>{app.packageId}</code>
                  <span aria-hidden="true">&middot;</span>
                </>
              ) : (
                <>
                  <span>Published on Google Play</span>
                  <span aria-hidden="true">&middot;</span>
                </>
              )}
              <span>{app.platforms}</span>
            </p>
          </div>
        </div>

        <p className="app-card-tagline">{app.tagline}</p>
        <p className="app-card-desc">{app.description}</p>

        <div className="feature-chip-row">
          {app.features.slice(0, 4).map((feature) => (
            <span key={feature} className="feature-chip">
              {feature}
            </span>
          ))}
        </div>

        <div className={`privacy-strip ${isLive ? 'is-live-strip' : ''}`}>
          <ShieldCheck size={15} className="privacy-strip-icon" />
          <span>
            {app.privacyHighlights[0]}
            {app.privacyHighlights[1] ? ` · ${app.privacyHighlights[1]}` : ''}
          </span>
        </div>

        {hasScreenshots && (
          <div className="thumb-strip" aria-label={`${app.name} screenshots`}>
            {app.screenshots.slice(0, 4).map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                className="thumb-btn"
                onClick={() => onOpenGallery(app, idx)}
                aria-label={`View ${app.name} screenshot ${idx + 1}: ${shot.caption}`}
              >
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </button>
            ))}
          </div>
        )}

        <div className="app-card-actions">
          <div className="app-card-primary-actions">
            {isLive ? (
              app.playStoreUrl ? (
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-sm"
                >
                  <span>Google Play</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <a href="#contact" className="btn btn-accent btn-sm">
                  <Mail size={14} />
                  <span>Request Store Link</span>
                </a>
              )
            ) : (
              <a href={buildClosedTestMailto(app.name)} className="btn btn-accent btn-sm">
                <FlaskConical size={14} />
                <span>Join Closed Test</span>
              </a>
            )}

            {app.privacyPolicyUrl ? (
              <a
                href={app.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <FileText size={14} />
                <span>Privacy Policy</span>
              </a>
            ) : (
              <a href="#contact" className="btn btn-ghost btn-sm">
                <FileText size={14} />
                <span>App Support</span>
              </a>
            )}
          </div>

          <div className="app-card-secondary-links">
            {app.dataSafetyUrl && (
              <a href={app.dataSafetyUrl} target="_blank" rel="noopener noreferrer">
                Data Safety
              </a>
            )}
            {app.termsUrl && (
              <a href={app.termsUrl} target="_blank" rel="noopener noreferrer">
                Terms
              </a>
            )}
            {!app.dataSafetyUrl && !app.termsUrl && hasScreenshots && (
              <button type="button" onClick={handleOpenGallery}>
                Explore {app.screenshots.length} screenshots
              </button>
            )}
            {!app.dataSafetyUrl && !app.termsUrl && !hasScreenshots && (
              <span>Live &amp; available on Google Play for Android</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
