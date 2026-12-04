
function Polaroid({ memory, selected, onSelect, index }) {
  return (
    <button
      type="button"
      className={`polaroid ${selected ? 'polaroid-selected' : ''}`}
      onClick={() => onSelect(memory.id)}
      aria-pressed={selected}
      aria-label={`Selecionar memória: ${memory.title}`}
      style={{
        '--card-rotation': `${(index % 2 === 0 ? -1 : 1) * (2 + index % 3)}deg`,
      }}
    >
      <div className="polaroid-image">
        <img
          src={memory.image}
          alt={memory.description}
          loading="lazy"
        />
      </div>

      <div className="polaroid-caption">
        <h3>{memory.title}</h3>
        <p>{memory.description}</p>
      </div>

      <span className="polaroid-number">
        {String(index + 1).padStart(2, '0')}
      </span>
    </button>
  );
}

export default Polaroid;
