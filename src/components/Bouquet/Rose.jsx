
import { useId } from 'react';

function Rose({ className = '', delay = '0s' }) {
  const uniqueId = useId().replace(/:/g, '');
  const petalGradient = `${uniqueId}-petal`;
  const centerGradient = `${uniqueId}-center`;

  return (
    <svg
      className={`rose ${className}`}
      viewBox="0 0 180 260"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ animationDelay: delay }}
    >
      <defs>
        <radialGradient id={petalGradient} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ff687b" />
          <stop offset="45%" stopColor="#d20b38" />
          <stop offset="100%" stopColor="#500018" />
        </radialGradient>

        <radialGradient id={centerGradient}>
          <stop offset="0%" stopColor="#ff9aa1" />
          <stop offset="100%" stopColor="#85001f" />
        </radialGradient>
      </defs>

      {/* Caule */}
      <path
        d="M90 105 C88 155 98 205 90 250"
        fill="none"
        stroke="#08753f"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Folha esquerda */}
      <path
        d="M91 183 C53 142 24 160 38 177 C52 194 75 193 91 183Z"
        fill="#087d43"
        stroke="#16c66d"
        strokeWidth="2"
      />

      <path
        d="M43 170 Q66 180 91 183"
        fill="none"
        stroke="#42e88d"
        strokeWidth="1.5"
      />

      {/* Folha direita */}
      <path
        d="M93 215 C125 174 157 190 143 207 C130 222 109 222 93 215Z"
        fill="#075b34"
        stroke="#16c66d"
        strokeWidth="2"
      />

      <path
        d="M140 200 Q116 210 93 215"
        fill="none"
        stroke="#42e88d"
        strokeWidth="1.5"
      />

      {/* Base da flor */}
      <path
        d="M68 92 Q90 125 112 92"
        fill="#08753f"
        stroke="#16c66d"
        strokeWidth="2"
      />

      {/* Pétalas externas */}
      <g fill={`url(#${petalGradient})`} stroke="#7d0927" strokeWidth="2">
        <ellipse cx="90" cy="67" rx="37" ry="34" />
        <ellipse cx="62" cy="78" rx="27" ry="35" transform="rotate(-35 62 78)" />
        <ellipse cx="118" cy="78" rx="27" ry="35" transform="rotate(35 118 78)" />
        <ellipse cx="72" cy="48" rx="25" ry="30" transform="rotate(-30 72 48)" />
        <ellipse cx="108" cy="48" rx="25" ry="30" transform="rotate(30 108 48)" />
      </g>

      {/* Pétalas internas */}
      <g fill="#a9002d" stroke="#65001c" strokeWidth="1.5">
        <ellipse cx="90" cy="65" rx="22" ry="25" />
        <ellipse cx="78" cy="57" rx="16" ry="21" transform="rotate(-35 78 57)" />
        <ellipse cx="102" cy="57" rx="16" ry="21" transform="rotate(35 102 57)" />
      </g>

      {/* Centro da rosa */}
      <path
        d="M87 48 C109 39 119 61 103 76 C94 85 76 75 82 61 C85 54 95 53 99 60"
        fill={`url(#${centerGradient})`}
        stroke="#ff6879"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Rose;
