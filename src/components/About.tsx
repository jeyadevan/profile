import { leadership, profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function About() {
  const facts = [
    { k: 'Currently', v: 'Principal Software Engineer, Aeries Technology' },
    { k: 'Previously', v: 'UI Architect, Tavant Technologies (15 yrs)' },
    { k: 'Based in', v: profile.location },
    { k: 'Education', v: `${profile.education.degree}, ${profile.education.school}` },
    { k: 'Speaks', v: profile.languages.join(' · ') },
  ];

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          index="01"
          kicker="About"
          title={
            <>
              Architect by role. <em>Engineer</em> by habit.
            </>
          }
        />
        <div className="about">
          <div className="about__story" data-reveal>
            {profile.summary.map((p, i) => (
              <p key={i} className={i === 0 ? 'about__lede' : undefined}>
                {p}
              </p>
            ))}
          </div>

          <aside className="about__side" data-reveal>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.k} className="facts__row">
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="beyond" data-reveal>
          <h3 className="beyond__title">
            <span className="mono">beyond-the-code.md</span>
          </h3>
          <ul className="beyond__list">
            {leadership.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
