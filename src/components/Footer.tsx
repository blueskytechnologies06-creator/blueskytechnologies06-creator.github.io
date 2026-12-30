import { APPS, STUDIO } from '../data/apps';
import { Logo } from './Logo';

export function Footer() {
  const appsWithPolicies = APPS.filter((app) => Boolean(app.privacyPolicyUrl));

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="brand-link">
            <Logo size={32} />
            <span className="brand-text">
              <strong>{STUDIO.name}</strong>
              <small>Independent Mobile App Studio</small>
            </span>
          </a>
          <p>
            Fast, lightweight, privacy-first mobile apps, offline AI tools, and games built for
            everyday clarity and smooth native performance.
          </p>
        </div>

        <div className="footer-col">
          <h4>Applications</h4>
          <ul>
            {APPS.map((app) => (
              <li key={app.id}>
                <a href="#apps">
                  {app.name}{' '}
                  <span className="footer-status-tag">
                    ({app.status === 'live' ? 'Live' : 'Testing'})
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Privacy Policies</h4>
          <ul>
            {appsWithPolicies.map((app) => (
              <li key={app.id}>
                <a href={app.privacyPolicyUrl} target="_blank" rel="noopener noreferrer">
                  {app.name} Privacy Policy
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Developer Resources</h4>
          <ul>
            <li>
              <a href={STUDIO.appAdsUrl} target="_blank" rel="noopener noreferrer">
                app-ads.txt
              </a>
            </li>
            <li>
              <a href={STUDIO.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub Organization
              </a>
            </li>
            <li>
              <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; {STUDIO.year} {STUDIO.name}. All rights reserved.</span>
        <span>
          Root Seller Verification:{' '}
          <a href={STUDIO.appAdsUrl} target="_blank" rel="noopener noreferrer">
            /app-ads.txt
          </a>
        </span>
      </div>
    </footer>
  );
}
