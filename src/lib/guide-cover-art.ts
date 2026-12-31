import { coverDrawing } from './atlas-cover-art.ts';

const {
  board,
  bolt,
  box,
  civicBuilding,
  coins,
  cylinder,
  dot,
  face,
  flat,
  ink,
  lines,
  oval,
  paper,
  plate,
  r,
  repeat,
  shape,
} = coverDrawing;

function bank() {
  let t = civicBuilding();
  t += coins(114, 231, 6, 26) + coins(146, 249, 4, 22) + coins(334, 212, 7, 23) + coins(300, 238, 3, 23);
  t += shape(
    'M82 170l-27 13 32 16m-3 -10 3 10 -16 1M359 176l27 -13 -32 -16m3 10 -3 -10 16 -1',
    'none',
    ink,
    2.1,
  );
  return t;
}
function world() {
  let t = board() + cylinder(220, 219, 100, 14, 12, 8, 21, ink, 1.8);
  t +=
    oval(220, 219, 90, 44, 6, 85, 1.4) +
    oval(220, 219, 67, 33, 12, 66, 1.2) +
    repeat(44, (i) => {
      const a = (i * Math.PI) / 22;
      const pl = (d: number) => r(220 + d * Math.cos(a)) + ' ' + r(219 + d * 0.49 * Math.sin(a));
      return shape('M' + pl(88) + 'L' + pl(i % 4 ? 81 : 74), 'none', i % 4 ? 50 : 98, 1.3);
    });
  t += cylinder(220, 207, 48, 13, 22, 10, 26) + cylinder(220, 175, 18, 36, 26, 10, 41);
  t += shape('M111 158 C68 155 47 133 136 92 C215 54 363 35 375 73 C389 104 349 124 337 133', 'none', 63, 1.6);
  let globe = oval(0, 0, 96, 96, 8, ink, 2.2) + oval(0, 0, 88, 96, 12, 61, 1.7);
  globe += shape(
    'M-80 -43 -58 -70 -34 -80 -31 -61 -13 -61 -7 -50 -26 -35 -33 -14 -51 -20 -57 -6 -37 11 -15 20 -13 32 -29 44 -42 62 -45 72 -56 64 -60 40 -72 22 -61 11 -78 -10 -86 -23Z',
    42,
    82,
    1.25,
  );
  globe += shape(
    'M-5 -14 5 -34 22 -35 19 -44 30 -61 38 -65 41 -52 63 -49 80 -35 84 -22 71 -16 70 -2 58 7 52 -2 49 -10 30 -16 43 2 59 16 43 26 39 48 26 67 19 67 14 29 -6 22 -15 5Z',
    54,
    86,
    1.5,
  );
  globe += shape(
    'M6 -44l-5 -11 8 -6 3 12ZM-37 -85 -14 -90 2 -85 -19 -72Z M53 47l5 -15 3 3 -2 12Z',
    45,
    90,
    1.3,
  );
  globe += [36, 69].map((rx) => oval(0, 0, rx, 96, 'none', 70, 1.2)).join('');
  globe += shape(
    'M0 -96V96 M-96 0H96 M-81 -52Q0 -29 81 -52M-81 52Q0 29 81 52M-54 -79Q0 -66 54 -79M-54 79Q0 66 54 79',
    'none',
    76,
    1.4,
  );
  globe += shape('M-96 0A96 96 0 0 1 43 -86', 'none', paper, 1.95);
  t += `<g transform="translate(220 115) rotate(15)">${globe}</g>`;
  t +=
    shape('M83 125C-19 207 285 190 365 98', 'none', ink, 2.6) +
    shape('M119 144C43 189 127 203 227 177 S405 110 367 95', 'none', 68, 1.1);
  for (const [x, y] of [
    [109, 173],
    [267, 156],
    [346, 115],
  ])
    t += dot(x, y, 7, 15) + oval(x, y, 6, 6, 4, ink, 2) + dot(x, y, 2.6, paper);
  return t;
}
function skyline() {
  let s = board() + plate(-82, -67, 164, 136, 9);
  function tower(x: number, y: number, a: number, b: number, h: number, n: number, antenna: boolean) {
    let t = box(x, y, 9, a, b, h, 37, 11, 5, 1.9);
    const z = 9 + h;
    t +=
      flat(x + 4, y + 4, z, a - 8, b - 8, 20, ink, 1.3) +
      box(x + 8, y + 7, z, a * 0.48, b * 0.54, 7, 39, 12, 7, 1.2);
    for (let k = 0; k < n; k++) {
      const Z = 13 + k * ((h - 6) / n);
      for (let j = 0; j < 4; j++) {
        const X = x + 3 + (j * (a - 5)) / 4,
          Y = y + 3 + (j * (b - 5)) / 4;
        t += face(
          [
            [X, y + b, Z],
            [X + 6, y + b, Z],
            [X + 6, y + b, Z + 7],
            [X, y + b, Z + 7],
          ],
          (k + j * 3) % 7 === 2 ? 74 : 31,
          63,
          0.88,
        );
        t += face(
          [
            [x + a, Y, Z],
            [x + a, Y + 6, Z],
            [x + a, Y + 6, Z + 7],
            [x + a, Y, Z + 7],
          ],
          (k + j * 5) % 9 === 3 ? 69 : 16,
          50,
          0.92,
        );
      }
    }
    if (antenna)
      t +=
        lines(
          [
            [x + a / 2, y + b / 2, z + 7],
            [x + a / 2, y + b / 2, z + 33],
          ],
          ink,
          2.1,
        ) + bolt([x + a / 2, y + b / 2, z + 33], 3, paper);
    return t;
  }
  s +=
    tower(-66, -46, 42, 38, 77, 6, false) +
    tower(-12, -38, 48, 50, 136, 11, true) +
    tower(37, -54, 36, 37, 90, 7, false);
  s += tower(-62, 4, 44, 44, 48, 4, false);
  const panel =
    shape('M-79 -48H75L82 -41V46H-79Z', 3, ink, 2) +
    shape('M-71 -40H74V38H-71Z', 10, 65, 1.3) +
    repeat(4, (i) => shape('M-71 ' + (i * 15 - 24) + 'h144', 'none', 33, 1)) +
    [
      [-54, 9, 23],
      [-34, -7, 11],
      [-14, -3, 19],
      [6, -11, 11],
      [26, -26, -5],
      [46, -19, 1],
      [62, -25, -10],
    ]
      .map(
        ([x, y, z], i) =>
          shape(`M${x} ${y - 9}V${z + 9}`, 'none', ink, 2.1) +
          shape(`M${x - 5} ${y}h10V${z}h-10Z`, i === 1 || i === 4 ? paper : i % 2 ? 7 : 74, ink, 1.7),
      )
      .join('');
  return s + `<g transform="matrix(.96 -.42 0 1.04 298 197)">${panel}</g>`;
}
function blocks() {
  let s = board() + plate(-71, -71, 142, 142, 7);
  function cube(x: number, y: number, z: number, a: number) {
    let t =
      box(x, y, z, a, a, a, 29, 14, 6, 1.8) +
      flat(x + a * 0.12, y + a * 0.12, z + a, 0.76 * a, 0.76 * a, 16, 74, 1.25);
    t += flat(x + a * 0.3, y + a * 0.3, z + a, 0.4 * a, 0.4 * a, 58, ink, 1.15);
    for (const k of [0.1, 0.18])
      t += lines(
        [
          [x, y + a, z + a * k],
          [x + a, y + a, z + a * k],
          [x + a, y, z + a * k],
        ],
        65,
        1,
      );
    return t;
  }
  for (const [u, v] of [
    [-117, 0],
    [0, -117],
    [100, 0],
    [0, 100],
  ]) {
    s +=
      lines(
        [
          [0, 0, 9],
          [u, v, 9],
        ],
        86,
        2.2,
      ) + bolt([u * 0.72, v * 0.72, 9], 3, paper);
  }
  s += cube(-135, -17, 9, 34) + cube(-17, -135, 9, 34);
  s += box(-58, -58, 7, 116, 116, 9, 16, 29, 5) + cube(-46, -46, 40, 92);
  s +=
    lines(
      [
        [-46, 46, 103],
        [46, 46, 103],
        [46, -46, 103],
      ],
      67,
      1,
    ) + repeat(6, (i) => bolt([-35 + 7 * i, 46, 60], 1.9, 88));
  s += cube(-17, 96, 7, 34) + cube(96, -17, 7, 34);
  const shield =
    shape('M0 -48Q16 -34 44 -31V4C44 34 21 51 0 64C-21 51 -44 34 -44 4V-31Q-16 -34 0 -48Z', 30, ink, 2) +
    shape('M0 -39Q14 -27 36 -24V3Q36 33 0 54Q-36 33 -36 3V-24Q-14 -27 0 -39Z', 6, ink, 1.3) +
    shape('M-19 4 -5 19 21 -10', 'none', paper, 5.9);
  return s + `<g transform="matrix(.94 -.32 0 1 276 165)">${shield}</g>`;
}
function identity() {
  let s = board() + plate(-75, -65, 150, 130, 6);
  const blank = 'M-121 -75H119Q128 -75 128 -66V70Q128 78 120 78H-120Q-128 78 -128 69V-67Q-128 -75 -121 -75Z';
  let c =
    shape(blank, 16, ink, 2) +
    shape('M-128 -55H128V-30H-128Z', 48, ink, 1.4) +
    repeat(4, (i) => shape(`M${69 + i * 11} -51v17`, 'none', paper, 2));
  c += oval(-68, 5, 21, 23, 59, ink, 1.7) + shape('M-105 55q2 -29 37 -29t37 29Z', 56, ink, 2);
  c += repeat(4, (i) =>
    shape(`M-8 ${i * 13 - 6}h${i === 0 ? 94 : i === 2 ? 76 : 49}`, 'none', i ? 72 : paper, i === 0 ? 4 : 2.5),
  );
  c += repeat(15, (i) => shape(`M${-8 + i * 4} 46v13`, 'none', 77, (i % 3) + 1));
  return (
    s +
    `<g transform="matrix(.95 -.39 0 1 210 148)"> <g transform="translate(16 -18)">${shape(blank, 5, ink, 2)}</g>${c}</g>` +
    oval(312, 192, 42, 44, 8, ink, 1.9) +
    oval(312, 192, 35, 37, 24, ink, 1.5) +
    shape('M295 193 307 206 331 178', 'none', paper, 6)
  );
}

// Only these local drawing functions contribute markup to the SVG sprite.
const illustrations = [
  ['macro', world, 'translate(27 10) scale(.95)'],
  ['fed', bank, ''],
  ['marches', skyline, ''],
  ['crypto', blocks, 'translate(19 0)'],
  ['identity', identity, 'translate(11 10) scale(.95)'],
] as const;
export const guideDrawings = illustrations.map(([id, draw, transform], i) => {
  const marks = [
    [40, 101],
    [98, 49],
    [54, 227],
    [368, 57],
    [406, 133],
    [350, 262],
    [103, 277],
    [305, 32],
  ]
    .map(([x, y], j) => ((i + j) % 3 === 1 ? '' : shape(`M${x - 4} ${y}h8m-4 -4v8`, 'none', 73, 1.75)))
    .join('');
  return {
    id,
    transform, // Reuse a single symbol at both sizes. Small drawings need a slightly heavier stroke.
    shapes: (marks + draw()).replace(/stroke-width="([\d.]+)"/g, 'stroke-width="var(--guide-line, $1)"'),
  };
});
