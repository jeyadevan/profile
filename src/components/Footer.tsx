import { profile } from '../data/profile';

export function Footer({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="footer__build">
          Hand-built with React, TypeScript &amp; Vite. No templates, no trackers.
        </p>
        <button type="button" className="link-btn" onClick={onOpenPalette}>
          Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> <kbd>K</kbd> to navigate
        </button>
      </div>
    </footer>
  );
}
