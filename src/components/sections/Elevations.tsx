/**
 * Pencil elevations for the services stack: one per discipline, drawn in the hero's line style
 * (graphite on ivory, a bronze dimension line). Each path is a separate stroke so the drawing can be
 * laid down line by line (CSS, `.elev` in globals.css). viewBox 300 × 200, ground at y = 176.
 *
 * `m`: the object lines. `c`: light construction lines that run past the corners, like a hand sketch.
 * `d`: the bronze dimension line with its ticks; `dim` is its figure.
 */
type Elevation = { m: string[]; c: string[]; d: string[]; dim: [imperial: string, metric: string]; dimAt: [number, number] };

const GROUND = "M6 176 H294";

export const ELEVATIONS: Record<string, Elevation> = {
  // Whole home: the gable end of a house
  "whole-home-renovation": {
    c: ["M40 118 L162 30", "M260 118 L138 30", "M50 96 H250", "M150 22 V182"],
    m: [
      GROUND,
      "M70 176 V98 H230 V176",
      "M56 102 L150 40 L244 102",
      "M196 66 V52 H212 V77",
      "M150 66 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0",
      "M138 176 V140 a12 12 0 0 1 24 0 V176",
      "M88 112 H118 V142 H88 Z", "M103 112 V142", "M88 127 H118",
      "M182 112 H212 V142 H182 Z", "M197 112 V142", "M182 127 H212",
      "M84 146 H122", "M178 146 H216",
    ],
    d: ["M70 190 H230", "M70 185 V195", "M230 185 V195"],
    dim: ["32′-0″", "9,75 m"],
    dimAt: [150, 190],
  },
  // Kitchens: the run of cabinets, hood and range
  kitchens: {
    c: ["M10 120 H290", "M10 92 H290", "M124 24 V182", "M176 24 V182"],
    m: [
      GROUND,
      "M20 176 V124 H280 V176",
      "M16 120 H284 V124 H16 Z",
      "M20 170 H280",
      "M72 124 V170", "M124 124 V170", "M176 124 V170", "M228 124 V170",
      "M124 138 H176", "M124 154 H176",
      "M20 40 H120 V92 H20 Z", "M70 40 V92",
      "M180 40 H280 V92 H180 Z", "M230 40 V92",
      "M140 28 H160 V58 L176 88 H124 L140 58 Z",
      "M58 120 V104 q0 -7 8 -7 h5",
      "M44 140 V152", "M100 140 V152", "M200 140 V152", "M252 140 V152",
      "M62 80 V86", "M78 80 V86", "M222 80 V86", "M238 80 V86",
    ],
    d: ["M20 190 H280", "M20 185 V195", "M280 185 V195"],
    dim: ["14′-6″", "4,40 m"],
    dimAt: [150, 190],
  },
  // Baths: the tub wall with its arched niche, the vanity beside it
  bathrooms: {
    c: ["M30 56 H190", "M30 72 H190", "M30 88 H190", "M30 104 H190", "M30 120 H190", "M110 30 V182"],
    m: [
      GROUND,
      "M30 176 V40 H190 V176",
      "M34 176 V140 q0 -4 4 -4 H182 q4 0 4 4 V176",
      "M90 112 V84 a20 20 0 0 1 40 0 V112 Z",
      "M92 96 H128",
      "M166 40 V54", "M158 58 a8 5 0 0 1 16 0 Z",
      "M210 176 V122 H282 V176", "M210 148 H282", "M246 122 V176",
      "M222 108 V66 a24 24 0 0 1 48 0 V108 Z",
      "M240 122 V116 H252 V122",
    ],
    d: ["M90 124 H130", "M90 119 V129", "M130 119 V129"],
    dim: ["16″", "40 cm"],
    dimAt: [110, 124],
  },
  // Additions & outdoor living: the pergola over a summer kitchen
  "additions-outdoor-living": {
    c: ["M10 62 H290", "M44 30 V182", "M256 30 V182", "M150 30 V182"],
    m: [
      GROUND,
      "M40 176 V72 H48 V176", "M252 176 V72 H260 V176", "M146 176 V72 H154 V176",
      "M26 62 H274 V72 H26 Z",
      "M32 62 V54", "M52 62 V54", "M72 62 V54", "M92 62 V54", "M112 62 V54", "M132 62 V54", "M168 62 V54", "M188 62 V54", "M208 62 V54", "M228 62 V54", "M248 62 V54", "M268 62 V54",
      "M26 54 H274",
      "M48 86 L62 72", "M238 72 L252 86",
      "M76 176 V136 H136 V176", "M164 176 V136 H224 V176",
      "M72 132 H228 V136 H72 Z",
      "M96 132 V120", "M120 132 V118 a6 6 0 0 1 12 0",
    ],
    d: ["M44 190 H256", "M44 185 V195", "M256 185 V195"],
    dim: ["24′-0″", "7,30 m"],
    dimAt: [150, 190],
  },
  // Interiors: the fireplace wall, a round mirror, the curved sofa and a lamp
  "interior-design": {
    c: ["M90 86 H210", "M150 20 V182", "M10 140 H290"],
    m: [
      GROUND,
      "M98 86 H202 V94 H98 Z",
      "M108 176 V94", "M192 176 V94",
      "M130 176 V142 a20 20 0 0 1 40 0 V176",
      "M150 56 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0",
      "M18 176 V150 q0 -14 16 -16 q20 -3 40 0 q14 2 14 16 V176", "M18 160 H88",
      "M250 176 V108", "M236 108 H264 L258 88 H242 Z", "M240 176 H260",
    ],
    d: ["M98 190 H202", "M98 185 V195", "M202 185 V195"],
    dim: ["6′-0″", "1,80 m"],
    dimAt: [150, 190],
  },
  // Historic restoration: a Tudor gable, half-timbered, with its stone chimney
  "historic-restoration": {
    c: ["M44 108 L166 18", "M256 108 L134 18", "M10 100 H290"],
    m: [
      GROUND,
      "M64 176 V100 H236 V176",
      "M52 106 L150 30 L248 106",
      "M120 100 V54", "M150 100 V30", "M180 100 V54",
      "M120 100 L150 72 L180 100",
      "M64 120 L100 100", "M236 120 L200 100",
      "M210 74 V40 H228 V88",
      "M124 118 H176 V150 H124 Z", "M141 118 V150", "M159 118 V150", "M124 134 H176",
      "M84 176 V146 a10 10 0 0 1 20 0 V176",
    ],
    d: ["M64 190 H236", "M64 185 V195", "M236 185 V195"],
    dim: ["28′-0″", "8,50 m"],
    dimAt: [150, 190],
  },
};

/** One elevation sheet. Lines get their order (`--i`) so the CSS lays them down one after another. */
export function ElevationSvg({ slug, metric }: { slug: string; metric?: boolean }) {
  const e = ELEVATIONS[slug];
  if (!e) return null;
  let i = 0;
  return (
    <svg viewBox="0 0 300 200" className="elev-svg" aria-hidden focusable="false">
      <g className="elev-c">
        {e.c.map((d) => (
          <path key={d} d={d} pathLength={1} style={{ "--i": i++ } as React.CSSProperties} />
        ))}
      </g>
      <g className="elev-m">
        {e.m.map((d) => (
          <path key={d} d={d} pathLength={1} style={{ "--i": i++ } as React.CSSProperties} />
        ))}
      </g>
      <g className="elev-d" style={{ "--i": i } as React.CSSProperties}>
        {e.d.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
        <text x={e.dimAt[0]} y={e.dimAt[1] + 3.2} textAnchor="middle">
          {metric ? e.dim[1] : e.dim[0]}
        </text>
      </g>
    </svg>
  );
}
