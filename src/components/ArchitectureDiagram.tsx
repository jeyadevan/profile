import { useEffect, useState } from 'react';

type NodeId = 'client' | 'shell' | 'holdings' | 'reporting' | 'payments' | 'profile' | 'ds' | 'state' | 'api';

const remotes = [
  { id: 'holdings', label: 'Holdings', cx: 70 },
  { id: 'reporting', label: 'Reporting', cx: 205 },
  { id: 'payments', label: 'Payments', cx: 340 },
  { id: 'profile', label: 'Profile', cx: 475 },
] as const;

const notes: Record<NodeId, string> = {
  client: 'Web & mobile clients: React, Angular, React Native',
  shell: 'Host shell owns routing, auth and layout, nothing else',
  holdings: 'Remote module: owned, built & deployed by one team',
  reporting: 'Remote module: code-split, lazy-loaded on demand',
  payments: 'Remote module: isolated state, independent release',
  profile: 'Remote module: shares only contracts, not internals',
  ds: 'One design system: tokens + components in Storybook',
  state: 'React Query for server state · Zustand for client state',
  api: 'Typed API contracts co-designed with backend teams',
};

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
};

export function ArchitectureDiagram() {
  const [hover, setHover] = useState<NodeId | null>(null);
  const reduced = usePrefersReducedMotion();

  const bind = (id: NodeId) => ({
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    className: `arch__node ${hover === id ? 'is-hover' : ''} ${hover && hover !== id ? 'is-dim' : ''}`,
  });

  const edgeClass = (ids: NodeId[]) =>
    `arch__edge ${hover && ids.includes(hover) ? 'is-hot' : ''} ${hover && !ids.includes(hover) ? 'is-dim' : ''}`;

  const remotePath = (cx: number) => `M280 160 C280 192 ${cx} 188 ${cx} 220`;

  return (
    <figure className="arch">
      <div className="arch__frame">
        <div className="arch__chrome" aria-hidden="true">
          <span />
          <span />
          <span />
          <em>system-design.svg</em>
        </div>
        <svg
          viewBox="0 0 545 480"
          role="img"
          aria-labelledby="arch-title arch-desc"
          className="arch__svg"
        >
          <title id="arch-title">Micro-frontend reference architecture</title>
          <desc id="arch-desc">
            A client connects to an app shell, which composes four independently deployed micro-frontends: holdings,
            reporting, payments and profile. All share a design system and a state layer built on React Query and
            Zustand, backed by typed APIs.
          </desc>

          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" className="arch__arrow" />
            </marker>
          </defs>

          {/* Edges */}
          <path d="M280 60 V108" className={edgeClass(['client', 'shell'])} markerEnd="url(#arrow)" />
          {remotes.map((r) => (
            <path key={r.id} id={`edge-${r.id}`} d={remotePath(r.cx)} className={edgeClass(['shell', r.id])} markerEnd="url(#arrow)" />
          ))}
          {remotes.map((r) => (
            <path key={`ds-${r.id}`} d={`M${r.cx} 270 V318`} className={edgeClass([r.id, 'ds'])} />
          ))}
          <path d="M280 408 V428" className={edgeClass(['state', 'api'])} markerEnd="url(#arrow)" />

          {/* Data pulses travelling from shell to each remote */}
          {!reduced &&
            remotes.map((r, i) => (
              <circle key={`pulse-${r.id}`} r="3" className="arch__pulse">
                <animateMotion dur="2.8s" begin={`${i * 0.55}s`} repeatCount="indefinite" path={remotePath(r.cx)} />
              </circle>
            ))}

          {/* Client */}
          <g {...bind('client')}>
            <rect x="195" y="18" width="170" height="42" rx="8" />
            <text x="280" y="44" textAnchor="middle" className="arch__label">
              Client
            </text>
            <text x="372" y="34" className="arch__tag">
              web · mobile
            </text>
          </g>

          {/* Shell */}
          <g {...bind('shell')}>
            <rect x="160" y="110" width="240" height="50" rx="10" className="arch__shell" />
            <text x="280" y="132" textAnchor="middle" className="arch__label arch__label--strong">
              App Shell
            </text>
            <text x="280" y="150" textAnchor="middle" className="arch__sub">
              routing · auth · layout
            </text>
          </g>

          {/* Remotes */}
          {remotes.map((r) => (
            <g key={r.id} {...bind(r.id)}>
              <rect x={r.cx - 58} y="220" width="116" height="50" rx="8" className="arch__remote" />
              <text x={r.cx} y="242" textAnchor="middle" className="arch__label">
                {r.label}
              </text>
              <text x={r.cx} y="259" textAnchor="middle" className="arch__sub">
                MFE · own deploy
              </text>
            </g>
          ))}

          {/* Shared layers */}
          <g {...bind('ds')}>
            <rect x="12" y="320" width="521" height="36" rx="8" className="arch__layer" />
            <text x="272" y="343" textAnchor="middle" className="arch__label">
              Design System · tokens · Storybook
            </text>
          </g>
          <g {...bind('state')}>
            <rect x="12" y="368" width="521" height="40" rx="8" className="arch__layer arch__layer--alt" />
            <text x="272" y="393" textAnchor="middle" className="arch__label">
              React Query (server) · Zustand (client)
            </text>
          </g>
          <g {...bind('api')}>
            <rect x="150" y="430" width="260" height="38" rx="8" />
            <text x="280" y="454" textAnchor="middle" className="arch__label">
              Typed APIs · .NET / Node
            </text>
          </g>

          {/* Dimension annotation */}
          <g className="arch__dim" aria-hidden="true">
            <path d="M12 300 H533" />
            <path d="M12 295 V305 M533 295 V305" />
            <text x="272" y="296" textAnchor="middle">
              independent deploy boundaries
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="arch__caption">
        <span className="mono">fig. 01</span>
        <span aria-live="polite">{hover ? notes[hover] : 'Hover a node to explore. Micro-frontend reference architecture.'}</span>
      </figcaption>
    </figure>
  );
}
