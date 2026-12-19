"use client";

export default function AnimatedChurchInterior() {
  return (
    <svg
      className="svg-church-interior"
      viewBox="0 0 600 760"
      fill="none"
      aria-hidden
    >
      <defs>
        <radialGradient id="altarLight" cx="50%" cy="34%" r="48%">
          <stop offset="0%" stopColor="#fff9eb" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#f1ddcd" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f8f5ee" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aisleFloor" x1="50%" y1="42%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#f5ead7" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#e8d6bc" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Sunlit altar glow */}
      <ellipse cx="300" cy="270" rx="240" ry="220" fill="url(#altarLight)" />

      {/* Vaulted Ceiling Arches */}
      <path d="M90 290 Q300 40 510 290" stroke="#4d3e2c" strokeWidth="1.3" opacity="0.45" />
      <path d="M135 305 Q300 105 465 305" stroke="#4d3e2c" strokeWidth="1.2" opacity="0.4" />
      <path d="M180 320 Q300 165 420 320" stroke="#4d3e2c" strokeWidth="1.1" opacity="0.35" />

      {/* Side Arched Columns */}
      <path d="M60 660 L60 220 Q95 165 130 220 L130 560" stroke="#4d3e2c" strokeWidth="1.3" opacity="0.42" fill="#efe2cd" fillOpacity="0.25" />
      <path d="M130 560 L130 250 Q160 205 190 250 L190 480" stroke="#4d3e2c" strokeWidth="1.2" opacity="0.35" fill="#efe2cd" fillOpacity="0.2" />
      <path d="M540 660 L540 220 Q505 165 470 220 L470 560" stroke="#4d3e2c" strokeWidth="1.3" opacity="0.42" fill="#efe2cd" fillOpacity="0.25" />
      <path d="M470 560 L470 250 Q440 205 410 250 L410 480" stroke="#4d3e2c" strokeWidth="1.2" opacity="0.35" fill="#efe2cd" fillOpacity="0.2" />

      {/* Distant Retablo Altar */}
      <g opacity="0.72">
        <path d="M250 385 L250 265 Q300 218 350 265 L350 385 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.3" />
        <path d="M266 385 L266 285 Q300 252 334 285 L334 385 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.1" />
        <path d="M300 225 L300 245 M293 233 L307 233" stroke="#4d3e2c" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="242" y="385" width="116" height="14" fill="#efe2cd" stroke="#4d3e2c" strokeWidth="1.2" />
      </g>

      {/* Center Stone Aisle Perspective */}
      <path d="M242 400 L140 740 L460 740 L358 400 Z" fill="url(#aisleFloor)" stroke="#4d3e2c" strokeWidth="1" opacity="0.55" />

      {/* Left & Right Wooden Pews (perspective rows) */}
      <g opacity="0.65">
        {/* Left Pews */}
        <path d="M55 680 L160 630 L175 642 L65 705 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.2" />
        <path d="M75 605 L182 565 L194 575 L86 622 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.2" />
        <path d="M98 538 L200 508 L210 516 L108 552 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.1" />
        <path d="M122 480 L216 458 L224 465 L130 492 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1" />
        {/* Right Pews */}
        <path d="M545 680 L440 630 L425 642 L535 705 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.2" />
        <path d="M525 605 L418 565 L406 575 L514 622 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.2" />
        <path d="M502 538 L400 508 L390 516 L492 552 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.1" />
        <path d="M478 480 L384 458 L376 465 L470 492 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1" />
      </g>

      {/* Swaying Pew Ribbons */}
      <g className="ribbon-sway" style={{ transformOrigin: "168px 636px" }}>
        <path d="M168 636 Q160 656 165 674" stroke="#9f5830" strokeWidth="1.6" opacity="0.6" strokeLinecap="round" />
      </g>
      <g className="ribbon-sway" style={{ transformOrigin: "432px 636px" }}>
        <path d="M432 636 Q440 656 435 674" stroke="#9f5830" strokeWidth="1.6" opacity="0.6" strokeLinecap="round" />
      </g>

      {/* Flickering Altar & Aisle Candles */}
      <g>
        <rect x="256" y="366" width="5" height="19" fill="#f8f5ee" stroke="#4d3e2c" strokeWidth="0.9" />
        <ellipse className="candle-flame" cx="258.5" cy="360" rx="3" ry="5.5" fill="#d7a687" />
        <rect x="339" y="366" width="5" height="19" fill="#f8f5ee" stroke="#4d3e2c" strokeWidth="0.9" />
        <ellipse className="candle-flame candle-delay" cx="341.5" cy="360" rx="3" ry="5.5" fill="#d7a687" />
      </g>

      {/* Gently Drifting Flower Petals down the aisle */}
      <g className="petal-fall p1">
        <ellipse cx="275" cy="430" rx="4" ry="2.2" fill="#d7a687" opacity="0.65" />
      </g>
      <g className="petal-fall p2">
        <ellipse cx="322" cy="470" rx="3.5" ry="2" fill="#f1ddcd" stroke="#9f5830" strokeWidth="0.5" opacity="0.7" />
      </g>
      <g className="petal-fall p3">
        <ellipse cx="295" cy="520" rx="4" ry="2.2" fill="#d7a687" opacity="0.6" />
      </g>
      <g className="petal-fall p4">
        <ellipse cx="310" cy="580" rx="3.5" ry="2" fill="#9f5830" opacity="0.45" />
      </g>
    </svg>
  );
}
