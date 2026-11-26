import { caseStudies } from '../data/profile';
import { MiniDiagram } from './MiniDiagram';
import { SectionHeader } from './SectionHeader';

export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHeader
          id="work-title"
          index="02"
          kicker="Selected work"
          title={
            <>
              Case studies, written like <em>architecture records</em>.
            </>
          }
          lead="Context, decisions, consequences. Each project below is told the way I would document it for an engineering team."
        />

        <div className="cases">
          {caseStudies.map((c) => (
            <article key={c.id} id={c.id} className="case" aria-labelledby={`${c.id}-title`} data-reveal>
              <div className="case__rail">
                <span className="case__index">{c.index}</span>
                <div className="case__diagram">
                  <MiniDiagram kind={c.diagram} />
                </div>
              </div>

              <div className="case__body">
                <p className="case__meta">
                  <span className="case__client">{c.client}</span>
                  <span aria-hidden="true">/</span>
                  <span>{c.kind}</span>
                  {c.period && (
                    <>
                      <span aria-hidden="true">/</span>
                      <span>{c.period}</span>
                    </>
                  )}
                </p>
                <h3 id={`${c.id}-title`} className="case__title">
                  {c.title}
                </h3>
                <p className="case__role">
                  <span className="mono">role:</span> {c.role}
                </p>
                <p className="case__summary">{c.summary}</p>

                <div className="adr">
                  <div className="adr__block adr__block--context">
                    <h4 className="adr__label">Context</h4>
                    <p>{c.challenge}</p>
                  </div>
                  <div className="adr__block">
                    <h4 className="adr__label">Decisions</h4>
                    <ul>
                      {c.architecture.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="adr__block">
                    <h4 className="adr__label">Consequences</h4>
                    <ul>
                      {c.outcomes.map((o) => (
                        <li key={o}>{o}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <ul className="chips" aria-label="Tech stack">
                  {c.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
