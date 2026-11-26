import { useCallback, useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Experience } from './components/Experience';
import { Stack } from './components/Stack';
import { Principles } from './components/Principles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { useTheme } from './hooks/useTheme';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const { theme, toggle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="blueprint" aria-hidden="true" />
      <Nav theme={theme} onToggleTheme={toggle} onOpenPalette={openPalette} />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Stack />
        <Principles />
        <Contact />
      </main>
      <Footer onOpenPalette={openPalette} />
      <CommandPalette
        open={paletteOpen}
        onOpen={openPalette}
        onClose={closePalette}
        theme={theme}
        onToggleTheme={toggle}
      />
    </>
  );
}
