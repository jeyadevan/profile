import { principles } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Principles() {
  return (
    <section id="principles" className="section" aria-labelledby="principles-title">
      <div className="container">
        <SectionHeader
          id="principles-title"
          index="05"
          kicker="Approach"
          title={
            <>
              Six principles I bring <em>to every team</em>.
            </>
          }
        />
        <ol className="principles">
          {principles.map((p, i) => (
            <li key={p.id} className="principle" data-reveal>
              <span className="principle__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="principle__title">{p.title}</h3>
              <p className="principle__body">{p.body}</p>
              <p className="principle__proof">
                <span className="mono">evidence →</span> {p.proof}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
