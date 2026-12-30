import { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  FlaskConical,
  Play,
  Pause,
} from 'lucide-react';
import { buildClosedTestMailto, type StudioApp } from '../data/apps';

interface GalleryModalProps {
  app: StudioApp | null;
  initialIndex: number;
  onClose: () => void;
}

const AUTO_SCROLL_MS = 3200;

export function GalleryModal({ app, initialIndex, onClose }: GalleryModalProps) {
  const [index, setIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    setIndex(initialIndex);
    setIsPlaying(true);
    setIsHovering(false);
  }, [app, initialIndex]);

  useEffect(() => {
    if (!app) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === ' ') {
        event.preventDefault();
        setIsPlaying((curr) => !curr);
      }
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

  const shouldAutoPlay = Boolean(app && app.screenshots.length > 1 && isPlaying && !isHovering);

  useEffect(() => {
    if (!app || !shouldAutoPlay) return;
    const timer = window.setTimeout(() => {
      setIndex((curr) => (curr + 1) % app.screenshots.length);
    }, AUTO_SCROLL_MS);
    return () => window.clearTimeout(timer);
  }, [app, index, shouldAutoPlay]);

  if (!app) return null;

  const shot = app.screenshots[index] ?? app.screenshots[0];
  const hasMultiple = app.screenshots.length > 1;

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
            '--autoplay-ms': `${AUTO_SCROLL_MS}ms`,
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
                {app.packageId && (
                  <>
                    <code>{app.packageId}</code> &middot;{' '}
                  </>
                )}
                {shot.caption}
              </p>
            </div>
          </div>

          <div className="modal-header-controls">
            {hasMultiple && (
              <button
                type="button"
                className={`modal-autoplay-btn ${isPlaying ? 'is-playing' : ''}`}
                onClick={() => setIsPlaying((curr) => !curr)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                title={isPlaying ? 'Pause auto-scroll (Space)' : 'Resume auto-scroll (Space)'}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? (isHovering ? 'Paused' : 'Auto') : 'Paused'}</span>
              </button>
            )}
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div
          className="modal-stage"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {hasMultiple && (
            <button
              type="button"
              className="modal-nav-btn modal-nav-prev"
              onClick={() =>
                setIndex((curr) => (curr - 1 + app.screenshots.length) % app.screenshots.length)
              }
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <img key={shot.src} src={shot.src} alt={shot.alt} className="modal-image" />

          {hasMultiple && (
            <button
              type="button"
              className="modal-nav-btn modal-nav-next"
              onClick={() => setIndex((curr) => (curr + 1) % app.screenshots.length)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {hasMultiple && (
          <div className="modal-progress-track" aria-hidden="true">
            <div
              key={`${app.id}-${index}-${shouldAutoPlay ? 'run' : 'stop'}`}
              className={`modal-progress-fill ${shouldAutoPlay ? 'is-running' : ''}`}
            />
          </div>
        )}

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
            {hasMultiple && isPlaying && !isHovering ? ' · Auto-scrolling' : ''}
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
