import { useState } from 'react';
import { Check, Copy, ExternalLink, FileCheck2, ShieldCheck, Globe } from 'lucide-react';
import { APPS, STUDIO } from '../data/apps';

export function PrivacyHub() {
  const [copied, setCopied] = useState(false);

  const handleCopyAds = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.appAdsRecord);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = STUDIO.appAdsRecord;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="privacy" className="section reveal">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Transparency &amp; Compliance</span>
          <h2 className="section-title">Privacy Policies &amp; app-ads.txt</h2>
          <p className="section-subtitle">
            Each closed-testing and upcoming release maintains a dedicated privacy portal on GitHub
            Pages alongside our root-level IAB authorized seller record for Google AdMob.
          </p>
        </div>

        <div className="privacy-layout">
          <div className="privacy-table-card">
            <div className="card-head-row">
              <div className="card-head-title">
                <ShieldCheck size={18} className="accent-sky" />
                <h3>Official App Privacy Portals</h3>
              </div>
              <span className="status-badge">All 5 Live</span>
            </div>

            <div className="policy-list">
              {APPS.map((app) => (
                <div
                  key={app.id}
                  className="policy-row"
                  style={{ '--row-accent': app.accent } as React.CSSProperties}
                >
                  <div className="policy-app-info">
                    <img src={app.icon} alt="" className="policy-icon" />
                    <div>
                      <div className="policy-name-line">
                        <strong>{app.name}</strong>
                        <span className={`mini-status ${app.status === 'live' ? 'is-live' : 'is-testing'}`}>
                          {app.status === 'live' ? 'Live' : 'Testing'}
                        </span>
                      </div>
                      <div className="policy-meta">
                        {app.packageId ? (
                          <code>{app.packageId}</code>
                        ) : (
                          <span>Google Play Store</span>
                        )}
                        <span aria-hidden="true">&middot;</span>
                        <span>
                          {app.privacyPolicyUrl?.includes('github.io')
                            ? 'GitHub Pages'
                            : 'Google Sites'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="policy-links">
                    {app.privacyPolicyUrl ? (
                      <a
                        href={app.privacyPolicyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-xs"
                      >
                        <span>Privacy</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <a href="#contact" className="btn btn-text btn-xs">
                        Inquire
                      </a>
                    )}
                    {app.dataSafetyUrl && (
                      <a
                        href={app.dataSafetyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-text btn-xs"
                      >
                        Data Safety
                      </a>
                    )}
                    {app.termsUrl && (
                      <a
                        href={app.termsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-text btn-xs"
                      >
                        Terms
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ads-txt-card">
            <div className="card-head-row">
              <div className="card-head-title">
                <FileCheck2 size={18} className="accent-mint" />
                <h3>Verified app-ads.txt</h3>
              </div>
              <span className="status-badge status-badge-mint">IAB Direct</span>
            </div>

            <p className="ads-txt-desc">
              Served directly from the root domain at <code>/app-ads.txt</code> to authorize Google
              AdMob inventory for our ad-supported releases (<strong>Stacko</strong>,{' '}
              <strong>PaperPing</strong>, and <strong>TypeRush</strong>).{' '}
              <strong>QR Scanner Generator</strong> and <strong>RaptorAI</strong> run completely
              ad-free.
            </p>

            <div className="code-box">
              <div className="code-box-bar">
                <span className="code-file-label">
                  <Globe size={13} />
                  <span>/app-ads.txt</span>
                </span>
                <button
                  type="button"
                  className={`copy-btn ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopyAds}
                  aria-label="Copy app-ads.txt record"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="code-content">
                <code>{STUDIO.appAdsRecord}</code>
              </pre>
            </div>

            <div className="ads-meta-grid">
              <div>
                <span>Publisher ID</span>
                <code>{STUDIO.publisherId}</code>
              </div>
              <div>
                <span>Relationship</span>
                <strong>DIRECT</strong>
              </div>
            </div>

            <a
              href={STUDIO.appAdsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm full-width-btn"
            >
              <span>Open Raw /app-ads.txt</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
