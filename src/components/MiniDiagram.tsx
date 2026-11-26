import type { CaseStudy } from '../data/profile';

/** Small schematic drawn for each case study: a visual signature of its architecture. */
export function MiniDiagram({ kind }: { kind: CaseStudy['diagram'] }) {
  if (kind === 'mobile') {
    return (
      <svg viewBox="0 0 220 220" className="mini" aria-hidden="true">
        <rect x="62" y="12" width="96" height="196" rx="16" className="mini__frame" />
        <rect x="94" y="20" width="32" height="5" rx="2.5" className="mini__fill" />
        {['Loans', 'Payments', 'Docs'].map((l, i) => (
          <g key={l}>
            <rect x="74" y={40 + i * 34} width="72" height="26" rx="5" className="mini__mod" />
            <text x="110" y={57 + i * 34} textAnchor="middle" className="mini__txt">
              {l}
            </text>
          </g>
        ))}
        <rect x="74" y="146" width="72" height="22" rx="5" className="mini__accent" />
        <text x="110" y="161" textAnchor="middle" className="mini__txt mini__txt--on">
          Query cache
        </text>
        <rect x="74" y="174" width="72" height="22" rx="5" className="mini__mod" />
        <text x="110" y="189" textAnchor="middle" className="mini__txt">
          Zustand
        </text>
        <path d="M158 157 H200 M200 157 V60 M200 60 H178" className="mini__flow" />
        <text x="204" y="112" className="mini__note" transform="rotate(90 204 112)">
          retry · sync
        </text>
      </svg>
    );
  }
  if (kind === 'mfe') {
    return (
      <svg viewBox="0 0 220 220" className="mini" aria-hidden="true">
        <rect x="14" y="14" width="192" height="30" rx="6" className="mini__accent" />
        <text x="110" y="34" textAnchor="middle" className="mini__txt mini__txt--on">
          Host shell
        </text>
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => (
            <g key={`${c}-${r}`}>
              <rect x={14 + c * 66} y={60 + r * 56} width="60" height="46" rx="6" className="mini__mod" />
              <path d={`M${44 + c * 66} ${r === 0 ? 44 : 106} V${60 + r * 56}`} className="mini__flow" />
              <text x={44 + c * 66} y={88 + r * 56} textAnchor="middle" className="mini__txt">
                {['Sales', 'Orders', 'Attend', 'Payout', 'Audience', 'Export'][c + r * 3]}
              </text>
            </g>
          )),
        )}
        <rect x="14" y="180" width="192" height="26" rx="6" className="mini__frame" />
        <text x="110" y="197" textAnchor="middle" className="mini__txt">
          Storybook component library
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 220" className="mini" aria-hidden="true">
      {[
        { y: 14, l: 'Investor workflows', cls: 'mini__accent', on: true },
        { y: 60, l: 'React · TypeScript', cls: 'mini__mod' },
        { y: 106, l: 'React Query · Zustand', cls: 'mini__mod' },
        { y: 152, l: '.NET / C# · Azure', cls: 'mini__frame' },
      ].map((b, i) => (
        <g key={b.l}>
          <rect x={14 + i * 8} y={b.y} width={192 - i * 16} height="38" rx="6" className={b.cls} />
          <text x="110" y={b.y + 24} textAnchor="middle" className={`mini__txt ${b.on ? 'mini__txt--on' : ''}`}>
            {b.l}
          </text>
        </g>
      ))}
      <path d="M8 33 V171" className="mini__flow" />
    </svg>
  );
}
