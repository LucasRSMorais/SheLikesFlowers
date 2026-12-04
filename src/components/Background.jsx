
function Background() {
  const particles = Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    top: `${(index * 53) % 100}%`,
    delay: `${(index % 6) * 0.8}s`,
    duration: `${5 + (index % 5)}s`,
  }));

  return (
    <div className="background-scene" aria-hidden="true">
      <div className="background-glow" />

      <div className="background-particles">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Background;
