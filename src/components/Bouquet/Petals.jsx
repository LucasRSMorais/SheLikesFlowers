
const petals = [
  { left: '8%', delay: '0s', duration: '12s', size: 15 },
  { left: '18%', delay: '3s', duration: '15s', size: 12 },
  { left: '29%', delay: '6s', duration: '13s', size: 17 },
  { left: '42%', delay: '1s', duration: '16s', size: 13 },
  { left: '55%', delay: '5s', duration: '14s', size: 16 },
  { left: '68%', delay: '2s', duration: '17s', size: 12 },
  { left: '79%', delay: '7s', duration: '13s', size: 15 },
  { left: '91%', delay: '4s', duration: '15s', size: 14 },
];

function Petals() {
  return (
    <div className="falling-petals" aria-hidden="true">
      {petals.map((petal, index) => (
        <svg
          key={index}
          className="falling-petal"
          viewBox="0 0 30 40"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        >
          <path
            d="M15 2 C28 12 27 29 15 38 C3 29 2 12 15 2Z"
            fill="#b50935"
            stroke="#ed526c"
            strokeWidth="1"
          />
        </svg>
      ))}
    </div>
  );
}

export default Petals;
