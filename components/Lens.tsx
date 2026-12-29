export default function Lens() {
  return (
    <figure className="lens">
      <div className="plate-meta">
        <span>FIG. 00—A</span>
        <span>SEARCH OPTICS</span>
      </div>
      <svg
        viewBox="0 0 520 365"
        role="img"
        aria-label="Technical illustration of a tilted magnifying lens with a lime handle and a curved wireframe grid"
      >
        <defs>
          <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".85" fill="#28232e" />
          </pattern>
          <pattern
            id="hatch"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(28)"
          >
            <path d="M0 0v5" stroke="#252129" strokeWidth="2" />
          </pattern>
          <clipPath id="glass">
            <ellipse cx="0" cy="0" rx="105" ry="101" />
          </clipPath>
        </defs>
        <g stroke="#675b80" fill="none" strokeDasharray="4 6" opacity=".6">
          <path d="M25 276 471 72M76 33l330 294" />
          <ellipse
            cx="260"
            cy="190"
            rx="184"
            ry="104"
            transform="rotate(-22 260 190)"
          />
        </g>
        <g transform="translate(239 156) rotate(-34) skewX(-10)">
          <g stroke="#17151b" strokeWidth="3">
            <path d="M-17 94h34v46h-34z" fill="#f7f2de" />
            <rect
              x="-24"
              y="126"
              width="48"
              height="112"
              rx="14"
              fill="#17151b"
            />
            <rect
              x="-28"
              y="121"
              width="46"
              height="112"
              rx="13"
              fill="#c6f65b"
            />
            <path d="M-18 138v76m6-80v86" fill="none" strokeWidth="1.5" />
            <ellipse cy="12" rx="126" ry="118" fill="#17151b" />
            <ellipse cy="9" rx="126" ry="118" fill="url(#hatch)" />
            <ellipse rx="126" ry="118" fill="#eee8f6" />
            <ellipse rx="118" ry="110" fill="#b5a7cc" />
            <ellipse rx="108" ry="103" fill="#c7b6f3" />
          </g>
          <g
            clipPath="url(#glass)"
            fill="none"
            stroke="#31273b"
            strokeWidth="1.4"
          >
            {Array.from({ length: 15 }, (_, i) => (
              <ellipse key={i} rx={(i + 1) * 8} ry="102" />
            ))}
            {Array.from({ length: 17 }, (_, i) => (
              <path
                key={i}
                d={`M-108 ${(i - 8) * 15} Q0 ${(i - 8) * 6 + 36} 108 ${(i - 8) * 15}`}
              />
            ))}
            <path
              d="M-107 62C-62 81 61 60 109 0v108h-216z"
              fill="url(#dots)"
              stroke="none"
            />
          </g>
          <path
            d="M-92-47Q-64-99-9-102"
            stroke="#fffaf1"
            strokeWidth="5"
            fill="none"
          />
        </g>
        <g fill="none" stroke="#28232e">
          <path d="M73 230h46l24-19M342 148l31-27h59" />
          <circle cx="143" cy="211" r="3" />
          <circle cx="342" cy="148" r="3" />
        </g>
        <g fill="#28232e" fontFamily="monospace" fontSize="10">
          <text x="73" y="224">
            L–02
          </text>
          <text x="403" y="115">
            AXIS
          </text>
        </g>
      </svg>
      <div className="plate-base">
        <span>OPTICAL STUDY / 001</span>
        <i className="barcode" aria-hidden="true" />
      </div>
    </figure>
  );
}
