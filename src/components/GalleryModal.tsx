import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, FlaskConical } from 'lucide-react';
import { buildClosedTestMailto, type StudioApp } from '../data/apps';

interface GalleryModalProps {
  app: StudioApp | null;
  initialIndex: number;
  onClose: () => void;
}

export function GalleryModal({ app, initialIndex, onClose }: GalleryModalProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [app, initialIndex]);

  useEffect(() => {
    if (!app) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        setIndex((curr) => (curr + 1) % app.screenshots.length);
      }
      if (event.key === 'ArrowLeft') {
        setIndex((curr) => (curr - 1 + app.screenshots.length) % app.screenshots.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [app, onClose]);

  if (!app) return null;

  const shot = app.screenshots[index] ?? app.screenshots[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${app.name} screenshots and details`}
      onClick={onClose}
    >
      <div
        className="modal-dialog"
        style={
          {
            '--app-accent': app.accent,
            '--app-accent-soft': app.accentSoft,
            '--app-accent-border': app.accentBorder,
          } as React.CSSProperties
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <img src={app.icon} alt="" className="modal-app-icon" />
            <div>
              <h3>{app.name}</h3>
              <p>
                <code>{app.packageId}</code> &middot; {shot.caption}
              </p>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close gallery">
            <X size={20} />
          </button>
        </div>

        <div className="modal-stage">
          <button
            type="button"
            className="modal-nav-btn modal-nav-prev"
            onClick={() => setIndex((curr) => (curr - 1 + app.screenshots.length) % app.screenshots.length)}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={22} />
          </button>

          <img src={shot.src} alt={shot.alt} className="modal-image" />

          <button
            type="button"
            className="modal-nav-btn modal-nav-next"
            onClick={() => setIndex((curr) => (curr + 1) % app.screenshots.length)}
            aria-label="Next screenshot"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="modal-thumbs" role="group" aria-label="Choose screenshot">
          {app.screenshots.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              className={`modal-thumb ${idx === index ? 'is-active' : ''}`}
              onClick={() => setIndex(idx)}
              aria-label={`Screenshot ${idx + 1}: ${item.caption}`}
            >
              <img src={item.src} alt="" />
            </button>
          ))}
        </div>

        <div className="modal-footer">
          <span className="modal-counter">
            {index + 1} / {app.screenshots.length}
          </span>
          <div className="modal-footer-actions">
            {app.privacyPolicyUrl && (
              <a
                href={app.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <ShieldCheck size={14} />
                <span>Privacy Policy</span>
              </a>
            )}
            {app.status === 'live' && app.playStoreUrl ? (
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn-sm"
              >
                <span>Open on Google Play</span>
                <ExternalLink size={14} />
              </a>
            ) : (
              <a href={buildClosedTestMailto(app.name)} className="btn btn-accent btn-sm">
                <FlaskConical size={14} />
                <span>Join Closed Test</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
