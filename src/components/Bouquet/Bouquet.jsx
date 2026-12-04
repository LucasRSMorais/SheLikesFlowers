
import Rose from './Rose';

function Bouquet() {
  return (
    <div className="bouquet" aria-label="Buquê de rosas vermelhas">
      <Rose className="rose-back rose-one" delay="0s" />
      <Rose className="rose-back rose-two" delay="0.5s" />
      <Rose className="rose-middle rose-three" delay="1s" />
      <Rose className="rose-front rose-four" delay="0.3s" />
      <Rose className="rose-front rose-five" delay="0.8s" />
    </div>
  );
}

export default Bouquet;
