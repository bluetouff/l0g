// Atlas collection drawings. Projected directly in local SVG coordinates.
type Paint = number | 'currentColor' | 'var(--color-bright)' | 'none';
type Point = [number, number, number?];
const r = (n: number) => +n.toFixed(2),
  repeat = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const point = ([x, y, z = 0]: Point): [number, number] => [r(220 + x - y), r(195 + 0.49 * (x + y) - z)];
const p = (v: Point) => point(v).join(' ');
const ink = 'currentColor',
  surface = 'var(--color-surface)',
  paper = 'var(--color-bright)';
const tone = (n: Paint) =>
  typeof n === 'number'
    ? n === 0
      ? surface
      : n === 100
        ? ink
        : `color-mix(in srgb,currentColor ${n}%,var(--color-surface))`
    : n;
const shape = (d: string, fill: Paint = 'none', s: Paint = ink, w = 1.5) =>
  `<path d="${d}" fill="${tone(fill)}" stroke="${tone(s)}" stroke-width="${w}"/>`;
const lines = (pts: Point[], q: Paint = ink, w = 1.55) => shape('M' + pts.map(p).join('L'), 'none', q, w);
const face = (pts: Point[], f: Paint, s: Paint = ink, w = 1.42) =>
  shape('M' + pts.map(p).join('L') + 'Z', f, s, w);
const flat = (x: number, y: number, z: number, a: number, b: number, ...colors: [Paint, Paint?, number?]) =>
  face(
    [
      [x, y, z],
      [x + a, y, z],
      [x + a, y + b, z],
      [x, y + b, z],
    ],
    ...colors,
  );
const oval = (x: number, y: number, a: number, b: number, fill: Paint, s: Paint = ink, w = 1.45) =>
  `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${a}" ry="${b}" fill="${tone(fill)}" stroke="${tone(s)}" stroke-width="${w}"/>`;
const dot = (x: number, y: number, rad = 2, c: Paint = ink) => oval(x, y, rad, rad, c, 'none');
const bolt = (v: Point, r = 1.85, f: Paint = ink) => dot(...point(v), r, f);
const box = (
  x: number,
  y: number,
  z: number,
  a: number,
  b: number,
  h: number,
  top = 18,
  left = 12,
  right = 5,
  w = 1.35,
  s: Paint = ink,
) => {
  let X = x + a,
    Y = y + b,
    Z = z + h;
  return (
    face(
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
      left,
      s,
      w,
    ) +
    face(
      [
        [X, Y, z],
        [X, y, z],
        [X, y, Z],
        [X, Y, Z],
      ],
      right,
      s,
      w,
    ) +
    flat(x, y, Z, a, b, top, s, w)
  );
};
const lift = (dx: number, dy: number, k: number, content: string) =>
  `<g transform="translate(${dx} ${dy}) scale(${k})">${content}</g>`;
const cylinder = (
  x: number,
  y: number,
  R: number,
  H: number,
  top = 18,
  left = 10,
  shine = 28,
  line: Paint = ink,
  w = 1.5,
) => {
  const h = R * 0.49;
  return (
    shape(`M${x - R} ${y}v${H}a${R} ${h} 0 0 0 ${R * 2} 0v-${H}Z`, left, line, w) +
    shape(
      `M${x - R * 0.83} ${y}v${H + h * 0.55}q${R * 0.28} ${h * 0.38} ${R * 0.61} ${h * 0.418}V${y}Z`,
      shine,
      'none',
    ) +
    shape(`M${x + R * 0.67} ${y}v${H + h * 0.732}q${R * 0.15} -2 ${R * 0.22} -${h * 0.282}V${y}Z`, 3, 'none') +
    oval(x, y, R, r(h), top, line, w)
  );
};
function plate(x: number, y: number, s: number, t = s, h = 6) {
  return (
    flat(x + 3, y + 3, -2, s, t, 8, 'none') +
    box(x, y, 0, s, t, h, 8, 19, 3, 1.3, 70) +
    flat(x + 4, y + 4, h + 0.1, s - 8, t - 8, 6, 46, 0.8)
  );
}
function board() {
  const traces: Point[][] = [
    [
      [-51, 27],
      [-82, 27],
      [-100, 45],
      [-148, 45],
    ],
    [
      [-51, 34],
      [-76, 34],
      [-97, 55],
      [-129, 55],
    ],
    [
      [-33, 53],
      [-33, 78],
      [-53, 98],
      [-87, 98],
    ],
    [
      [-24, 55],
      [-24, 82],
      [-39, 97],
      [-39, 128],
    ],
    [
      [24, 55],
      [24, 80],
      [43, 99],
      [43, 132],
    ],
    [
      [31, 55],
      [31, 74],
      [57, 100],
      [93, 100],
    ],
    [
      [55, 36],
      [72, 36],
      [94, 58],
      [127, 58],
    ],
    [
      [55, 27],
      [80, 27],
      [100, 47],
      [151, 47],
    ],
  ];
  return (
    traces
      .map(
        (pts, i) =>
          lines(pts, i % 2 ? 70 : 45, i % 2 ? 1.5 : 1.9) +
          bolt(pts[pts.length - 1], i % 2 ? 2.45 : 3.1, i % 2 ? 80 : 60),
      )
      .join('') +
    repeat(
      3,
      (i) =>
        lines(
          [
            [-50, 6 - i * 8],
            [-95, 6 - i * 8],
            [-109, -8 - i * 8],
          ],
          50,
          1.1,
        ) +
        lines(
          [
            [6 - i * 8, -50],
            [6 - i * 8, -95],
            [-8 - i * 8, -109],
          ],
          50,
          1.1,
        ),
    )
  );
}
function server(x: number, y: number, n: number) {
  const a = 53,
    b = 44;
  return (
    plate(x - 5, y - 5, a + 10, b + 10, 5) +
    repeat(n, (i) => {
      const z = 8 + i * 14;
      return (
        box(x, y, z, a, b, 11, 22, 6, 10, 1.4) +
        lines(
          [
            [x + 4, y + b, z + 5.4],
            [x + 23, y + b, z + 5.4],
          ],
          95,
          2.1,
        ) +
        repeat(3, (j) => bolt([x + 37 + j * 5, y + b, z + 5.4], 1.28, j === 1 ? paper : ink)) +
        shape(
          repeat(7, (j) => `M${p([x + a, y + 8 + j * 4.5, z + 2])}v-5.5`),
          'none',
          60,
          0.88,
        )
      );
    }) +
    repeat(7, (i) =>
      lines(
        [
          [x + 7 + i * 4, y + 9, 5 + n * 14],
          [x + 7 + i * 4, y + 32, 5 + n * 14],
        ],
        65,
        1.1,
      ),
    )
  );
}
function chip() {
  let c = board() + server(-95, -19, 5) + server(-27, -89, 7) + server(32, -55, 4);
  // The interposer and its four pin banks.
  c +=
    plate(-31, -22, 103, 103, 6) + box(-28, -19, 9, 97, 97, 7, 12, 30, 4) + box(-25, -16, 16, 91, 91, 2, 6, 5, 4);
  for (let i = 0; i < 14; i++) {
    const a = -18 + i * 5.9;
    c +=
      lines(
        [
          [a, 59, 19],
          [a, 73, 19],
        ],
        70,
        2.9,
      ) +
      lines(
        [
          [51, a + 9, 19],
          [64, a + 9, 19],
        ],
        70,
        2.9,
      ) +
      lines(
        [
          [a, -16, 19],
          [a, -1, 19],
        ],
        70,
        2.9,
      ) +
      lines(
        [
          [-25, a + 9, 19],
          [-11, a + 9, 19],
        ],
        70,
        2.9,
      ) +
      lines(
        [
          [a, 78, 13],
          [a, 78, 10],
        ],
        80,
        1.75,
      ) +
      lines(
        [
          [69, a + 9, 13],
          [69, a + 9, 10],
        ],
        80,
        1.75,
      );
  }
  c += box(-12, -3, 19, 65, 65, 12, 46, 15, 12, 1.8) + flat(-9, 0, 31, 59, 59, 4, ink, 1.1);
  c += repeat(4, (i) =>
    repeat(4, (j) => flat(-5 + i * 13, 4 + j * 13, 31, 11.1, 11.1, (i + j) % 3 === 0 ? 67 : 33, 86, 0.74)),
  );
  c += repeat(4, (i) => bolt([i % 2 ? -26 : 67, i < 2 ? -17 : 76, 16], 1.8, paper));
  return c;
}
function coins(x: number, y: number, n: number, R = 22) {
  return (
    repeat(n, (i) => {
      let cy = y - i * 6;
      return (
        cylinder(x, cy, R, 5.8, 28, 8, 29, ink, 1.18) +
        shape(
          repeat(9, (j) => {
            let t = ((j + 1) * Math.PI) / 10;
            return `M${r(x + Math.cos(t) * R)} ${r(cy + Math.sin(t) * 0.49 * R + 1.1)}v3.7`;
          }),
          'none',
          64,
          0.8,
        )
      );
    }) +
    oval(x, y - (n - 1) * 6, R * 0.78, R * 0.37, 17, 95, 1.1) +
    shape(`M${x - 7} ${y - (n - 1) * 6}l7 -4 7 4-7 4Z`, 78, 'none')
  );
}
function loans() {
  let t = board() + plate(-56, -70, 127, 148);
  for (let j = 0; j < 3; j++) {
    const z = j * 35 + 9,
      x = -48 + j * 1.25,
      y = -61 - j * 1.25,
      w = 110,
      h = 128;
    t += box(x, y, z, w, h, 21, 28 - j * 5, 12 + j * 4, 5 + j * 3, 1.7);
    t += repeat(
      4,
      (i) =>
        lines(
          [
            [x + 1, y + h, z + 3.6 + i * 4.2],
            [x + w - 1, y + h, z + 3.6 + i * 4.2],
          ],
          69,
          0.8,
        ) +
        lines(
          [
            [x + w, y + 1, z + 3.6 + i * 4.2],
            [x + w, y + h - 1, z + 3.6 + i * 4.2],
          ],
          56,
          0.9,
        ),
    );
    t += face(
      [
        [x + 65, y + h, z],
        [x + 81, y + h, z],
        [x + 81, y + h, z + 21],
        [x + 65, y + h, z + 21],
      ],
      67,
      ink,
      1,
    );
    t += face(
      [
        [x + w, y + 30, z],
        [x + w, y + 54, z],
        [x + w, y + 54, z + 21],
        [x + w, y + 30, z + 21],
      ],
      34,
      ink,
      1,
    );
  }
  t += flat(-40, -59, 100, 98, 118, 12, ink, 1.2);
  t +=
    flat(-33, -52, 100, 17, 18, 70, 95, 1.2) +
    repeat(2, (i) =>
      lines(
        [
          [-9, -49 + 8 * i, 100],
          [39 - i * 12, -49 + 8 * i, 100],
        ],
        ink,
        i === 0 ? 3.5 : 1.4,
      ),
    );
  t += lines(
    [
      [-32, -26, 100],
      [51, -26, 100],
    ],
    85,
    1.3,
  );
  t += repeat(5, (i) =>
    lines(
      [
        [-32, -14 + i * 8, 100],
        [i === 4 ? 7 : 47, -14 + i * 8, 100],
      ],
      80,
      1.45,
    ),
  );
  t += shape('M138 102q7 -2 17 10c6 7 -5 5 1 -2q3 -4 5 3c3 7 5 -1 8 3l6 5', 'none', ink, 2);
  // Embossed seal on the loan agreement.
  t +=
    oval(...point([32, 36, 101]), 18, 9, 35, 100, 1.7) +
    oval(...point([32, 36, 101]), 14, 6.4, 8, 88, 0.95) +
    lines(
      [
        [26, 37, 101],
        [32, 41, 101],
        [38, 31, 101],
      ],
      100,
      2.1,
    );
  t += coins(93, 201, 4, 24) + coins(135, 226, 7, 26) + coins(319, 209, 6, 25) + coins(360, 190, 3, 20);
  return t;
}

function silo(x: number, y: number, R: number, H: number) {
  let s = cylinder(x, y, R, H, 24, 10, 19, ink, 1.65);
  let h = r(0.49 * R);
  s += repeat(4, (i) =>
    shape(`M${x - R} ${y + (H * (i + 1)) / 4}a${R} ${h} 0 0 0 ${2 * R} 0`, 'none', i === 3 ? ink : 68, 1.2),
  );
  s += oval(x, y, R * 0.84, r(h * 0.83), 10, 80, 1.08) + cylinder(x, y - 4, 9, 5, 21, 5, 22, ink, 1);
  s +=
    repeat(8, (j) => {
      let a = (j * Math.PI) / 4;
      return shape(`M${r(x + Math.cos(a) * R)} ${r(y + Math.sin(a) * h)}v-8`, 'none', ink, 1.25);
    }) + oval(x, y - 8, R, h, 'none', 84, 1.25);
  s += shape(`M${x + R * 0.42} ${y + h * 0.9}v${H}m8 -${H + 2}v${H}`, 'none', ink, 1.8);
  s += repeat(Math.floor(H / 6), (i) =>
    shape(`M${x + R * 0.42} ${y + h * 0.9 + 4 + i * 6}l8 -2`, 'none', ink, 1.05),
  );
  return s;
}
function oil() {
  let s = board() + plate(-79, -76, 155, 154) + silo(272, 92, 48, 74) + silo(329, 141, 42, 61);
  // Loading pipes
  const pipe = 'M324 197v24l-62 30q-9 4 -14 -1l-25 -12v-19';
  s += shape(pipe, 'none', 95, 9) + shape(pipe, 'none', 0, 6) + shape(pipe, 'none', 42, 2);
  for (let i = 0; i < 4; i++) s += shape(`M${314 - i * 15} ${220 + 7.25 * i}l5 10`, 'none', 90, 2.4);
  // Pumpjack, derrick and walking beam
  s +=
    shape('M70 197l114 -56 60 28 -114 57Z', 26, ink, 1.8) +
    shape('M70 197v9l60 27v-7z', 12) +
    shape('M130 226l114 -57v7l-114 57Z', 6);
  s += shape('M115 189l41 -95 36 58 -8 3 -27 -45 -31 77z', 5);
  s +=
    shape('M137 201l43 -97 39 61 -10 5 -29 -47 -32 77z', 23, ink, 2.3) +
    shape('M115 189l22 12 43 -97 -24 -10Z', 5);
  s += repeat(3, (i) => shape(`M${122 + 10 * i} ${175 - 23 * i}l30 -12 -20 -10m-9 22l20 10`, 'none', 88, 1.8));
  s +=
    shape('M155 94l22 -11 24 11 -22 11z', 38) +
    shape('M155 94v11l24 11v-11z', 8) +
    shape('M179 105l22 -11v11l-22 11z', 15);
  s +=
    shape('M92 79l-6 102m15 -98 -5 102', 'none', ink, 2) +
    cylinder(92, 184, 9, 13, 16, 6, 36) +
    cylinder(92, 180, 4, 4);
  s += shape('M75 58l27 10 136 51 -27 -11Z', 50, ink, 1.5);
  s +=
    shape('M101 68l137 51v11l-139 -50Z', 14, ink, 2) + shape('M101 68l-20 -9 14 -6 157 59 -14 7Z', 40, ink, 1.6);
  s += shape('M238 119l14 -7v11l-14 7Z', 5);
  s += shape('M74 107q-8 -31 4 -76l25 10q-12 38 -6 75Z', 8, ink, 2);
  s += shape('M103 41l32 41 -38 34q-5 -43 6 -75Z', 29, ink, 2.1) + shape('M103 41l-25 -10 32 41 25 10z', 45, ink);
  s += shape('M78 40q-6 38 0 62m7 -58q-6 35 0 61m7 -58q-6 35 0 61', 'none', 75, 1.2);
  s += shape('M232 124l-13 51m24 -55 -13 52', 'none', 100, 3.8);
  s +=
    shape('M206 165l29 -13 9 21 -27 13Z', 3, 92, 1.5) +
    oval(224, 167, 10, 13, 19, ink, 2.1) +
    dot(224, 167, 3.4, ink);

  return s;
}
function civicBuilding() {
  let t = board() + plate(-79, -65, 156, 135);
  t +=
    box(-72, -61, 6, 140, 125, 6, 40, 9, 8) +
    box(-68, -57, 12, 132, 117, 6, 36, 9, 5) +
    box(-64, -53, 18, 124, 109, 6, 21, 9, 7);
  t += box(-55, -48, 24, 106, 82, 72, 8, 2, 9);
  t +=
    face(
      [
        [-18, 34, 24],
        [14, 34, 24],
        [14, 34, 70],
        [-18, 34, 70],
      ],
      26,
      ink,
      1.6,
    ) +
    lines(
      [
        [-2, 34, 24],
        [-2, 34, 70],
      ],
      85,
      1.4,
    );
  t += repeat(5, (i) =>
    face(
      [
        [51, -42 + 15 * i, 44],
        [51, -34 + 15 * i, 44],
        [51, -34 + 15 * i, 72],
        [51, -42 + 15 * i, 72],
      ],
      34,
      80,
      1.12,
    ),
  );
  for (let j = 0; j < 5; j++) {
    const u = -53 + j * 25,
      v = 44,
      [x, y] = point([u, v, 93]);
    t += box(u - 7, v - 7, 24, 14, 14, 6, 35, 13, 10);
    t += cylinder(x, y, 7.6, 61, 24, 9, 44, ink, 1.4);
    t += repeat(4, (i) => shape(`M${x - 4.8 + i * 3.2} ${y + 6}v57`, 'none', 75, 1.1));
    t += box(u - 7, v - 7, 90, 14, 14, 6, 39, 12, 8);
  }
  t +=
    box(-62, -54, 96, 118, 108, 5, 30, 30, 19) +
    box(-64, -56, 101, 122, 112, 7, 30, 12, 6) +
    box(-66, -58, 108, 126, 116, 3, 41, 20, 7);
  t += face(
    [
      [-66, 58, 111],
      [-3, 58, 146],
      [60, 58, 111],
    ],
    21,
    ink,
    1.7,
  );
  t += face(
    [
      [-55, 58, 114],
      [-3, 58, 141],
      [49, 58, 114],
    ],
    3,
    ink,
    1.2,
  );
  t += face(
    [
      [-66, 58, 111],
      [-66, -58, 111],
      [-3, -58, 146],
      [-3, 58, 146],
    ],
    48,
    ink,
    1.6,
  );
  t += face(
    [
      [-3, 58, 146],
      [-3, -58, 146],
      [60, -58, 111],
      [60, 58, 111],
    ],
    17,
    ink,
    2,
  );
  t += repeat(9, (i) =>
    lines(
      [
        [-3, 51 - i * 12, 146],
        [60, 51 - i * 12, 111],
      ],
      72,
      1.15,
    ),
  );
  t += oval(...point([-3, 58, 124]), 7, 6, 56, ink, 1.1);
  return t;
}

function civic() {
  let t = civicBuilding();
  // A tender document, with a folded corner and a seal.
  t += lift(
    273,
    125,
    0.98,
    `<g transform="skewY(-18)">
 ${shape('M-6 11h81v111H-6Z', 9, 70, 1.4)}
 ${shape('M0 5h81v111H0Z', 25, ink, 1.6)}
 ${shape('M5 0h63l20 20v91H5Z', 4, ink, 2)}
 ${shape('M68 0v21h20Z', 50)}
 ${shape('M17 19h36m-36 8h20', 'none', 100, 3)}
 ${repeat(6, (i) => shape(`M17 ${40 + i * 7.5}h${i === 5 ? 24 : 56}`, 'none', 76, 1.55))}
 ${shape('M17 95c3 -17 14 -18 6 -7s9 2 6 0q1 -3 4 2t7 -2', 'none', ink, 2)}
 ${shape('M58 97l-7 28 11 -6 7 11 4 -29 9 20 6 -11 11 2 -17 -25Z', 34, 97, 1.5)}
 ${oval(73, 90, 20, 20, 8, ink, 2)}
 ${oval(73, 90, 16, 16, 24, 94, 1.4)}
 ${shape('M65 90l6 6 11 -13', 'none', ink, 3.6)}
 </g>`,
  );
  return t;
}

// Build-time only. Each drawing uses fixed geometry and the surrounding card's theme.
export const atlasCovers = { ia: chip, credit: loans, petrole: oil, public: civic } as const;

// Shared geometry for the Guides illustrations, built entirely on the server.
export const coverDrawing = {
  board, bolt, box, civicBuilding, coins, cylinder, dot, face, flat, ink, lines,
  oval, paper, plate, r, repeat, shape,
} as const;
