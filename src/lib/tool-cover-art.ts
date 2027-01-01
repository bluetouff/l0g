import { coverDrawing as c } from './atlas-cover-art.ts';

// Fixed, build-time drawings. The keys follow the permanent tool IDs, independently of display order.
type Paint = NonNullable<Parameters<typeof c.shape>[1]>;
const {
  shape: path,
  board,
  box,
  oval: o,
  dot,
  repeat: n,
  cylinder: cy,
  coins,
  ink,
  paper,
  lines,
  flat,
  face,
  r,
} = c;
const g = (x: number, y: number, k: number, d: string, trans = '') =>
  `<g transform="translate(${x} ${y}) scale(${k}) ${trans}">${d}</g>`;
const rect = (x: number, y: number, w: number, h: number, fill: Paint = 10, stroke: Paint = ink, sw = 2, rad = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${color(fill)}" stroke="${color(stroke)}" stroke-width="${sw}"/>`;
const color = (f: Paint) =>
  typeof f === 'number' ? `color-mix(in srgb,currentColor ${f}%,var(--color-surface))` : f;
const l = (d: string, w = 2, t: Paint = ink) => path(d, 'none', t, w),
  p = (d: string, f: Paint = 12, w = 2, t: Paint = ink) => path(d, f, t, w);
const badge = (x: number, y: number, R: number, fill: Paint = 16) => o(x, y, R, R, fill, ink, 2.4);
const tick = (x: number, y: number, R = 60, num = 36) =>
  n(num, (i) => g(x, y, 1, l(`M0 ${-R}v${i % 3 ? 4 : 9}`, i % 3 ? 1.35 : 2.5), `rotate(${(i * 360) / num})`));
const arc = (x: number, y: number, k = 1) =>
  g(x, y, k, l('M-87 -4a87 87 0 0 1 152 -54l-1 -24M65 -58l-25 -1M87 4A87 87 0 0 1-65 58l1 24M-65 58l25 1', 4));
const dial = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    badge(0, 0, 66) + o(0, 0, 60, 60, 5, ink, 2) + tick(0, 0, 54) + l('M0 -34V0l26 15', 5) + badge(0, 0, 6, 74),
  );
const money: Record<string, string> = {
  yen: 'M-24 -30 0 0 24 -30M-24 0H24M-22 13H22M0 0V32',
  usd: 'M19 -21C-16 -40 -37 -3 0 0S15 39 -21 19M0 -36v72',
  eur: 'M24 -26C-22 -54 -40 52 24 26M-29 -7H11M-29 7H8',
  pc: 'M-22 29 22 -29M-9 -18a10 10 0 1 1-20 0 10 10 0 1 1 20 0M29 18a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  power: 'M6 -34 -19 6H-3L-9 35 19 -6H4Z',
  check: 'M-26 0 -7 18 27 -21',
  eye: 'M-36 0Q0 -41 36 0Q0 41 -36 0ZM12 0a12 12 0 1 1-24 0 12 12 0 1 1 24 0',
  warn: 'M0 -31 32 23H-32ZM0 -9V5M0 13v1',
  code: 'M-14 -14 -29 0 -14 14M14 -14 29 0 14 14M7 -28 -7 28',
};
const coin = (x: number, y: number, k: number, id = 'usd', ang = -12) =>
  g(
    x,
    y,
    k,
    o(10, 3, 61, 61, 22, ink, 2.6) +
      n(10, (i) => l(`M${r(59 * Math.cos((i - 3) * 0.255))} ${r(59 * Math.sin((i - 3) * 0.255))}l10 3`, 1.6)) +
      badge(0, 0, 61, 22) +
      o(0, 0, 53, 53, 8, ink, 1.8) +
      tick(0, 0, 49, 32) +
      l(money[id], 5.4),
    `skewY(${ang})`,
  );
const paperDoc = (x: number, y: number, k = 1, id = '', sk = -16) =>
  g(
    x,
    y,
    k,
    rect(-75, -81, 133, 173, 15) +
      rect(-70, -86, 133, 173, 23) +
      p('M-65 -91H29L68 -52V81H-65Z', 5, 2.8) +
      p('M29 -91V-52H68Z', 31) +
      l('M-47 -60h48m-48 12h32', 4) +
      n(6, (i) => l(`M-47 ${-21 + i * 12}h${i === 5 ? 44 : 94}`, 2, 72)) +
      l('M-44 66q17 -25 12 -9t13 -2l4 4 14 -5', 2.4) +
      (id ? coin(56, 44, 0.68, id, 0) : ''),
    `skewY(${sk})`,
  );
const chip = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    n(
      3,
      (i) =>
        box(-64, -60, 18 * i, 128, 120, 14, 24, 16, 5, 2.4) +
        n(
          12,
          (j) =>
            lines(
              [
                [-57 + j * 10, 66, i * 18 + 1],
                [-57 + j * 10, 61, i * 18 + 4],
                [-57 + j * 10, 61, i * 18 + 12],
              ],
              ink,
              2.8,
            ) +
            lines(
              [
                [70, -54 + j * 10, i * 18 + 1],
                [65, -54 + j * 10, i * 18 + 4],
                [65, -54 + j * 10, i * 18 + 12],
              ],
              ink,
              2.8,
            ),
        ),
    ) +
      box(-51, -46, 50, 102, 92, 7, 10, 5, 20, 2) +
      box(-36, -32, 58, 72, 64, 5, 40, 12, 25, 2.4) +
      n(5, (i) => flat(i * 13.4 - 32, -27, 64, 10, 54, 18, ink, 1.2)),
  );
const server = (x: number, y: number, k = 1, num = 4) =>
  g(
    x,
    y,
    k,
    n(
      num,
      (i) =>
        box(-60, -43, 35 * i, 120, 86, 30, 24, 8, 14, 2.3) +
        n(7, (j) =>
          lines(
            [
              [-18 + j * 10, 44, 35 * i + 8],
              [-18 + j * 10, 44, 35 * i + 20],
            ],
            ink,
            3.8,
          ),
        ) +
        flat(-56, -39, 35 * i + 31, 112, 78, 11, ink, 1.2) +
        dot(127, 183 - i * 35, 3.4) +
        dot(139, 189 - i * 35, 3.4) +
        n(5, (j) =>
          lines(
            [
              [60, -24 + j * 12, 35 * i + 6],
              [60, -24 + j * 12, 35 * i + 21],
            ],
            68,
            1.9,
          ),
        ),
    ),
  );
const brief = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    l('M-29 -48v-22q0 -8 9 -8h40q9 0 9 8v22', 10) +
      rect(-107, -63, 198, 134, 25, ink, 2.6, 12) +
      rect(-93, -56, 198, 134, 11, ink, 2.6, 11) +
      p('M-93 -43q0 -13 14 -13H92q13 0 13 13V0Q6 39 -93 0Z', 25) +
      rect(-6, 7, 26, 22, 7) +
      l('M-48 -54V75M63 -54V75', 4, 72),
    `skewY(-15)`,
  );
const guard = (x: number, y: number, k = 1, code = 'check') =>
  g(
    x,
    y,
    k,
    p('M-58 -49 0 -67 58 -49V-2Q58 40 0 72Q-58 40 -58 -2Z', 15, 3) +
      p('M-49 -42 0 -57 49 -42V-2Q49 34 0 60Q-49 34 -49 -2Z', 6) +
      p('M0 -57 49 -42V-2Q49 34 0 60Z', 29, 0) +
      l(money[code], 5, paper),
    'skewY(-10)',
  );
const prism = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    p('M-76 -12 18 -59 76 -31 -16 16Z', 49) +
      p('M-76 -12 -16 16 -9 46 -84 11Z', 15) +
      p('M-16 16 76 -31 84 -6 -9 46Z', 26) +
      l('M-58 -11 20 -50 53 -34', 2.8, paper),
  );
const gauge = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    cy(0, 34, 72, 14) +
      p('M-77 10A77 77 0 0 1 77 10V36H-77Z', 11, 3) +
      n(25, (i) => g(0, 10, 1, l(`M0 -65v${i % 4 ? 7 : 15}`, i % 4 ? 1.7 : 4), `rotate(${i * 7.5 - 90})`)) +
      l('M-38 10h76', 2, 68) +
      p('M-5 12 37 -31 5 15Z', 84) +
      badge(0, 10, 7, 23),
  );

const drawings = new Map<string, string>();
drawings.set(
  'angle-mort-yen',
  '<g transform="translate(16.76 7.57) scale(0.93626)">' +
    (coin(283, 108, 0.97, 'usd', 12) +
      coin(170, 134, 1.39, 'yen') +
      coins(264, 248, 7, 41) +
      l('M76 148Q64 68 155 45l-20 -7m20 7 -12 18M354 118q19 68 -27 92l19 -1m-19 1 6 -19', 3)) +
    '</g>',
);
drawings.set(
  'crisis-replay',
  '<g transform="translate(44.31 29.34) scale(0.84269)">' +
    (g(
      220,
      142,
      1.31,
      arc(0, 0) +
        badge(0, 0, 68, 17) +
        o(0, 0, 57, 57, 4, ink, 2.3) +
        tick(0, 0, 50, 40) +
        p('M-13 -24 24 0 -13 24Z', 63, 3),
      'skewY(-11)',
    ) +
      l('M83 183h51l12 -26 18 47 15 -78 19 96 10 -39h25', 4, paper)) +
    '</g>',
);
drawings.set(
  'asiadollartriple-article',
  '<g transform="translate(24.03 24.79) scale(0.87924)">' +
    (paperDoc(186, 142, 1.14, '', 18) +
      coin(270, 131, 1.06) +
      g(304, 213, 0.78, badge(0, 0, 48) + l(money.warn, 5))) +
    '</g>',
);
drawings.set(
  'koreafxhedge-article',
  '<g transform="translate(-13.44 -2.94) scale(1.07439)">' +
    (coin(162, 122, 1.1, 'usd', 17) + coins(135, 226, 5, 34) + guard(266, 135, 1.27, 'pc')) +
    '</g>',
);
drawings.set(
  'asiausportfolio-article',
  '<g transform="translate(19.7 7.7) scale(0.95237)">' + (brief(191, 138, 1.04) + gauge(277, 200, 0.83)) + '</g>',
);
drawings.set(
  'frenchdebtrepo-article',
  '<g transform="translate(-1.93 17.55) scale(0.9479)">' +
    (paperDoc(177, 134, 1.05, '', 15) +
      g(260, 146, 1, p('M-62 -40 3 -2 32 -26 88 25 107 7 110 67 52 63 69 44 31 5 5 29 -77 -21Z', 30, 3)) +
      coins(230, 239, 3, 31)) +
    '</g>',
);
drawings.set(
  'us-treasury-auctions',
  '<g transform="translate(55.32 33.01) scale(0.73976)">' +
    (c.civicBuilding() +
      g(
        269,
        190,
        1.05,
        cy(29, 51, 61, 10) +
          g(
            5,
            -9,
            1,
            rect(-5, -9, 133, 18, 51, ink, 2.6, 8) +
              rect(-32, -58, 63, 116, 22, ink, 3, 5) +
              n(2, (i) => rect(-40, -53 + i * 84, 80, 22, 54, ink, 2.5, 4)) +
              l('M-30 -22H29M-30 20H29', 3),
            'rotate(-29)',
          ),
      )) +
    '</g>',
);
drawings.set(
  'budget2027-article',
  '<g transform="translate(34.26 19.21) scale(0.87614)">' +
    (coin(212, 112, 1.25, 'pc') +
      n(3, (i) => coins(123 + i * 89, 225 + (1 - Math.abs(i - 1)) * 29, 4 + i * 3, 40))) +
    '</g>',
);
drawings.set(
  'sovereignrefinancing-article',
  '<g transform="translate(-10.92 11.37) scale(1.00091)">' +
    (g(
      210,
      144,
      1,
      rect(-110, -80, 220, 163, 9, ink, 3, 9) +
        rect(-110, -80, 220, 39, 26, ink, 3, 9) +
        n(5, (i) => rect(-81 + i * 38, -96, 9, 30, 12)) +
        n(20, (i) =>
          rect(-92 + 38 * (i % 5), -26 + Math.floor(i / 5) * 25, 24, 16, i === 7 || i === 15 ? 69 : 14, ink, 1.5),
        ),
      'skewY(-13)',
    ) +
      dial(304, 190, 0.87)) +
    '</g>',
);
drawings.set(
  'pik-article',
  '<g transform="translate(1.73 -10.2) scale(0.99212)">' +
    (n(3, (i) => coins(129 + i * 91, 201 + (i % 2) * 49, 4 + i * 6, 42)) +
      g(185, 110, 0.75, arc(0, 0) + l(money.pc, 6))) +
    '</g>',
);
drawings.set(
  'goldloan-article',
  '<g transform="translate(-1.49 -13.65) scale(1.03217)">' +
    (prism(170, 193) + prism(236, 223) + prism(207, 151) + guard(302, 101, 0.71)) +
    '</g>',
);
drawings.set(
  'transitionfirstloss-article',
  '<g transform="translate(39.28 46.91) scale(0.82331)">' +
    (n(4, (i) => box(-66, -66, i * 42 - 4, 132, 132, 24, 13 + 12 * i, 10 + i * 7, 8 + i * 4, 2)) +
      l('M74 63v106l-14 -18m14 18 14 -18M365 168V62l-14 18m14 -18 14 18', 3.3)) +
    '</g>',
);
drawings.set(
  'softwaredebt-article',
  '<g transform="translate(14.82 8.83) scale(0.95433)">' +
    (g(
      189,
      124,
      1,
      rect(-111, -72, 222, 144, 8, ink, 3, 10) +
        l('M-110 -40h220', 2) +
        n(3, (i) => dot(-91 + i * 15, -56, 3.5)) +
        g(-12, 10, 1.35, l(money.code, 4)),
      'skewY(13)',
    ) +
      coins(264, 241, 10, 42) +
      coins(318, 209, 5, 34)) +
    '</g>',
);
const car = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    p('M-137 -29 -80 -58 -45 -103 33 -127 105 -98 129 -52 155 -36 155 2 -49 97 -137 55Z', 21, 3) +
      p('M-137 -29 -39 13 3 -32 70 -52 105 -98 128 -51 155 -36 -48 60 -137 19Z', 32) +
      p('M-48 59 155 -36 155 3 -48 97Z', 9) +
      p('M-80 -58 -43 -101 31 -69 -38 5Z', 5) +
      p('M37 -65 95 -90 116 -53 3 -4Z', 6) +
      l('M66 -77 71 -31M53 -2v41M-128 36l69 32', 3) +
      n(2, (i) =>
        g(-4 + i * 124, 71 - i * 59, 1, o(0, 0, 20, 25, 5, ink, 3) + o(0, 0, 11, 15, 32, ink, 2), 'skewY(-20)'),
      ) +
      l('M-128 19l17 8m30 14 19 8', 7, paper),
  );
const wheat = (x: number, y: number, k = 1, angle = 0) =>
  g(
    x,
    y,
    k,
    l('M0 5V-120', 4) +
      n(5, (i) =>
        g(
          0,
          -29 - i * 20,
          1,
          p('M0 0Q-25 -5 -25 -32Q0 -24 0 0Z', 25 + i * 5) +
            p('M0 0Q25 -5 25 -32Q0 -24 0 0Z', 12 + i * 4) +
            l('M-25 -32l-7 -16M25 -32l7 -16', 1.8),
        ),
      ) +
      p('M0 -114Q-17 -136 0 -162Q17 -135 0 -114Z', 41),
    `rotate(${angle})`,
  );
const carton = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    box(-64, -60, 0, 128, 120, 110, 23, 11, 6, 2.4) +
      flat(-10, -60, 110, 21, 120, 46) +
      face(
        [
          [-10, 60, 110],
          [11, 60, 110],
          [11, 60, 71],
          [0, 60, 78],
          [-10, 60, 66],
        ],
        33,
      ) +
      n(7, (i) =>
        lines(
          [
            [64, 5 + i * 6, 14],
            [64, 5 + i * 6, 40],
          ],
          ink,
          (i % 3) + 1.6,
        ),
      ),
  );
const thermometer = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    p('M-16 21V-83A16 16 0 0 1 16 -83V21A34 34 0 1 1-16 21Z', 8, 3) +
      badge(0, 50, 21, 61) +
      l('M0 39V-46', 10) +
      n(6, (i) => l(`M19 ${-77 + i * 15}h${i % 2 ? 10 : 17}`, 3)),
  );
drawings.set(
  'inflationbasket-article',
  '<g transform="translate(6.1 7.52) scale(0.96786)">' +
    g(
      220,
      154,
      1,
      p('M-142 -42 -10 -105 147 -45 15 34Z', 8, 3) +
        g(
          47,
          -25,
          1,
          rect(-20, -76, 40, 85, 32, ink, 2.2, 12) + rect(-11, -95, 22, 22, 17) + l('M-20 -50h40v26h-40Z', 2),
          'rotate(12)',
        ) +
        wheat(-59, 20, 0.89, -15) +
        wheat(-40, 30, 0.8, 4) +
        g(4, -47, 0.98, badge(0, 0, 33, 24) + p('M0 -28Q3 -57 32 -54Q23 -31 0 -28Z', 39)) +
        p('M-142 -42 15 34 12 111 -115 48Z', 14, 3) +
        p('M15 34 147 -45 122 48 12 111Z', 8, 3) +
        p('M-150 -50 16 28 152 -50V-31L16 47 -150 -31Z', 38, 2) +
        n(6, (i) => l(`M${-111 + i * 20} ${-1 + i * 10}l10 46M${29 + i * 16} ${54 - i * 10}l-3 31`, 5, 66)) +
        l('M-80 -5 2 -124 89 -9', 8) +
        l('M-80 -5 2 -124 89 -9', 3, paper) +
        badge(-80, -5, 7) +
        badge(89, -9, 7),
    ) +
    '</g>',
);
drawings.set(
  'tempobill-article',
  '<g transform="translate(10.83 19.56) scale(0.90067)">' +
    (paperDoc(186, 142, 1.14) + coin(288, 133, 1.07, 'power') + dial(281, 222, 0.71)) +
    '</g>',
);
drawings.set(
  'car-depreciation',
  '<g transform="translate(4.59 16.42) scale(1.01007)">' +
    (car(204, 147, 0.95) + coin(298, 76, 0.77, 'pc')) +
    '</g>',
);
drawings.set(
  'airfare-bots-article',
  '<g transform="translate(0 2.98) scale(0.97344)">' +
    (g(
      217,
      150,
      1,
      p('M-133 -80H133V-18a18 18 0 0 0 0 36v62H-133V18a18 18 0 0 0 0 -36Z', 13, 3) +
        n(10, (i) => l(`M66 ${i * 16 - 76}v8`, 2.5)) +
        n(8, (i) => l(`M81 ${i * 7 - 50}h31`, (i % 3) + 1.4)) +
        p(
          'M-101 -13 -47 -3 -20 -55 -8 -55 -21 -1 28 8 41 -8 48 -8 42 17 20 34 17 28 25 15 -24 10 -54 53 -64 50 -54 6 -99 -4Z',
          46,
        ),
      'skewY(-16)',
    ) +
      g(306, 185, 1, o(0, 0, 37, 37, 5, ink, 5) + l('M27 27l35 35', 11))) +
    '</g>',
);
drawings.set(
  'pcaiprice-article',
  '<g transform="translate(9.96 4.44) scale(0.97344)">' +
    (n(2, (i) =>
      g(
        204,
        112 + 73 * i,
        1,
        rect(-133, -46, 266, 92, 17, ink, 2.6) +
          n(5, (j) => rect(-119 + j * 49, -31, 39, 48, 3)) +
          n(26, (j) => l(`M${-121 + j * 9.5} 32v13`, 5)),
        'skewY(-15)',
      ),
    ) +
      coin(308, 202, 0.74)) +
    '</g>',
);
drawings.set(
  'parcelfee-article',
  '<g transform="translate(-171.26 10.88) scale(0.9645)">' +
    (carton(201, -1, 1.03) +
      g(
        302,
        177,
        0.92,
        p('M-49 -48H5L66 13 10 69 -50 9Z', 22, 3) + badge(-32, -31, 7) + g(10, 9, 0.76, l(money.pc, 5)),
      )) +
    '</g>',
);
drawings.set(
  'stellantiscash-article',
  '<g transform="translate(8 16.99) scale(0.94666)">' +
    (car(199, 131, 0.89) + coins(259, 237, 5, 37) + gauge(310, 135, 0.79)) +
    '</g>',
);
drawings.set(
  'tokeninference-article',
  g(0, 0, 1, chip(158, 158, 0.96) +
    l('M240 110h25v-22h47m-10-8 10 8-10 8M240 147h72m-10-8 10 8-10 8M240 184h25v22h47m-10-8 10 8-10 8', 3) +
    n(3, (i) => rect(326, 77 + 59 * i, 28, 22, 18 + 14 * i, ink, 2.4, 3))),
);
drawings.set(
  'gpudebt-article',
  '<g transform="translate(9.06 0.3) scale(0.97532)">' +
    (g(-41, -53, 1.11, chip(0, 0, 1)) + coins(286, 240, 9, 38) + coins(342, 205, 5, 25)) +
    '</g>',
);
drawings.set(
  'serverusefullife-article',
  '<g transform="translate(16.18 47.27) scale(0.88802)">' +
    (server(-12, 9, 0.94, 5) + dial(301, 184, 0.91)) +
    '</g>',
);
drawings.set(
  'oraclecash-article',
  '<g transform="translate(41.21 20.52) scale(0.94946)">' +
    (server(-59, 6, 0.86, 4) +
      l('M209 74l93 -39v50l-15 -17m15 17 12 -23', 4) +
      coins(292, 194, 12, 43) +
      coins(248, 233, 6, 36)) +
    '</g>',
);
drawings.set(
  'angle-mort-ia',
  '<g transform="translate(51.24 30.3) scale(0.83049)">' +
    (paperDoc(271, 126, 1.1) + chip(-21, 64, 0.85) + l('M132 118V63h77l-14 -14m14 14 -14 14', 3.3)) +
    '</g>',
);
drawings.set(
  'learningtime-article',
  '<g transform="translate(5.23 6.1) scale(1.04522)">' +
    (g(
      205,
      197,
      0.96,
      p('M-146 -31Q-79 -73 0 -33 75 -74 147 -30V39Q82 8 0 49 -89 8 -146 39Z', 22, 3) +
        p('M-133 -50Q-58 -75 0 -38Q74 -78 135 -49V23Q74 -6 0 39Q-66 -5 -133 23Z', 8, 3) +
        n(4, (i) => l(`M-119 ${-38 + i * 13}q57 -13 104 12M16 ${-25 + i * 13}q56 -26 105 -12`, 2, 71)) +
        l('M0 -33v71', 3),
    ) +
      dial(254, 102, 1.1)) +
    '</g>',
);
drawings.set(
  'returnperiodrisk-article',
  '<g transform="translate(9.08 6.97) scale(0.95871)">' +
    (arc(220, 146, 1.35) +
      g(
        0,
        39,
        1,
        box(-45, -45, 10, 90, 90, 90, 24, 11, 5, 2.2) +
          [
            [220, 95],
            [197, 84],
            [243, 106],
            [157, 104],
            [196, 153],
            [242, 107],
            [288, 128],
            [242, 151],
            [288, 86],
          ]
            .map(([x, y]) => dot(x, y, 6))
            .join(''),
      )) +
    '</g>',
);
const drop = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    p('M0 -61C-13 -32 -44 -5 -44 21A44 44 0 0 0 44 21C44 -7 12 -34 0 -61Z', 24, 3) +
      l('M-30 20q0 23 25 30', 4, paper),
  );
const waves = (x: number, y: number, count = 4) =>
  g(
    x,
    y,
    1,
    n(count, (i) => g(i * 7, 12 * i, 1, l('M-116 0q14 -9 29 0t29 0 29 0 29 0 29 0 29 0 29 0 29 0', 2, 80))),
  );
const tank = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    cy(0, -68, 60, 131, 19, 11, 26, ink, 2.5) +
      p('M-60 -68C-57 -130 57 -130 60 -68Q0 -14 -60 -68Z', 20) +
      n(4, (i) => l(`M-60 ${-45 + i * 29}a60 29 0 0 0 120 0`, 2, 72)) +
      cy(0, -107, 13, 9, 19, 11, 33) +
      l('M-40 83V-41M-18 91V-33', 2) +
      n(9, (i) => l(`M-40 ${i * 14 - 38}l22 10`)),
  );
drawings.set(
  'angle-mort-gaz',
  '<g transform="translate(31.95 23.18) scale(0.84413)">' +
    (tank(250, 109, 0.84) +
      tank(153, 168, 0.91) +
      l('M235 123h73q17 0 17 19v70', 10) +
      l('M235 123h73q17 0 17 19v70', 5, 9) +
      gauge(284, 217, 0.82)) +
    '</g>',
);
drawings.set(
  'reservoir-arbitrator',
  '<g transform="translate(15.68 13.86) scale(0.93511)">' +
    (waves(213, 215, 5) +
      g(
        220,
        161,
        1,
        p('M-147 -40 -121 -62 127 -98 144 -89 130 40 -117 82Z', 10, 3) +
          p('M-146 -40Q-15 -5 144 -89L130 40Q-5 110 -126 77Z', 20, 3) +
          n(7, (i) => g(-117 + i * 38, -30 - i * i * 1.14, 1, p('M-6 0 6 0 20 109 1 114Z', 8, 2))) +
          p('M-146 -40Q0 -10 144 -89L114 -103Q3 -39 -125 -57Z', 32, 2.3) +
          n(3, (i) => p(`M${-62 + 38 * i} ${13 - i * 7}l6 50 -9 35 33 -7 -8 -36 -4 -47Z`, 49, 2)),
      ) +
      drop(186, 74, 0.86)) +
    '</g>',
);
const fan = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    badge(0, 0, 69, 7) +
      o(0, 0, 62, 62, 16, ink, 2) +
      n(8, (i) => g(0, 0, 1, p('M-4 -9Q-14 -51 12 -56Q35 -50 38 -37Q4 -42 7 -8Z', 35, 1.6), `rotate(${i * 45})`)) +
      badge(0, 0, 13, 8) +
      badge(0, 0, 6, 41),
  );
drawings.set(
  'cooling-adaptation-quote',
  '<g transform="translate(5.3 35.52) scale(0.88128)">' +
    (box(-77, -51, -7, 123, 95, 141, 25, 12, 5, 2.6) +
      fan(163, 110, 0.87).replace('scale(0.87)', 'scale(0.87) skewY(24)') +
      n(9, (i) =>
        lines(
          [
            [47, -41 + i * 9, 13],
            [47, -41 + i * 9, 111],
          ],
          ink,
          2.6,
        ),
      ) +
      paperDoc(309, 173, 0.76, 'usd')) +
    '</g>',
);
drawings.set(
  'adequacy-pump-model',
  '<g transform="translate(-19.84 -20.63) scale(1.10526)">' +
    g(
      216,
      139,
      1,
      p('M-132 31H117V80H-132Z', 14, 3) +
        cy(-77, -36, 43, 86) +
        l('M4 28v-86q0 -15 15 -15h89v106', 22) +
        l('M4 28v-86q0 -15 15 -15h89v106', 15, 21) +
        cy(108, 20, 26, 13) +
        fan(-19, 13, 0.83) +
        drop(108, 74, 0.43) +
        g(-76, 9, 0.57, l(money.power, 5)),
    ) +
    '</g>',
);
drawings.set(
  'thermal-discharge-thresholds',
  '<g transform="translate(-15.17 -3.27) scale(1.05932)">' +
    (waves(205, 186, 5) +
      thermometer(249, 152, 1.18) +
      drop(144, 148, 0.94) +
      l('M274 135h81m-30 -17 30 17 -30 17', 3)) +
    '</g>',
);
const tower = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    p('M-50 -86Q-32 -11 -74 59Q0 126 74 59Q32 -8 50 -86Z', 16, 3) +
      n(7, (i) =>
        l(`M${-42 + i * 14} -79Q${-30 + i * 10} 1 ${-60 + i * 20} ${80 - Math.pow(i - 3, 2) * 2}`, 1.8, 67),
      ) +
      o(0, -86, 50, 22, 33, ink, 2.5) +
      o(0, -86, 43, 16, 3, ink, 2) +
      l('M-63 40q63 45 126 0', 3),
  );
drawings.set(
  'wet-megawatt-counter',
  '<g transform="translate(4.38 13.65) scale(0.97081)">' +
    (waves(215, 218, 3) + tower(270, 116, 0.88) + tower(160, 170, 0.95) + coin(297, 191, 0.81, 'power')) +
    '</g>',
);
drawings.set(
  'danube-centimetre-value',
  '<g transform="translate(0.98 4.06) scale(1.02815)">' +
    (waves(212, 195, 5) +
      g(
        185,
        162,
        0.95,
        p('M-121 -16 74 -81 116 -43 -71 38Z', 26) +
          p('M-121 -16 -71 38 116 -43 100 1 -61 64 -103 27Z', 13, 3) +
          rect(-77, -68, 65, 57) +
          n(3, (i) => rect(-69 + i * 18, -58, 11, 17, 45)) +
          l('M-45 -68v-44h28', 4),
      ) +
      g(
        315,
        136,
        1,
        rect(-20, -102, 40, 214, 11, ink, 3) + n(17, (i) => l(`M-19 ${i * 12 - 91}h${i % 2 ? 12 : 25}`, 3)),
        'rotate(6)',
      )) +
    '</g>',
);
const silo = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    cy(0, -37, 61, 115, 18, 8, 24, ink, 2.4) +
      p('M-61 -37 0 -99 61 -37Q0 21 -61 -37Z', 27, 2.5) +
      n(7, (i) => l(`M-61 ${i * 15 - 26}a61 30 0 0 0 122 0`, 1.6, 72)) +
      l('M-33 -13V97M-16 -9V103M0 -99l-20 89', 2.4) +
      n(11, (i) => l(`M-33 ${i * 10 - 10}l17 5`)),
  );
drawings.set(
  'wheatimport-article',
  '<g transform="translate(3.51 15.46) scale(0.9298)">' +
    (silo(243, 113, 0.94) +
      silo(150, 162, 0.95) +
      wheat(273, 249, 1.25, 18) +
      wheat(275, 245, 1, -17) +
      coins(254, 242, 5, 33)) +
    '</g>',
);
drawings.set(
  'cocoa-financing',
  '<g transform="translate(25.18 12.13) scale(0.93132)">' +
    (g(
      181,
      131,
      1.12,
      p('M-43 -53 -64 -90Q-13 -82 40 -96L32 -55Q92 -1 72 76Q-1 116 -76 77Q-99 6 -43 -53Z', 18, 3) +
        l('M-47 -50Q6 -39 39 -56M-44 -58Q6 -48 39 -64M-56 -27Q-74 0 -65 22', 4) +
        g(0, 22, 1, o(0, 0, 31, 48, 7, ink, 2.8) + l('M-3 -47C-38 -3 39 5 0 48M1 -47Q52 0 3 47', 3), 'rotate(33)'),
    ) +
      coins(287, 202, 10, 43) +
      coins(238, 247, 4, 36)) +
    '</g>',
);
drawings.set(
  'europeancornbalance-article',
  '<g transform="translate(50 13.58) scale(0.88623)">' +
    (silo(256, 126, 1.04) +
      g(
        161,
        157,
        1.05,
        o(0, -13, 39, 89, 13, ink, 2.8) +
          n(10, (i) => n(5, (j) => rect(-29 + j * 12, -80 + i * 14, 9, 12, 16 + ((i + j) % 3) * 13, ink, 1.1))) +
          p('M-5 105Q-67 58 -62 -40Q-11 0 -5 105Z', 13) +
          p('M-6 105Q2 18 61 -8Q55 80 -6 105Z', 26),
        'rotate(-19)',
      )) +
    '</g>',
);
drawings.set(
  'aluminium-scrap',
  '<g transform="translate(-6.81 -8.67) scale(1.02673)">' +
    (n(3, (i) =>
      g(
        115 + 45 * i,
        118 - 17 * (i % 2),
        0.73,
        cy(0, -46, 35, 102, 17, 14, 39) + o(0, -46, 24, 12, 6) + o(0, -45, 10, 5, 39),
        'rotate(-16)',
      ),
    ) +
      prism(248, 217, 1.03) +
      prism(291, 176, 0.87) +
      l('M228 55q97 -43 104 65l-17 -18m17 18 13 -22M174 228q-49 14 -75 -41l-5 25m5 -25 24 6', 4)) +
    '</g>',
);
drawings.set(
  'heliumlogistics-article',
  '<g transform="translate(-15.24 -12.44) scale(1.04318)">' +
    (n(3, (i) =>
      g(
        135 + 57 * i,
        162 - i * 18,
        0.97,
        cy(0, -53, 33, 124, 11, 7, 25) +
          cy(0, -68, 14, 13) +
          l('M0 -68V-84M-12 -83h24M-33 23q33 28 66 0M-33 35q33 28 66 0', 3),
      ),
    ) +
      g(
        231,
        189,
        1,
        p('M-138 23 -21 71 127 0 124 -71 57 -102 59 -39 -57 13 -138 -17Z', 22, 3) +
          n(3, (i) => badge(-11 + 52 * i, 60 - i * 24, 16, 6)) +
          l('M-26 56 105 -9', 3),
      )) +
    '</g>',
);
const turbine = () =>
  g(
    220,
    147,
    1.18,
    p('M-51 -65 39 -101C101 -118 138 5 87 36L-7 84Z', 22, 3) +
      l('M21 -95C69 -99 117 5 72 41M9 -90C65 -102 106 11 61 46M-16 -78C44 -93 88 17 42 54', 2, 75) +
      g(
        -28,
        12,
        0.98,
        badge(0, 0, 83, 27) +
          o(0, 0, 76, 76, 3, ink, 2) +
          n(19, (i) =>
            g(0, 0, 1, p('M-5 -14Q-16 -44 -5 -70L12 -69Q-9 -46 1 -12Z', 32, 1.6), `rotate(${(i * 360) / 19})`),
          ) +
          badge(0, 0, 17, 30) +
          l('M6 -5q-14 -7 -12 6q3 10 12 4', 2.3),
        'skewY(14)',
      ) +
      p('M4 -88 14 -118 82 -107 71 -95Z', 21),
  );
drawings.set('aircraft-engine-lease', '<g transform="translate(34.04 27.47) scale(0.84153)">' + turbine() + '</g>');
drawings.set(
  'medicinesupply-article',
  '<g transform="translate(-7.45 6.17) scale(0.97428)">' +
    (g(
      179,
      135,
      1,
      cy(0, -35, 68, 108, 27, 17, 39) +
        cy(0, -79, 56, 36) +
        n(19, (i) =>
          l(
            `M${r(54 * Math.cos(((i + 1) * Math.PI) / 20))} ${r(26 * Math.sin(((i + 1) * Math.PI) / 20) - 75)}v26`,
            1.5,
          ),
        ) +
        l('M-37 34h74M0 -5v76', 18, paper),
    ) +
      g(
        283,
        197,
        0.95,
        rect(-75, -30, 150, 60, 8, ink, 3, 30) +
          p('M0 -30H45a30 30 0 1 1 0 60H0Z', 45, 3) +
          l('M15 -17h25', 4, paper),
        'rotate(-40)',
      )) +
    '</g>',
);
drawings.set(
  'cout-panne',
  '<g transform="translate(-24.14 -13.67) scale(1.10854)">' +
    (g(217, 133, 1, box(-64, -56, 0, 128, 112, 37, 22, 15, 7, 3), 'translate(-218 -144)') +
      l('M134 154V60M281 129V43', 7) +
      g(
        214,
        103,
        1,
        n(3, (i) => l(`M${-68 + i * 19} ${-21 + i * 20}q${68 - i * 19} ${-58 + 15 * i} ${136 - i * 38} 0`, 6)) +
          dot(0, 41, 7) +
          l('M-43 50 42 -43', 8, paper),
      ) +
      dial(290, 199, 0.78)) +
    '</g>',
);
const gear = (x: number, y: number, k = 1) =>
  g(
    x,
    y,
    k,
    n(12, (i) => g(0, 0, 1, p('M-15 -51 -10 -72H10L15 -51', 22, 2.6), `rotate(${i * 30})`)) +
      badge(0, 0, 55, 18) +
      badge(0, 0, 34, 4) +
      badge(0, 0, 19, 33),
    'skewY(-13)',
  );
drawings.set(
  'asmlproductivity-article',
  '<g transform="translate(26.72 26.6) scale(0.90316)">' +
    (gear(267, 111, 1.16) + gear(143, 170, 0.91) + dial(284, 216, 0.71)) +
    '</g>',
);
drawings.set(
  'stablecoinrevenue-article',
  '<g transform="translate(29.48 27.03) scale(0.86995)">' +
    (coin(218, 94, 1.13) +
      l('M131 95H89v72l-13 -14m13 14 13 -14M307 95h42v72l-13 -14m13 14 13 -14', 3.4) +
      coins(140, 224, 6, 40) +
      coins(227, 247, 11, 40) +
      coins(314, 218, 5, 39)) +
    '</g>',
);
const wallet = () =>
  g(
    187,
    151,
    1,
    p('M-107 -73 71 -101 104 -74V75H-107Z', 25, 2.7) +
      rect(-92, -105, 159, 86, 8, ink, 2.7, 7) +
      l('M-89 -86H65', 11) +
      rect(-108, -69, 220, 149, 14, ink, 3, 13) +
      rect(-99, -60, 201, 131, 'none', 76, 1.5, 9) +
      rect(29, -23, 91, 56, 30, ink, 2.3, 12) +
      badge(54, 5, 9, 7) +
      rect(-78, -37, 58, 40, 25, ink, 1.8, 6) +
      l('M-56 -36v38m-22 -19h58m-20 -19v38', 2),
    'skewY(-12)',
  );
drawings.set(
  'digital-euro-cost',
  '<g transform="translate(-3.42 16.26) scale(0.9673)">' + (wallet() + coin(302, 150, 1.14, 'eur', 11)) + '</g>',
);
drawings.set(
  'cumcumreform-article',
  '<g transform="translate(18.3 19.93) scale(0.95831)">' +
    g(
      211,
      138,
      1.12,
      l('M0 -92V86M-54 86H54M-98 -54H98', 7) +
        n(2, (i) =>
          g((i ? 1 : -1) * 77, 0, 1, l('M0 -53 -46 40H46L0 -53', 2.6) + p('M-46 40Q0 95 46 40Z', 34, 3)),
        ) +
        badge(0, -54, 11) +
        g(-77, 12, 0.72, l(money.pc, 6)) +
        g(77, 12, 0.72, l(money.eur, 6)),
      'rotate(-9)',
    ) +
    '</g>',
);
drawings.set(
  'invoice-platform-cost',
  '<g transform="translate(67.8 45.79) scale(0.78807)">' +
    (server(-87, 45, 0.8, 4) + paperDoc(266, 135, 1.09, 'eur')) +
    '</g>',
);
drawings.set(
  'invoice-data-access',
  '<g transform="translate(6.56 21.36) scale(0.90067)">' +
    (paperDoc(187, 140, 1.14) +
      g(
        279,
        163,
        1.05,
        o(0, 0, 61, 61, 13, ink, 5) + l(money.eye, 4) + l('M44 44l45 44', 15) + l('M44 44l45 44', 7, 18),
      )) +
    '</g>',
);
drawings.set(
  'invoice-incident-log',
  '<g transform="translate(21.2 29.55) scale(0.8607)">' +
    (paperDoc(200, 143, 1.14, 'warn') + dial(292, 101, 0.84)) +
    '</g>',
);
drawings.set(
  'eudi-request-audit',
  '<g transform="translate(0.86 1.82) scale(1.0146)">' +
    (g(
      192,
      139,
      1.05,
      rect(-109, -75, 218, 150, 23, ink, 3, 10) +
        rect(-97, -62, 194, 124, 7, ink, 2.5, 8) +
        badge(-47, -19, 23, 27) +
        p('M-83 42q34 -63 70 0Z', 21) +
        l('M0 -36h65M0 -16h45M0 5h60', 4),
      'skewY(-14)',
    ) +
      guard(297, 177, 0.99)) +
    '</g>',
);
const background =
  board() +
  [
    [-120, -56],
    [122, -69],
    [93, -125],
    [-117, -99],
  ]
    .map(([x, y]) => l(`M${x + 215} ${y + 148}h10m-5 -5v10`, 2.1, 74))
    .join('');

// A single local sprite serves both languages. Only fixed geometry and allowlisted IDs enter the SVG.
export function toolSprite() {
  const symbols = Array.from(drawings, ([id, art]) => {
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error('Invalid tool drawing key');
    return '<g id="' + id + '"><use href="#circuit"/>' + art + '</g>';
  })
    .join('')
    .replace(/stroke-width="([0-9.]+)"/g, 'stroke-width="var(--tool-line,$1)"');
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 310"><defs><g id="circuit">' +
    background +
    '</g>' +
    symbols +
    '</defs></svg>'
  );
}
