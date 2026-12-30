import { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { STUDIO } from '../data/apps';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = STUDIO.email;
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
    <section id="contact" className="section reveal">
      <div className="container">
        <div className="contact-card">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-copy">
            <span className="section-kicker">Support &amp; Inquiries</span>
            <h2>Questions, feedback, or privacy requests?</h2>
            <p>
              Reach out directly to the Blue Sky Technologies team for app support, bug reports,
              press inquiries, or legal and privacy documentation questions.
            </p>
          </div>

          <div className="contact-actions">
            <a href={`mailto:${STUDIO.email}`} className="btn btn-primary btn-lg">
              <Mail size={17} />
              <span>Email Support</span>
              <ArrowUpRight size={16} />
            </a>
            <button type="button" className="btn btn-ghost btn-lg" onClick={handleCopyEmail}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              <span>{copied ? 'Email Copied!' : STUDIO.email}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
