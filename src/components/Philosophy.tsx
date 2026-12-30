import { HardDrive, UserX, Zap, Scale } from 'lucide-react';
import { PHILOSOPHY_ITEMS } from '../data/apps';

const ICONS = {
  local: HardDrive,
  friction: UserX,
  speed: Zap,
  ads: Scale,
} as const;

export function Philosophy() {
  return (
    <section id="philosophy" className="section reveal">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">How We Build</span>
          <h2 className="section-title">Respectful software by default</h2>
          <p className="section-subtitle">
            Every product from Blue Sky Technologies follows the same engineering baseline: keep
            user data on device, launch instantly, and stay honest about monetization.
          </p>
        </div>

        <div className="philosophy-grid">
          {PHILOSOPHY_ITEMS.map((item) => {
            const Icon = ICONS[item.id];
            return (
              <div key={item.id} className="philosophy-card">
                <div className="philosophy-top">
                  <div className="philosophy-icon-wrap" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="metric-pill">{item.metric}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
