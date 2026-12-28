import styles from "./quality.module.css";

export const shapes = [
  "M0 -192 C36 -113 143 -21 143 61 C143 235 -143 235 -143 61 C-143 -21 -36 -113 0 -192Z",
  "M146 -158 Q141 195 -124 117 Q-213 -128 146 -158Z",
  "M0 -178 Q100 -119 161 -120 Q179 104 0 185 Q-179 104 -161 -120 Q-100 -119 0 -178Z",
  "M-59 -170 H59 V-144 H45 V-51 L155 133 Q173 165 132 165 H-132 Q-173 165 -155 133 L-45 -51 V-144 H-59 Z",
];

export function Droplet() {
  return (
    <svg className={styles.art} viewBox="-240 -250 480 520" aria-hidden="true">
      <defs>
        <radialGradient id="quality-liquid" gradientUnits="userSpaceOnUse" cx="-79" cy="-93" r="301">
          <stop stopColor="#ffebba" />
          <stop offset=".25" stopColor="#ff963f" />
          <stop offset=".5" stopColor="#ff6616" />
          <stop offset=".75" stopColor="#c13c05" />
          <stop offset="1" stopColor="#ffab58" />
        </radialGradient>
        <radialGradient id="quality-shadow">
          <stop stopColor="#602708" stopOpacity=".22" />
          <stop offset="1" stopColor="#602708" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="quality-pearl" cx=".36" cy=".27" r=".78">
          <stop stopColor="#ffdfab" />
          <stop offset=".28" stopColor="#ff8b32" />
          <stop offset=".6" stopColor="var(--brand)" />
          <stop offset=".8" stopColor="#aa3105" />
          <stop offset="1" stopColor="#ffb881" />
        </radialGradient>
        <clipPath id="quality-vessel"><path d={shapes[3]} /></clipPath>
      </defs>
      <ellipse cy="232" rx="222" ry="25" fill="url(#quality-shadow)" />
      <g data-core="" strokeLinecap="round" strokeLinejoin="round">
        <path data-liquid="" d={shapes[0]} fill="url(#quality-liquid)" stroke="#fff1cf" strokeWidth="5" />
        <g data-detail="" fill="none">
          <path d="M-99 94Q-135 40 -46 -61" stroke="#fff6db" strokeOpacity=".8" strokeWidth="16" />
          <path d="M14 168Q89 155 117 91" stroke="#ffc178" strokeWidth="8" />
        </g>
        <path data-detail="" opacity="0" d="M-121 114L96 -108M-59 51L-66 -33M-30 21L59 19M12 -22L13 -83"
          fill="none" stroke="#fff1d0" strokeWidth="7" />
        <path data-detail="" opacity="0" d="M-68 -6L-16 47L79 -53" fill="none" stroke="#fff3d9" strokeWidth="18" />
        <g data-detail="" opacity="0" clipPath="url(#quality-vessel)">
          <path d="M-120 30Q-45 -5 0 24T120 25V-195H-120Z" fill="#fff0dd" fillOpacity=".74" />
          {Array.from({ length: 13 }, (_, i) => (
            <circle key={i} data-air="" cx={(i * 47) % 133 - 66} cy={150 - (i * 57) % 102}
              r={3 + i % 7} fill="#fff8" stroke="#fffc" />
          ))}
        </g>
      </g>
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${(i % 3 - 1) * 121} ${(Math.floor(i / 3) - 1) * 121})`}>
          <g data-pearl="" opacity="0">
            <circle r="43" fill="url(#quality-pearl)" stroke="#fff9" />
            <ellipse cx="-6" cy="-26" rx="11" ry="3.5" transform="rotate(-31)" fill="#fffc" />
          </g>
        </g>
      ))}
    </svg>
  );
}
