
import '../styles/intro.css';

function Intro({ onEnter }) {
  return (
    <section className="intro">
      <div className="intro-content">
        <span className="intro-decoration">✦</span>

        <h1>She Likes Flowers</h1>

        <p>
          Um pequeno universo feito de flores,
          memórias e sentimentos.
        </p>

        <button className="intro-button" onClick={onEnter}>
          Abrir
          <span> →</span>
        </button>

        <span className="intro-footer">
          Feito para você, com amor.
        </span>
      </div>
    </section>
  );
}

export default Intro;
