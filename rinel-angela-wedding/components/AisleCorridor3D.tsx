"use client";

import Image from "next/image";

const PEW_INDICES = [0, 1, 2, 3, 4, 5];

export default function AisleCorridor3D({
  walkT,
  opacity,
  tilt,
}: {
  walkT: number;
  opacity: number;
  tilt: { x: number; y: number };
}) {
  if (opacity <= 0.01) return null;

  // Floor tiles scroll toward the camera as walkT advances 0 -> 1
  const floorOffset = walkT * 1100;
  // Distant altar gently approaches without harsh flat zooming
  const bgScale = 0.92 + walkT * 0.34;

  return (
    <div
      className="aisle-3d-stage"
      aria-hidden
      style={{
        opacity,
        transform: `translate3d(${(tilt.x * -4).toFixed(1)}px, ${(tilt.y * -3).toFixed(1)}px, 0)`,
      }}
    >
      {/* Distant sunlit church interior / altar vanishing point */}
      <div
        className="aisle-3d-backdrop"
        style={{ transform: `scale(${bgScale.toFixed(3)})` }}
      >
        <Image
          className="aisle-bg-img"
          src="/images/church-interior.png"
          alt=""
          width={864}
          height={1152}
        />
      </div>

      {/* 3D Perspective Floor Carpet moving toward the viewer */}
      <div className="aisle-3d-world">
        <div
          className="aisle-3d-floor"
          style={{ backgroundPosition: `50% ${floorOffset.toFixed(1)}px` }}
        />

        {/* 6 pairs of 3D pews sweeping from the altar past the left & right edges */}
        {PEW_INDICES.map((i) => {
          // Continuous loop from z = -900px (near altar) to z = +260px (past camera)
          const cycle = ((walkT * 2.1 + i / PEW_INDICES.length) % 1 + 1) % 1;
          const z = -880 + cycle * 1140;
          const fade =
            cycle < 0.15
              ? cycle / 0.15
              : cycle > 0.84
                ? (1 - cycle) / 0.16
                : 1;

          return (
            <div
              key={i}
              className="aisle-3d-pew-pair"
              style={{
                opacity: fade * 0.88,
                transform: `translate3d(0, 0, ${z.toFixed(1)}px)`,
              }}
            >
              <div className="pew-3d-wing pew-3d-l">
                <div className="pew-3d-bench" />
                <div className="pew-3d-bow" />
              </div>
              <div className="pew-3d-wing pew-3d-r">
                <div className="pew-3d-bench" />
                <div className="pew-3d-bow" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
