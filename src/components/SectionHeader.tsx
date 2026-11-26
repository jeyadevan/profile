import type { ReactNode } from 'react';

type Props = { index: string; kicker: string; title: ReactNode; lead?: string; id: string };

export function SectionHeader({ index, kicker, title, lead, id }: Props) {
  return (
    <header className="section-head" data-reveal>
      <p className="section-head__kicker">
        <span className="section-head__index">{index}</span>
        <span className="section-head__rule" aria-hidden="true" />
        {kicker}
      </p>
      <h2 id={id} className="section-head__title">
        {title}
      </h2>
      {lead && <p className="section-head__lead">{lead}</p>}
    </header>
  );
}
