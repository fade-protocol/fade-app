// The pixel F: a solid letter with a violet offset, whose upper-right corner dissolves into
// pixels of two sizes. The one dispersion of the brand ("dispersion A"): copy it from the brand
// files, never redraw it.
export const PAPER = "#f2f0eb";
export const VIOLET = "#7c5cff";

/** The mark's square grid: the 16 x 21 unit mark sits 5 units in and 3 down. */
export const LOGO_GRID = 26;
/** The left edge of the letter on the grid, so a caller can align the letter, not the box. */
export const LOGO_INSET = 5;

/** [x, y, w, h, colour] on the grid, in paint order: the violet offset, the letter, the pixels. */
export const LOGO_BLOCKS: [number, number, number, number, string][] = [
  [6, 11, 9, 3, VIOLET],
  [6, 14, 3, 10, VIOLET],
  [9, 16, 5, 3, VIOLET],
  [5, 10, 9, 3, PAPER],
  [5, 13, 3, 10, PAPER],
  [8, 15, 5, 3, PAPER],
  [14, 7, 2, 2, PAPER],
  [16, 5, 2, 2, VIOLET],
  [15, 16, 2, 2, VIOLET],
  [17, 14, 2, 2, PAPER],
  [13, 3, 1, 1, PAPER],
  [12, 4, 1, 1, VIOLET],
  [17, 11, 1, 1, PAPER],
  [17, 12, 1, 1, VIOLET],
  [20, 7, 1, 1, PAPER],
  [13, 19, 1, 1, PAPER],
];

export function LogoMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${LOGO_GRID} ${LOGO_GRID}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      shapeRendering="crispEdges"
    >
      {title && <title>{title}</title>}
      {LOGO_BLOCKS.map(([x, y, w, h, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={c} />
      ))}
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <LogoMark size={30} />
      <span>FADE</span>
    </span>
  );
}
