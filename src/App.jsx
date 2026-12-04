
import { useState } from 'react';

import Intro from './components/Intro';
import Background from './components/Background';
import Hero from './components/Hero';
import Bouquet from './components/Bouquet/Bouquet';
import Petals from './components/Bouquet/Petals';
import Gallery from './components/Gallery';

import './styles/background.css';
import './styles/hero.css';
import './styles/bouquet.css';
import './styles/gallery.css';

function App() {
  const [entered, setEntered] = useState(false);

  return (
    <main>
      {!entered ? (
        <Intro onEnter={() => setEntered(true)} />
      ) : (
        <>
          <section className="garden-hero">
            <Background />
            <Petals />
            <Hero />
            <Bouquet />
          </section>

          <Gallery />
        </>
      )}
    </main>
  );
}

export default App;
