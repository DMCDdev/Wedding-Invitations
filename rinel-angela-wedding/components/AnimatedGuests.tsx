"use client";

export default function AnimatedGuests({
  walking,
  activeColor,
}: {
  walking: boolean;
  activeColor: string;
}) {
  return (
    <svg
      className={walking ? "svg-guests is-walking" : "svg-guests"}
      viewBox="0 0 560 280"
      fill="none"
      role="img"
      aria-label="Animated illustration of wedding guests walking in neutral beige, champagne, terracotta, and espresso attire"
    >
      {/* Subtle ground shadow */}
      <ellipse cx="110" cy="256" rx="42" ry="6" fill="#4d3e2c" opacity="0.1" />
      <ellipse cx="220" cy="256" rx="38" ry="6" fill="#4d3e2c" opacity="0.1" />
      <ellipse cx="332" cy="256" rx="40" ry="6" fill="#4d3e2c" opacity="0.1" />
      <ellipse cx="445" cy="256" rx="42" ry="6" fill="#4d3e2c" opacity="0.1" />

      {/* Guest 1: Gentleman in Sand Beige Linen Suit (#d6bd9f) */}
      <g className="guest-figure g1" transform="translate(75, 22)">
        <g className="stride-bob">
          {/* Back leg */}
          <g className="leg-back" style={{ transformOrigin: "34px 148px" }}>
            <path d="M28 148 L22 222 L32 224 L38 148 Z" fill="#c7ab8b" stroke="#4d3e2c" strokeWidth="1.4" />
            <path d="M18 222 Q26 228 35 225 L32 220 L21 220 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.3" />
          </g>
          {/* Front leg */}
          <g className="leg-front" style={{ transformOrigin: "40px 148px" }}>
            <path d="M35 148 L43 224 L53 222 L46 148 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.4" />
            <path d="M41 223 Q49 229 58 225 L53 220 L42 220 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.3" />
          </g>
          {/* Back arm */}
          <g className="arm-back" style={{ transformOrigin: "24px 66px" }}>
            <path d="M22 66 L12 126 L20 128 L29 72 Z" fill="#c7ab8b" stroke="#4d3e2c" strokeWidth="1.4" />
          </g>
          {/* Torso & Jacket */}
          <path d="M22 62 L52 62 L56 148 L18 148 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M33 62 L37 98 L41 62 Z" fill="#f8f5ee" stroke="#4d3e2c" strokeWidth="1.2" />
          {/* Front arm */}
          <g className="arm-front" style={{ transformOrigin: "50px 66px" }}>
            <path d="M49 66 L58 124 L50 126 L43 72 Z" fill="#d6bd9f" stroke="#4d3e2c" strokeWidth="1.4" />
          </g>
          {/* Head & Hair */}
          <circle cx="37" cy="40" r="14" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.4" />
          <path d="M23 38 C23 23, 50 22, 51 37 C46 31, 31 30, 23 38 Z" fill="#7c5638" stroke="#4d3e2c" strokeWidth="1.3" />
        </g>
      </g>

      {/* Guest 2: Lady in Soft Champagne Midi Dress (#f1ddcd) */}
      <g className="guest-figure g2" transform="translate(185, 34)">
        <g className="stride-bob">
          {/* Legs */}
          <g className="leg-back" style={{ transformOrigin: "32px 146px" }}>
            <path d="M27 146 L23 212 L30 212 L34 146 Z" fill="#e8cbb6" stroke="#4d3e2c" strokeWidth="1.3" />
            <path d="M20 212 L31 212 L29 217 L20 217 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.2" />
          </g>
          <g className="leg-front" style={{ transformOrigin: "38px 146px" }}>
            <path d="M35 146 L41 214 L48 214 L42 146 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.3" />
            <path d="M39 214 L50 214 L48 219 L39 219 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="1.2" />
          </g>
          {/* Flowing midi skirt */}
          <path
            className="dress-sway"
            style={{ transformOrigin: "35px 104px" }}
            d="M23 104 L47 104 C55 138, 60 166, 56 184 Q35 190 14 184 C12 164, 16 138, 23 104 Z"
            fill="#f1ddcd"
            stroke="#4d3e2c"
            strokeWidth="1.4"
          />
          {/* Bodice */}
          <path d="M21 64 L49 64 L46 104 L24 104 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.4" />
          {/* Arms */}
          <g className="arm-back" style={{ transformOrigin: "21px 66px" }}>
            <path d="M21 66 L12 114 L18 115 L25 72 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.3" />
          </g>
          <g className="arm-front" style={{ transformOrigin: "49px 66px" }}>
            <path d="M48 66 L57 114 L51 115 L44 72 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.3" />
          </g>
          {/* Head & Hair */}
          <path d="M20 38 C18 52, 22 66, 26 70 L44 70 C48 66, 52 52, 50 38 C48 24, 22 24, 20 38 Z" fill="#9e744e" stroke="#4d3e2c" strokeWidth="1.3" />
          <circle cx="35" cy="40" r="13" fill="#f5e3d3" stroke="#4d3e2c" strokeWidth="1.3" />
          <path d="M22 36 C25 25, 45 25, 48 36 C42 31, 28 31, 22 36 Z" fill="#9e744e" stroke="#4d3e2c" strokeWidth="1.2" />
        </g>
      </g>

      {/* Guest 3: Lady in Terracotta-Rust Gown (#9f5830) */}
      <g className="guest-figure g3" transform="translate(296, 30)">
        <g className="stride-bob">
          {/* Flowing floor-length gown */}
          <path
            className="dress-sway"
            style={{ transformOrigin: "36px 104px" }}
            d="M24 104 L48 104 C56 146, 62 192, 60 218 Q36 225 12 218 C10 192, 16 146, 24 104 Z"
            fill="#9f5830"
            stroke="#4d3e2c"
            strokeWidth="1.4"
          />
          <path d="M24 66 L48 66 L47 104 L25 104 Z" fill="#9f5830" stroke="#4d3e2c" strokeWidth="1.4" />
          {/* Arms */}
          <g className="arm-back" style={{ transformOrigin: "24px 68px" }}>
            <path d="M23 68 L13 118 L19 119 L27 74 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.3" />
          </g>
          <g className="arm-front" style={{ transformOrigin: "48px 68px" }}>
            <path d="M48 68 L58 118 L52 119 L44 74 Z" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.3" />
          </g>
          {/* Head & Dark Hair */}
          <path d="M21 38 C18 56, 22 72, 26 74 L46 74 C50 72, 54 56, 51 38 C49 23, 23 23, 21 38 Z" fill="#5b3b24" stroke="#4d3e2c" strokeWidth="1.3" />
          <circle cx="36" cy="40" r="13" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.3" />
          <path d="M23 36 C26 24, 46 24, 49 36 C43 30, 29 30, 23 36 Z" fill="#5b3b24" stroke="#4d3e2c" strokeWidth="1.2" />
        </g>
      </g>

      {/* Guest 4: Gentleman in Rich Espresso Suit (#86462a) with Peach Tie (#d7a687) */}
      <g className="guest-figure g4" transform="translate(410, 20)">
        <g className="stride-bob">
          <g className="leg-back" style={{ transformOrigin: "34px 150px" }}>
            <path d="M28 150 L22 224 L32 226 L38 150 Z" fill="#6d3820" stroke="#4d3e2c" strokeWidth="1.4" />
            <path d="M18 224 Q26 230 35 227 L32 222 L21 222 Z" fill="#4d3e2c" />
          </g>
          <g className="leg-front" style={{ transformOrigin: "40px 150px" }}>
            <path d="M35 150 L43 226 L53 224 L46 150 Z" fill="#86462a" stroke="#4d3e2c" strokeWidth="1.4" />
            <path d="M41 225 Q49 231 58 227 L53 222 L42 222 Z" fill="#4d3e2c" />
          </g>
          <g className="arm-back" style={{ transformOrigin: "24px 66px" }}>
            <path d="M22 66 L12 126 L20 128 L29 72 Z" fill="#6d3820" stroke="#4d3e2c" strokeWidth="1.4" />
          </g>
          <path d="M22 62 L52 62 L56 150 L18 150 Z" fill="#86462a" stroke="#4d3e2c" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M33 62 L37 98 L41 62 Z" fill="#f8f5ee" stroke="#4d3e2c" strokeWidth="1.2" />
          {/* Tie */}
          <path d="M36 65 L38 65 L39 92 L37 96 L35 92 Z" fill="#d7a687" stroke="#4d3e2c" strokeWidth="0.9" />
          <g className="arm-front" style={{ transformOrigin: "50px 66px" }}>
            <path d="M49 66 L58 124 L50 126 L43 72 Z" fill="#86462a" stroke="#4d3e2c" strokeWidth="1.4" />
          </g>
          <circle cx="37" cy="40" r="14" fill="#f1ddcd" stroke="#4d3e2c" strokeWidth="1.4" />
          <path d="M23 38 C23 23, 50 22, 51 37 C46 31, 31 30, 23 38 Z" fill="#4d3e2c" stroke="#4d3e2c" strokeWidth="1.3" />
        </g>
      </g>

      {/* Active swatch ribbon / accent */}
      <path
        d="M55 262 Q280 272 505 262"
        stroke={activeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.65"
        style={{ transition: "stroke 0.35s ease" }}
      />
    </svg>
  );
}
