import { coverDrawing as c } from './atlas-cover-art.ts';
type Paint = NonNullable<Parameters<typeof c.shape>[1]>;

const { shape, lines, box, oval: o, dot, repeat: n, cylinder: cy, plate, board, face, r, ink, paper } = c;
const g = (x: number, y: number, k: number, d: string, trans = '') =>
  `<g transform="translate(${x} ${y}) scale(${k}) ${trans}">${d}</g>`;
const l = (d: string, w = 2, t: Paint = ink) => shape(d, 'none', t, w),
  p = (d: string, f: Paint = 12, w = 2, t: Paint = ink) => shape(d, f, t, w);
const a = (x: number, y: number, rad: number, angle: number, h = 1): [number, number] => [
    r(x + rad * Math.cos(angle)),
    r(y + rad * h * Math.sin(angle)),
  ],
  xy = (...v: Parameters<typeof a>) => a(...v).join(' ');
const star = (x: number, y: number, rad: number, fill: Paint = ink) =>
  p(
    'M' +
      Array.from({ length: 10 }, (_, i) => xy(x, y, i % 2 ? rad * 0.44 : rad, Math.PI * (i / 5 - 0.5))).join('L') +
      'Z',
    fill,
    0.5,
    fill,
  );
const hl = (d: string, w = 3) => l(d, w, paper),
  glow = (x: number, y: number, R: number) => o(x, y, R, R, 18, ink, 2.1) + dot(x, y, R * 0.48, paper);
const stack = (x: number, y: number, R: number, N: number) =>
  n(N, (i) => cy(x, y - i * 7, R, 6, 26, 10, 42, ink, 1.7)) +
  o(x, y - (N - 1) * 7, R * 0.72, R * 0.33, 17, ink, 1.45);
const coin = (x: number, y: number, k: number, glyph: string, deg = -13) =>
  g(
    x,
    y,
    k,
    o(12, 2, 63, 63, 30, ink, 2) +
      n(16, (i) => l(`M${xy(0, 0, 63, (i - 7) * 0.189)}l12 2`, 1.5, 89)) +
      o(0, 0, 63, 63, 14, ink, 3.2) +
      o(0, 0, 54, 54, 8, ink, 1.7) +
      n(36, (i) => dot(...a(0, 0, 48, (i * Math.PI) / 18), 1.6, 90)) +
      l(glyph, 6, paper),
    `skewY(${deg})`,
  );
const dollar = 'M21 -22C-5 -39 -37 -15 -10 -4L10 3C37 12 7 38 -22 22M0 -36V36';
const yen = 'M-26 -34 0 -2 26 -34M0 -2V36M-21 -2H21M-21 13H21';
const euro = 'M30 -32A39 39 0 1 0 30 32M-46 -7H8M-46 8H4';
const btc =
  'M-23 -29H2C26 -29 24 -6 7 -3C32 -4 30 25 4 25H-23M-14 -28V25M-12 -3H9M-6 -38V-30M7 -38V-29M-6 25V35M7 25V35';
const bg =
  board() +
  [
    [95, 83],
    [344, 57],
    [81, 170],
    [305, 32],
    [352, 216],
    [135, 236],
  ]
    .map(([x, y], i) =>
      l(`M${x} ${y}h${i % 2 ? 9 : 6}m-${i % 2 ? 4.5 : 3} -${i % 2 ? 4.5 : 3}v${i % 2 ? 9 : 6}`, 1.9, 70),
    )
    .join('');
function us() {
  const roof =
    face(
      [
        [-69, 49, 93],
        [0, 49, 146],
        [69, 49, 93],
      ],
      16,
      ink,
      2.6,
    ) +
    face(
      [
        [0, 49, 146],
        [0, -43, 146],
        [69, -43, 93],
        [69, 49, 93],
      ],
      9,
      ink,
      2.3,
    ) +
    n(9, (i) =>
      lines(
        [
          [0, 44 - i * 10, 146],
          [69, 44 - i * 10, 93],
        ],
        60,
        1.4,
      ),
    ) +
    face(
      [
        [-50, 49, 98],
        [0, 49, 135],
        [50, 49, 98],
      ],
      8,
      ink,
      2.1,
    );
  return g(
    -10,
    18,
    1,
    plate(-78, -53, 154, 118, 8) +
      box(-71, -50, 8, 142, 107, 9, 24, 16, 6, 2.3) +
      box(-66, -46, 17, 132, 95, 6, 29, 18, 10, 2.2) +
      box(-60, -41, 23, 120, 59, 57, 7, 5, 12, 2) +
      n(4, (i) =>
        face(
          [
            [60, -34 + i * 13, 35],
            [60, -26 + i * 13, 35],
            [60, -26 + i * 13, 68],
            [60, -34 + i * 13, 68],
          ],
          35,
          83,
          1.7,
        ),
      ) +
      n(6, (i) => {
        const x = 220 - 55 - 39 + i * 22,
          y = 195 + (-55 + 39 + i * 22) * 0.49;
        return (
          cy(x, y - 29, 9.3, 6, 35, 18, 37) +
          cy(x, y - 73, 6.6, 44, 12, 16, 41, ink, 1.85) +
          l(`M${x + 2} ${y - 69}v40`, 1.45) +
          cy(x, y - 80, 9.5, 7, 19, 10, 24)
        );
      }) +
      box(-68, -46, 80, 136, 95, 8, 11, 30, 6, 2) +
      box(-71, -48, 88, 142, 99, 5, 29, 14, 3, 2.4) +
      roof +
      star(171, 105, 9, paper) +
      l('M237 48V5', 3) +
      dot(237, 5, 3) +
      p('M237 7C259 -4 265 19 289 6V33C265 46 257 22 237 34Z', 22, 2.2) +
      p('M237 7Q247 2 257 7V22Q247 17 237 22Z', 8, 1.3) +
      star(247, 13, 4) +
      n(4, (i) => l(`M258 ${9 + i * 6}Q276 ${17 + i * 6} 288 ${10 + i * 6}`, 1.8)) +
      coin(309, 177, 0.79, dollar) +
      stack(304, 230, 24, 3),
  );
}
function eu() {
  const tower = (x: number, y: number, w: number, d: number, h: number, H: number, rows: number) => {
    let out =
      face(
        [
          [x, y + d, 0],
          [x + w, y + d, 0],
          [x + w, y + d, h],
          [x, y + d, H],
        ],
        17,
        ink,
        2.6,
      ) +
      face(
        [
          [x + w, y + d, 0],
          [x + w, y, 0],
          [x + w, y, h + 10],
          [x + w, y + d, h],
        ],
        7,
        ink,
        2.2,
      ) +
      face(
        [
          [x, y + d, H],
          [x + w, y + d, h],
          [x + w, y, h + 10],
          [x, y, H + 10],
        ],
        30,
        ink,
        2.4,
      );
    out +=
      n(rows - 1, (i) => {
        let m = (i + 1) / rows;
        return lines(
          [
            [x, y + d, H * m],
            [x + w, y + d, h * m],
            [x + w, y, (h + 10) * m],
          ],
          59,
          1.55,
        );
      }) +
      n(3, (i) => {
        let t = (i + 1) / 4;
        return (
          lines(
            [
              [x + t * w, y + d, 0],
              [x + t * w, y + d, H + t * (h - H)],
            ],
            86,
            1.7,
          ) +
          lines(
            [
              [x + w, y + d * t, 0],
              [x + w, y + d * t, h + 10 - 10 * t],
            ],
            60,
            1.45,
          )
        );
      });
    return out;
  };
  return (
    plate(-62, -77, 134, 144, 8) +
    box(-56, -70, 8, 119, 129, 9, 32, 14, 6, 2.2) +
    tower(-47, -58, 42, 63, 131, 109, 8) +
    tower(4, -54, 49, 50, 153, 161, 10) +
    tower(11, -1, 39, 35, 133, 156, 9) +
    l('M228 234v23M257 222v22', 4) +
    g(
      203,
      171,
      1.14,
      o(0, 0, 69, 69, 6, ink, 2.5) +
        o(0, 0, 49, 49, 22, ink, 1.6) +
        n(12, (i) => star(...a(0, 0, 59, (Math.PI * i) / 6), 6.2)) +
        l(euro, 7, paper),
      'skewY(-13)',
    )
  );
}
function carry() {
  let arrows = n(2, (i) =>
    g(
      221,
      152,
      1,
      p('M-145 1C-132 -89 -57 -125 25 -99L36 -119 65 -69 8 -67 18 -86C-56 -111 -120 -75 -145 1Z', 27, 2.9) +
        l('M-115 -53C-79 -103 -8 -100 34 -83', 2.4, paper),
      `rotate(${i * 180 - 12})`,
    ),
  );
  return (
    stack(123, 216, 34, 7) +
    stack(176, 243, 38, 5) +
    stack(327, 167, 29, 4) +
    arrows +
    coin(213, 144, 1.11, yen, -16) +
    coin(302, 196, 0.65, dollar, 13) +
    glow(94, 149, 5) +
    glow(347, 155, 5)
  );
}
function power() {
  const tower = g(
    242,
    139,
    1,
    n(3, (i) =>
      l(`M${-96 + i * 6} ${-26 + i * 31}q-45 26 -88 -6M${96 - i * 6} ${-26 + i * 31}q42 27 79 -4`, 1.75, 76),
    ) +
      p('M-66 103 -23 3 -12 -88 0 -111 12 -88 23 3 66 103 43 112 0 21 -43 112Z', 7, 2.9) +
      p('M0 -111 12 -88 23 3 66 103 43 112 0 21Z', 26, 2.3) +
      l(
        'M-14 -74 19 -38 -22 -3 26 33 -50 61 54 29M14 -74 -19 -38 22 -3 -26 33 50 61 -54 29M-20 1H20M0 -108V19',
        2.45,
      ) +
      n(3, (i) =>
        g(
          0,
          -53 + 31 * i,
          1,
          p('M-96 3 -41 -10H41L96 3Z', 25, 2.4) +
            l('M-70 2 -53 -6 -37 2 -22 -9M70 2 53 -6 37 2 22 -9', 1.8) +
            n(2, (j) => g(j ? 89 : -89, 4, 1, l('M0 0V22M-4 5H4M-4 10H4M-4 15H4', 2.5) + dot(0, 23, 3))),
          `scale(${1 - i * 0.065} 1)`,
        ),
      ) +
      p('M-75 102 -66 98 -34 109 -43 115Z', 24) +
      p('M75 102 66 98 34 109 43 115Z', 24),
  );
  return (
    tower +
    cy(147, 170, 44, 82, 20, 10, 23, ink, 2.45) +
    o(147, 170, 32, 14, 5, ink, 2.1) +
    o(161, 167, 6, 3, 29) +
    [187, 230, 250].map((y) => l(`M103 ${y}a44 21 0 0 0 88 0`, 2.5)).join('') +
    p('M144 215C137 226 127 234 132 243Q144 259 155 243C160 234 149 224 144 215Z', 78, 1.6) +
    g(302, 206, 1, p('M14 -60 -33 7 -5 6 -19 57 34 -12 4 -11Z', 46, 3) + hl('M6 -39 -20 0 4 0 -8 34', 3))
  );
}

function debt() {
  const bond = (x: number, y: number, k: number) =>
    g(
      x,
      y,
      k,
      p('M-100 -64H100V64H-100Z', 8, 2.4) +
        l('M-86 -41q11 0 11 -10H75q0 10 11 10V41q-11 0 -11 10H-75q0 -10 -11 -10Z', 1.8) +
        l('M-61 -32h110M-61 -20h77M-61 -5h72', 3) +
        l('M-62 26q14 -32 13 -15t12 -6q-8 21 9 9l8 3', 1.7) +
        o(53, 15, 28, 28, 26, ink, 2.5) +
        g(53, 15, 0.55, l(dollar, 5.5, paper)),
      'matrix(1 -.42 0 1 0 0)',
    );
  return (
    bond(212, 144, 1.05) +
    bond(199, 131, 1.05) +
    bond(188, 119, 1.05) +
    g(
      277,
      178,
      1,
      o(9, 8, 79, 79, 24, ink, 2) +
        o(0, 0, 79, 79, 10, ink, 3.2) +
        n(3, (i) => o(0, 0, 21 + i * 22, 21 + i * 22, 'none', 72, 1.55)) +
        n(24, (i) => g(0, 0, 1, l(`M0 -75v${i % 3 ? 5 : 12}`, i % 3 ? 1.7 : 2.7), `rotate(${i * 15})`)) +
        l('M-66 0H66M0 -66V66', 1.7, 66) +
        n(12, (i) => g(0, 0, 1, p('M0 0 -6 -66 1 -66Z', 16 + i * 4, 0.3, 16 + i * 4), `rotate(${5 * i - 7})`)) +
        hl('M0 0 50 -42', 3.3) +
        glow(0, 0, 6) +
        glow(35, -28, 6.6) +
        glow(-33, 23, 5.6) +
        glow(15, 49, 5),
      'skewY(-10)',
    )
  );
}
function flow() {
  const page = (sig: string) =>
    p('M-55 -71H26L56 -42V72H-55Z', 8, 2.1) +
    p('M26 -71V-42H56Z', 32) +
    l('M-38 -52h35', 3) +
    hl(sig, 5.5) +
    l('M-37 12H37M-37 28H37M-37 44H37M-37 12v32M-7 12v32M37 12v32', 1.8) +
    l('M-36 56h32', 2.4);
  const back = p('M-61 -65V77H51', 14, 2);
  const joins = n(2, (i) =>
    g(
      220,
      0,
      1,
      l('M-74 170v27l74 34', 8, 15) +
        l('M-74 170v27l74 34', 2.8) +
        hl('M-51 199l11 14 -16 2', 3.3) +
        glow(-74, 190, 5),
      `scale(${i ? 1 : -1} 1)`,
    ),
  );
  return (
    plate(-32, -32, 64, 64, 10) +
    g(
      142,
      110,
      1.05,
      back + page('M-42 -24l7 -6V-2M-22 -31h16l-12 12Q2 -21 -7 -6q-5 7 -17 1M9 -2v-29h20M10 -17h14'),
      'skewY(-16)',
    ) +
    g(298, 110, 1.05, back + page('M1 -34 -13 -11H14M8 -29V-1'), 'skewY(16)') +
    joins +
    g(
      220,
      243,
      1,
      cy(0, 0, 50, 12, 16, 14, 24, ink, 2.4) +
        o(0, 0, 43, 20, 10, ink, 1.8) +
        o(-11, 0, 20, 11, 30, ink, 2.2) +
        o(11, 0, 20, 11, 'none', paper, 2.5) +
        p('M0 -9 Q18 0 0 9Q-18 0 0 -9Z', ink, 1.7),
    )
  );
}
function orbit() {
  const orb = l('M-159 0a159 54 0 1 1 318 0a159 54 0 1 1-318 0Z', 2.6);
  const ring = (r: number, k: number) => o(0, 0, r, r * k, 'none', 70, 1.55);
  return g(
    220,
    144,
    1,
    g(0, 0, 1, orb, 'rotate(-24)') +
      g(0, 0, 1, orb, 'rotate(27)') +
      g(
        0,
        0,
        1,
        o(0, 0, 88, 88, 10, ink, 2.4) +
          ring(82, 1) +
          n(3, (i) => o(0, 0, 27 + i * 22, 86, 'none', 60, 1.6)) +
          n(5, (i) => {
            let y = (i - 2) * 29;
            return o(0, y, r(Math.sqrt(86 ** 2 - y ** 2)), 13, 'none', 60, 1.5);
          }),
        'rotate(13)',
      ) +
      coin(0, -8, 0.96, btc, 15) +
      g(0, 0, 1, l('M-159 0a159 54 0 0 0 318 0', 8, 9) + l('M-159 0a159 54 0 0 0 318 0', 2.8), 'rotate(27)') +
      g(0, 0, 1, l('M-159 0a159 54 0 0 0 318 0', 9, 9) + l('M-159 0a159 54 0 0 0 318 0', 2.8), 'rotate(-24)') +
      g(
        -130,
        73,
        0.93,
        p('M0 -36 24 0 0 12 -24 0Z', 29, 2.2) +
          p('M-24 7 0 20 24 7 0 38Z', 14, 2.2) +
          l('M0 -36V12M0 38V21', 1.8) +
          p('M-24 0 0 -10 24 0 0 12Z', 8, 1.4),
      ) +
      glow(-136, -71, 10) +
      glow(117, 84, 11) +
      glow(127, -77, 14) +
      glow(-71, 74, 6),
  );
}

// Fixed symbol IDs match the dashboard anchors in sidebar.ts, independent of display order.
export function dashboardSprite() {
  const covers = {
    'us-macro': g(6, 1, 1, us()),
    'eu-macro': g(-9, 20, 1, eu()),
    'yen-carry': carry(),
    energie: g(-13, 0, 1, power()),
    'debt-risk-radar': g(-4, 12, 1, debt()),
    '13flow': g(0, 6, 1, flow()),
    orbit: g(0, 9, 1, orbit()),
  };
  const symbols = Object.entries(covers)
    .map(([id, drawing]) => '<g id="' + id + '"><use href="#circuit"/>' + drawing + '</g>')
    .join('');
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 310"><defs><g id="circuit">' +
    bg +
    '</g>' +
    symbols.replace(/stroke-width="([0-9.]+)"/g, 'stroke-width="var(--dash-line,$1)"') +
    '</defs></svg>'
  );
}
