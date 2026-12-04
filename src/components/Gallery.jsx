
import { useState } from 'react';

import memories from '../data/memories';
import Polaroid from './Polaroid';

function Gallery() {
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <section className="gallery-section" id="memories">
      <div className="gallery-heading">
        <span className="gallery-eyebrow">
          Um coleção de momentos especiais
        </span>

        <h2>Ao longo do caminho ao seu lado</h2>

        <p>
          Cada fotografia guarda o início de nossa história.
        </p>
      </div>

      <div className="gallery-grid">
        {memories.map((memory, index) => (
          <Polaroid
            key={memory.id}
            memory={memory}
            index={index}
            selected={selectedMemory === memory.id}
            onSelect={setSelectedMemory}
          />
        ))}
      </div>

      {selectedMemory !== null && (
        <p className="gallery-selection" aria-live="polite">
          Memória selecionada:{' '}
          {memories.find((memory) => memory.id === selectedMemory)?.title}
        </p>
      )}
    </section>
  );
}

export default Gallery;
