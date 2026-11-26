import { skillLayers } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Stack() {
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="container">
        <SectionHeader
          id="stack-title"
          index="04"
          kicker="Capability stack"
          title={
            <>
              Skills, drawn the way I draw <em>systems</em>.
            </>
          }
          lead="Layered from what the user touches down to what keeps it running."
        />

        <ol className="layers">
          {skillLayers.map((l, i) => (
            <li
              key={l.id}
              className="layer"
              data-reveal
              style={{ ['--i' as string]: i } as React.CSSProperties}
            >
              <div className="layer__head">
                <span className="layer__id">{l.layer}</span>
                <div>
                  <h3 className="layer__label">{l.label}</h3>
                  <p className="layer__desc">{l.description}</p>
                </div>
              </div>
              <ul className="chips layer__chips">
                {l.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
