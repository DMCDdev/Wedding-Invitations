"use client";

export default function AnimatedChurch({ doorAngle }: { doorAngle: number }) {
  return (
    <div className="svg-church-wrap">
      <svg
        className="svg-church"
        viewBox="0 0 640 460"
        fill="none"
        role="img"
        aria-label="Animated architectural illustration of Our Lady of Fatima Parish"
      >
        <defs>
          <radialGradient id="churchSunGlow" cx="50%" cy="62%" r="50%">
            <stop offset="0%" stopColor="#fff7e2" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#f1ddcd" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f8f5ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft warm sun halo behind church */}
        <ellipse cx="320" cy="250" rx="250" ry="180" fill="url(#churchSunGlow)" />

        {/* Left & Right Swaying Palm Fronds */}
        <g className="palm-sway palm-left" style={{ transformOrigin: "105px 365px" }}>
          <path d="M105 365 Q95 270 118 195" stroke="#4d3e2c" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M118 195 Q75 182 54 206 Q86 202 118 195 Z" fill="#a7b296" stroke="#4d3e2c" strokeWidth="1.2" />
          <path d="M118 195 Q84 156 68 158 Q96 172 118 195 Z" fill="#b7c2a6" stroke="#4d3e2c" strokeWidth="1.2" />
          <path d="M118 195 Q126 148 154 152 Q134 170 118 195 Z" fill="#a7b296" stroke="#4d3e2c" strokeWidth="1.2" />
          <path d="M118 195 Q156 178 176 202 Q144 196 118 195 Z" fill="#b7c2a6" stroke="#4d3e2c" strokeWidth="1.2" />
        </g>

        <g className="palm-sway palm-right" style={{ transformOrigin: "540px 365px" }}>
          <path d="M540 365 Q548 280 526 210" stroke="#4d3e2c" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M526 210 Q488 196 470 218 Q498 214 526 210 Z" fill="#a7b296" stroke="#4d3e2c" strokeWidth="1.2" />
          <path d="M526 210 Q502 174 486 176 Q510 190 526 210 Z" fill="#b7c2a6" stroke="#4d3e2c" strokeWidth="1.2" />
          <path d="M526 210 Q542 168 566 174 Q544 190 526 210 Z" fill="#a7b296" stroke="#4d3e2c" strokeWidth="1.2" />
          <path d="M526 210 Q568 196 584 220 Q554 214 526 210 Z" fill="#b7c2a6" stroke="#4d3e2c" strokeWidth="1.2" />
        </g>

        {/* Bell Tower (Right) */}
        <g>
          <rect x="405" y="135" width="76" height="230" fill="#efe2cd" stroke="#4d3e2c" strokeWidth="1.5" />
          <rect x="415" y="95" width="56" height="40" fill="#f5ead7" stroke="#4d3e2c" strokeWidth="1.5" />
          <path d="M415 95 Q443 58 471 95 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.5" />
          {/* Tower Cross */}
          <path d="M443 44 L443 66 M436 52 L450 52" stroke="#4d3e2c" strokeWidth="2" strokeLinecap="round" />
          {/* Bell Arch & Swinging Bell */}
          <path d="M430 135 L430 115 A13 13 0 0 1 456 115 L456 135 Z" fill="#5b4631" stroke="#4d3e2c" strokeWidth="1.2" />
          <g className="bell-swing" style={{ transformOrigin: "443px 107px" }}>
            <path d="M437 122 L449 122 L447 111 Q443 108 439 111 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1" />
          </g>
          <path d="M428 210 L428 178 A15 15 0 0 1 458 178 L458 210 Z" fill="#6d563f" stroke="#4d3e2c" strokeWidth="1.3" />
        </g>

        {/* Main Church Facade */}
        <path
          d="M150 365 L150 220 L195 220 L195 168 L320 105 L445 168 L445 365 Z"
          fill="#f5ead7"
          stroke="#4d3e2c"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Pediment & Center Cross */}
        <path d="M195 168 L320 105 L445 168 Z" fill="#efe2cd" stroke="#4d3e2c" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M320 74 L320 105 M310 85 L330 85" stroke="#4d3e2c" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="320" cy="142" r="12" fill="#f8f5ee" stroke="#4d3e2c" strokeWidth="1.4" />

        {/* Architectural Pilasters */}
        <rect x="206" y="172" width="12" height="193" fill="#e8d6bc" stroke="#4d3e2c" strokeWidth="1.2" />
        <rect x="262" y="172" width="12" height="193" fill="#e8d6bc" stroke="#4d3e2c" strokeWidth="1.2" />
        <rect x="366" y="172" width="12" height="193" fill="#e8d6bc" stroke="#4d3e2c" strokeWidth="1.2" />
        <rect x="422" y="172" width="12" height="193" fill="#e8d6bc" stroke="#4d3e2c" strokeWidth="1.2" />

        {/* Upper Arched Windows with Warm Glow */}
        <path className="window-glow" d="M229 240 L229 208 A11 11 0 0 1 251 208 L251 240 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.3" />
        <path className="window-glow" d="M306 238 L306 202 A14 14 0 0 1 334 202 L334 238 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.3" />
        <path className="window-glow" d="M389 240 L389 208 A11 11 0 0 1 411 208 L411 240 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.3" />

        {/* Side Arched Windows */}
        <path className="window-glow" d="M164 330 L164 298 A10 10 0 0 1 184 298 L184 330 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.3" />
        <path className="window-glow" d="M456 330 L456 298 A10 10 0 0 1 476 298 L476 330 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.3" />

        {/* Horizontal Cornice */}
        <line x1="146" y1="258" x2="448" y2="258" stroke="#4d3e2c" strokeWidth="1.6" />
        <line x1="146" y1="264" x2="448" y2="264" stroke="#4d3e2c" strokeWidth="1.2" />

        {/* Stone Walkway & Steps */}
        <path d="M270 365 L230 432 L410 432 L370 365 Z" fill="#efe2cd" stroke="#4d3e2c" strokeWidth="1.3" />
        <line x1="258" y1="384" x2="382" y2="384" stroke="#4d3e2c" strokeWidth="1" opacity="0.5" />
        <line x1="246" y1="406" x2="394" y2="406" stroke="#4d3e2c" strokeWidth="1" opacity="0.5" />

        {/* Botanical Shrubs */}
        <path d="M135 365 Q150 335 178 345 Q195 332 212 365 Z" fill="#a7b296" stroke="#4d3e2c" strokeWidth="1.2" />
        <path d="M428 365 Q448 334 468 345 Q490 336 508 365 Z" fill="#a7b296" stroke="#4d3e2c" strokeWidth="1.2" />

        {/* Main Arch Frame around Doorway */}
        <path d="M286 365 L286 306 A34 34 0 0 1 354 306 L354 365" stroke="#4d3e2c" strokeWidth="2.2" />
      </svg>

      {/* 3D Hinged Wooden Double Doors aligned to the arch (286..354 / 640 = 44.7%..55.3%, 272..365 / 460 = 59.1%..79.3%) */}
      <div className="svg-church-doorway" aria-hidden>
        <div
          className="svg-doorway-light"
          style={{ opacity: Math.min(1, doorAngle / 65) }}
        />
        <div
          className="church-door church-door-l"
          style={{ transform: `rotateY(${-doorAngle.toFixed(1)}deg)` }}
        />
        <div
          className="church-door church-door-r"
          style={{ transform: `rotateY(${doorAngle.toFixed(1)}deg)` }}
        />
      </div>
    </div>
  );
}
