import { useEffect, useMemo, useRef, useState } from 'react';
import { caseStudies, navItems, profile } from '../data/profile';
import type { Theme } from '../hooks/useTheme';
import { SearchIcon } from './Icons';

type Action = { id: string; label: string; hint: string; group: string; run: () => void };

type Props = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
};

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export function CommandPalette({ open, onOpen, onClose, theme, onToggleTheme }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const actions = useMemo<Action[]>(
    () => [
      ...navItems.map((n) => ({
        id: `nav-${n.id}`,
        label: n.label,
        hint: 'Jump to section',
        group: 'Navigate',
        run: () => go(n.id),
      })),
      ...caseStudies.map((c) => ({
        id: `cs-${c.id}`,
        label: `${c.client}: ${c.title}`,
        hint: 'Case study',
        group: 'Case studies',
        run: () => go(c.id),
      })),
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: profile.email,
        group: 'Actions',
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setToast('Email copied to clipboard');
        },
      },
      {
        id: 'email',
        label: 'Send an email',
        hint: 'Opens your mail app',
        group: 'Actions',
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: 'resume',
        label: 'Download résumé',
        hint: 'PDF',
        group: 'Actions',
        run: () => window.open(profile.resumeUrl, '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        hint: 'New tab',
        group: 'Actions',
        run: () => window.open(profile.linkedin, '_blank', 'noopener'),
      },
      {
        id: 'github',
        label: 'Open GitHub',
        hint: 'New tab',
        group: 'Actions',
        run: () => window.open(profile.github, '_blank', 'noopener'),
      },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
        hint: 'Appearance',
        group: 'Actions',
        run: onToggleTheme,
      },
    ],
    [theme, onToggleTheme],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onOpen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpen, onClose]);

  // Keep the native <dialog> in sync with React state
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setQuery('');
      setCursor(0);
      d.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const execute = (a: Action | undefined) => {
    if (!a) return;
    onClose();
    requestAnimationFrame(() => a.run());
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = Math.max(filtered.length, 1);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((c) => (c + 1) % n);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => (c - 1 + n) % n);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[cursor]);
    }
  };

  const activeId = filtered[cursor] ? `pal-${filtered[cursor].id}` : undefined;

  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  return (
    <>
      <dialog
        ref={dialogRef}
        className="palette"
        aria-label="Command menu"
        onClose={onClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) onClose();
        }}
      >
        <div className="palette__panel" onKeyDown={onKeyDown}>
          <div className="palette__search">
            <SearchIcon />
            <input
              ref={inputRef}
              type="text"
              placeholder="Jump to a section, case study or action…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              aria-label="Search commands"
            />
            <kbd>Esc</kbd>
          </div>
          <ul id="palette-list" role="listbox" className="palette__list" aria-label="Commands">
            {filtered.length === 0 && (
              <li className="palette__empty" role="presentation">
                No results for “{query}”
              </li>
            )}
            {filtered.map((a, i) => {
              const showHeader = i === 0 || filtered[i - 1].group !== a.group;
              return (
                <li key={a.id} role="presentation">
                  {showHeader && (
                    <div className="palette__group" aria-hidden="true">
                      {a.group}
                    </div>
                  )}
                  <div
                    id={`pal-${a.id}`}
                    role="option"
                    aria-selected={i === cursor}
                    className={`palette__item ${i === cursor ? 'is-active' : ''}`}
                    onMouseMove={() => setCursor(i)}
                    onClick={() => execute(a)}
                  >
                    <span>{a.label}</span>
                    <span className="palette__hint">{a.hint}</span>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="palette__foot" aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> navigate
            </span>
            <span>
              <kbd>↵</kbd> select
            </span>
            <span>
              <kbd>esc</kbd> close
            </span>
          </div>
        </div>
      </dialog>
      <div className={`toast ${toast ? 'is-shown' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
