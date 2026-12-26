/**
 * A3Flow Modular Geometry Engine
 * ------------------------------
 * Faithful TypeScript port of a3flow_modular_pattern_system.html.
 * Coordinate System: 100 x 100 units per module.
 * Ports on all 4 edges: 40, 50, 60 (bundle width = 25u, stroke = 5u, gap = 5u).
 * All curves maintain exact parallel spacing (d = 10u center-to-center).
 */

export type ModuleId = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type ActiveModuleId = Exclude<ModuleId, 0>;

export const STROKE_W = 5;
export const LINES = [40, 50, 60] as const;

const CHAMFER_CX = 8;
const CHAMFER_CY = 26;
const SQRT2_HALF = Math.SQRT1_2;

export interface ModuleSpec {
  id: ActiveModuleId;
  code: string;
  name: string;
  desc: string;
}

export const MODULE_SPECS: readonly ModuleSpec[] = [
  {
    id: 1,
    code: "M-01",
    name: "Overpass H",
    desc: "Horizontal continuity · vertical underpass",
  },
  {
    id: 2,
    code: "M-02",
    name: "Overpass V",
    desc: "Vertical continuity · horizontal underpass",
  },
  {
    id: 3,
    code: "M-03",
    name: "Arc 90° A",
    desc: "Concentric quadrant turn (NW / SE)",
  },
  {
    id: 4,
    code: "M-04",
    name: "Arc 90° B",
    desc: "Concentric quadrant turn (NE / SW)",
  },
  {
    id: 5,
    code: "M-05",
    name: "Chamfer 45° A",
    desc: "Diagonal transition (NW / SE)",
  },
  {
    id: 6,
    code: "M-06",
    name: "Chamfer 45° B",
    desc: "Diagonal transition (NE / SW)",
  },
] as const;

export interface LineDescriptor {
  kind: "line";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface PathDescriptor {
  kind: "path";
  d: string;
  transform?: string;
}

export type GeometryPrimitive = LineDescriptor | PathDescriptor;

/**
 * Generates SVG path data for a concentric chamfered corner connecting
 * Left edge (0, p) to Top edge (p, 0) where p in {40, 50, 60}.
 */
export function buildNWChamferPath(p: number): string {
  const r = p - CHAMFER_CY; // 14, 24, 34
  const x1 = CHAMFER_CX;
  const y1 = p;
  const x2 = CHAMFER_CX + r * SQRT2_HALF;
  const y2 = CHAMFER_CY + r * SQRT2_HALF;
  const x3 = CHAMFER_CY + r * SQRT2_HALF;
  const y3 = CHAMFER_CX + r * SQRT2_HALF;
  const x4 = p;
  const y4 = CHAMFER_CX;

  return `M 0 ${p} L ${x1.toFixed(3)} ${y1.toFixed(3)} A ${r} ${r} 0 0 0 ${x2.toFixed(3)} ${y2.toFixed(3)} L ${x3.toFixed(3)} ${y3.toFixed(3)} A ${r} ${r} 0 0 0 ${x4.toFixed(3)} ${y4.toFixed(3)} L ${p} 0`;
}

/**
 * Returns structured SVG primitives for one of the 6 official A3Flow modules
 * within the 0..100 coordinate matrix.
 */
export function getModulePrimitives(id: ModuleId): GeometryPrimitive[] {
  const primitives: GeometryPrimitive[] = [];

  if (id === 1) {
    // M-01: Horizontal Overpass (Continuous H, Interrupted V)
    for (const p of LINES) {
      primitives.push({ kind: "line", x1: 0, y1: p, x2: 100, y2: p });
      primitives.push({ kind: "line", x1: p, y1: 0, x2: p, y2: 28 });
      primitives.push({ kind: "line", x1: p, y1: 72, x2: p, y2: 100 });
    }
  } else if (id === 2) {
    // M-02: Vertical Overpass (Continuous V, Interrupted H)
    for (const p of LINES) {
      primitives.push({ kind: "line", x1: p, y1: 0, x2: p, y2: 100 });
      primitives.push({ kind: "line", x1: 0, y1: p, x2: 28, y2: p });
      primitives.push({ kind: "line", x1: 72, y1: p, x2: 100, y2: p });
    }
  } else if (id === 3) {
    // M-03: Concentric 90° Arcs — NW & SE
    for (const r of LINES) {
      primitives.push({ kind: "path", d: `M 0 ${r} A ${r} ${r} 0 0 0 ${r} 0` });
      primitives.push({
        kind: "path",
        d: `M ${100 - r} 100 A ${r} ${r} 0 0 1 100 ${100 - r}`,
      });
    }
  } else if (id === 4) {
    // M-04: Concentric 90° Arcs — NE & SW
    for (const r of LINES) {
      primitives.push({
        kind: "path",
        d: `M ${100 - r} 0 A ${r} ${r} 0 0 0 100 ${r}`,
      });
      primitives.push({
        kind: "path",
        d: `M 0 ${100 - r} A ${r} ${r} 0 0 1 ${r} 100`,
      });
    }
  } else if (id === 5) {
    // M-05: Concentric 45° Diagonal Chamfers — NW & SE
    for (const p of LINES) {
      const d = buildNWChamferPath(p);
      primitives.push({ kind: "path", d });
      primitives.push({ kind: "path", d, transform: "rotate(180 50 50)" });
    }
  } else if (id === 6) {
    // M-06: Concentric 45° Diagonal Chamfers — NE & SW
    for (const p of LINES) {
      const d = buildNWChamferPath(p);
      primitives.push({ kind: "path", d, transform: "rotate(90 50 50)" });
      primitives.push({ kind: "path", d, transform: "rotate(270 50 50)" });
    }
  }

  return primitives;
}

export function cycleModuleId(id: ModuleId): ActiveModuleId {
  if (id === 0) return 1;
  return ((id % 6) + 1) as ActiveModuleId;
}

export function cloneMatrix(matrix: ModuleId[][]): ModuleId[][] {
  return matrix.map((row) => [...row]);
}

/** Curated 5x5 matrix for the Hero interactive triple-line flow field. */
export const HERO_MATRIX: ModuleId[][] = [
  [3, 5, 1, 4, 6],
  [6, 2, 3, 5, 1],
  [1, 4, 6, 2, 3],
  [5, 3, 4, 6, 2],
  [4, 1, 5, 3, 6],
];

/** Single-row architectural divider ribbon separating Studio and Expertise. */
export const RIBBON_MATRIX: ModuleId[][] = [[3, 4, 5, 6, 1, 3, 4, 5]];

/** Genuinely seamless 4x4 repeating macro-tile from the specification. */
export const SEAMLESS_MATRIX: ModuleId[][] = [
  [3, 5, 1, 4],
  [6, 2, 3, 5],
  [1, 4, 6, 2],
  [5, 3, 4, 6],
];

/** Four art-directed compositions matching Deliverables B (Comp 01–04) for Selected Works. */
export const WORK_MATRICES: readonly {
  matrix: ModuleId[][];
  crop?: { x: number; y: number; w: number; h: number };
  showCellGrid?: boolean;
  inverted?: boolean;
}[] = [
  {
    // Comp 01: Harmonic Flow Cadence
    matrix: [
      [3, 4, 5, 6, 3, 4],
      [4, 3, 6, 5, 4, 3],
      [5, 6, 3, 4, 5, 6],
      [6, 5, 4, 3, 6, 5],
    ],
  },
  {
    // Comp 02: Architectural Overpass System
    matrix: [
      [4, 1, 2, 1, 2, 3],
      [2, 3, 1, 2, 4, 1],
      [1, 4, 2, 1, 3, 2],
      [3, 2, 1, 2, 1, 4],
    ],
    inverted: true,
  },
  {
    // Comp 03: Monumental Supergraphic Crop
    matrix: [
      [5, 2, 4],
      [3, 6, 1],
    ],
    crop: { x: 24, y: 14, w: 236, h: 158 },
  },
  {
    // Comp 04: Sparse Editorial Composition
    matrix: [
      [0, 3, 5, 0, 0, 4],
      [0, 6, 2, 1, 0, 0],
      [0, 0, 0, 5, 1, 3],
      [0, 0, 4, 0, 6, 2],
    ],
    showCellGrid: true,
  },
];

export interface LabPreset {
  id: string;
  label: string;
  note: string;
  matrix: ModuleId[][];
}

/** 6x3 interactive presets for the full-bleed Experimental Lab playground. */
export const LAB_PRESETS: readonly LabPreset[] = [
  {
    id: "harmonic",
    label: "Harmonic",
    note: "Balanced mix of weaves, 90° arcs, and 45° diagonal chamfers.",
    matrix: [
      [3, 5, 1, 4, 3, 5],
      [6, 2, 3, 5, 6, 2],
      [1, 4, 6, 2, 1, 4],
    ],
  },
  {
    id: "weave",
    label: "Weave",
    note: "Interlocking horizontal and vertical overpasses framed by quadrant arcs.",
    matrix: [
      [4, 1, 2, 3, 4, 1],
      [2, 3, 1, 4, 2, 3],
      [1, 4, 2, 1, 3, 4],
    ],
  },
  {
    id: "diagonal",
    label: "Diagonal",
    note: "Directional 45° chamfer tension for high-velocity visual transitions.",
    matrix: [
      [5, 6, 5, 6, 5, 6],
      [6, 5, 6, 5, 6, 5],
      [5, 6, 5, 6, 5, 6],
    ],
  },
  {
    id: "sparse",
    label: "Sparse",
    note: "Restrained placement opening deliberate Swiss negative space.",
    matrix: [
      [3, 5, 0, 4, 0, 6],
      [0, 2, 1, 0, 5, 0],
      [6, 0, 3, 5, 0, 4],
    ],
  },
];

/** Builds a clean standalone SVG document string for exporting the active matrix. */
export function serializeMatrixToSvg(
  matrix: ModuleId[][],
  strokeColor: string,
): string {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  const width = cols * 100;
  const height = rows * 100;
  const body = matrix
    .map((row, r) =>
      row
        .map((cellId, c) => {
          if (cellId === 0) return "";
          const prims = getModulePrimitives(cellId)
            .map((p) =>
              p.kind === "line"
                ? `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" fill="none" stroke="${strokeColor}" stroke-width="${STROKE_W}" stroke-linecap="round" stroke-linejoin="round" />`
                : `<path d="${p.d}"${p.transform ? ` transform="${p.transform}"` : ""} fill="none" stroke="${strokeColor}" stroke-width="${STROKE_W}" stroke-linecap="round" stroke-linejoin="round" />`,
            )
            .join("\n    ");
          return `  <g transform="translate(${c * 100}, ${r * 100})">\n    ${prims}\n  </g>`;
        })
        .filter(Boolean)
        .join("\n"),
    )
    .filter(Boolean)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n  <defs>\n    <clipPath id="a3flow-tile-clip">\n      <rect x="0" y="0" width="${width}" height="${height}" />\n    </clipPath>\n  </defs>\n  <g clip-path="url(#a3flow-tile-clip)">\n${body}\n  </g>\n</svg>`;
}
