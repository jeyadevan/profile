import { profile, stats } from '../data/profile';
import { useCountUp } from '../hooks/useCountUp';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ArrowIcon, DownloadIcon, PinIcon } from './Icons';

function Stat({ value, prefix, suffix, label, detail }: (typeof stats)[number] & { prefix?: string }) {
  const { ref, value: n } = useCountUp<HTMLDivElement>(value);
  return (
    <div className="stat" ref={ref}>
      <div className="stat__value" aria-hidden="true">
        {prefix}
        {n}
        <span className="stat__suffix">{suffix}</span>
      </div>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
      <div className="stat__label">{label}</div>
      <div className="stat__detail">{detail}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {profile.title} · <PinIcon size={14} /> {profile.location}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="sr-only">{profile.name}: </span>
            {profile.headline.lead} <em>{profile.headline.emphasis}</em> {profile.headline.tail}
          </h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__ctas">
            <a href="#work" className="btn btn--primary">
              View case studies <ArrowIcon />
            </a>
            <a href={profile.resumeUrl} className="btn btn--ghost" target="_blank" rel="noopener">
              <DownloadIcon /> Résumé
            </a>
          </div>
          <p className="hero__sig">
            <span className="hero__sig-name">{profile.name}</span>
            <span className="hero__sig-meta">{profile.availability}</span>
          </p>
        </div>
        <div className="hero__visual">
          <ArchitectureDiagram />
        </div>
      </div>

      <div className="container">
        <div className="stats" data-reveal>
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
