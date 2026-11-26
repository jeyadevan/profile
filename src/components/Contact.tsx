import { useState } from 'react';
import { profile } from '../data/profile';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__card" data-reveal>
          <p className="section-head__kicker">
            <span className="section-head__index">06</span>
            <span className="section-head__rule" aria-hidden="true" />
            Contact
          </p>
          <h2 id="contact-title" className="contact__title">
            Let’s build something <em>that scales</em>.
          </h2>
          <p className="contact__lead">
            Need someone to set frontend direction, untangle a growing codebase, or lead a platform build? I’m happy to
            talk through your architecture, team or role.
          </p>

          <div className="contact__email">
            <a href={`mailto:${profile.email}`} className="contact__address">
              <MailIcon size={22} />
              {profile.email}
            </a>
            <button type="button" className="icon-btn icon-btn--lg" onClick={copy} aria-label="Copy email address">
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
            <span className="sr-only" role="status">
              {copied ? 'Email copied' : ''}
            </span>
          </div>

          <ul className="contact__links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn <ArrowUpRightIcon size={14} />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub <ArrowUpRightIcon size={14} />
              </a>
            </li>
            <li>
              <a href={profile.resumeUrl} target="_blank" rel="noopener">
                <DownloadIcon /> Résumé (PDF)
              </a>
            </li>
            {profile.showPhone && (
              <li>
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
