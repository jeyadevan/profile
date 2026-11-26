import { useState } from 'react';
import { experience } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const FIRST = 2010;
const now = new Date().getFullYear();
const LAST = Math.max(now, 2026) + 1;
const span = LAST - FIRST;

const PREVIEW = 4;

export function Experience() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const ordered = [...experience].sort((a, b) => a.start - b.start);
  const years = Array.from({ length: span + 1 }, (_, i) => FIRST + i).filter((y) => ((y - FIRST) % 4 === 0 && LAST - y > 2) || y === LAST);

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          id="experience-title"
          index="03"
          kicker="Experience"
          title={
            <>
              Fifteen-plus years, <em>one craft</em>.
            </>
          }
          lead="From shipping HTML for a global learning product to setting frontend direction for enterprise platforms."
        />

        {/* Proportional career timeline */}
        <div className="career" data-reveal aria-hidden="true">
          <div className="career__labels">
            {ordered.map((r) => {
              const end = r.end === 'now' ? LAST : r.end;
              const mid = ((r.start + end) / 2 - FIRST) / span * 100;
              const align = mid < 10 ? 'start' : mid > 90 ? 'end' : 'mid';
              return (
                <span
                  key={r.company}
                  className={`career__label career__label--${align}`}
                  style={align === 'start' ? { left: 0 } : align === 'end' ? { right: 0 } : { left: `${mid}%` }}
                >
                  {r.company.split(' ')[0]}
                  <small>{r.role}</small>
                </span>
              );
            })}
          </div>
          <div className="career__bar">
            {ordered.map((r) => {
              const end = r.end === 'now' ? LAST : r.end;
              const left = ((r.start - FIRST) / span) * 100;
              const width = ((end - r.start) / span) * 100;
              return (
                <div
                  key={r.company}
                  className={`career__seg ${r.end === 'now' ? 'career__seg--now' : ''}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              );
            })}
          </div>
          <div className="career__ticks">
            {years.map((y) => (
              <span key={y} style={{ left: `${((y - FIRST) / span) * 100}%` }}>
                {y === LAST ? 'now' : y}
              </span>
            ))}
          </div>
        </div>

        <ol className="timeline">
          {experience.map((r) => {
            const key = r.company;
            const open = !!expanded[key];
            const items = open ? r.highlights : r.highlights.slice(0, PREVIEW);
            const listId = `hl-${key.replace(/\s+/g, '-').toLowerCase()}`;
            return (
              <li key={key} className="role" data-reveal>
                <div className="role__when">
                  <span className="role__period">{r.period}</span>
                  {r.end === 'now' && <span className="pill pill--live">Current</span>}
                </div>
                <div className="role__what">
                  <h3 className="role__title">
                    {r.role} <span className="role__at">@ {r.company}</span>
                  </h3>
                  {r.client && (
                    <p className="role__client">
                      <span className="mono">client:</span> {r.client}
                    </p>
                  )}
                  <p className="role__summary">{r.summary}</p>
                  <ul id={listId} className="role__list">
                    {items.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  {r.highlights.length > PREVIEW && (
                    <button
                      type="button"
                      className="link-btn"
                      aria-expanded={open}
                      aria-controls={listId}
                      onClick={() => setExpanded((s) => ({ ...s, [key]: !open }))}
                    >
                      {open ? 'Show less' : `Show all ${r.highlights.length} highlights`}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
