// Static geometry only. All SVG attributes come from numeric coordinates or fixed paint tokens.
export type AtlasGlyph = 'chip' | 'rack' | 'bank' | 'papers' | 'office' | 'tank';
const rep = (n: number, f: (index: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
export function atlasArt(name: AtlasGlyph, scene = false) {
  const col = 'currentColor';
  const p = (x: number, y: number, z: number) =>
    [0.87 * (x - y), 0.44 * (x + y) - z].map((v) => +v.toFixed(2)).join(',');
  const poly = (ps: [number, number, number][], f = 'var(--color-surface)', s = col, w = 1) =>
    '<polygon points="' +
    ps.map((a) => p(...a)).join(' ') +
    '" fill="' +
    f +
    '" stroke="' +
    s +
    '" stroke-width="' +
    w +
    '"/>';
  const ln = (a: [number, number, number], b: [number, number, number], c = col, w = 0.85) =>
    '<path d="M' + p(...a) + ' L' + p(...b) + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>';
  const tint = (a: number) => 'color-mix(in srgb,' + col + ' ' + a + '%,var(--color-surface))';
  function box(x: number, y: number, z: number, a: number, b: number, c: number, k = 18, w = 1) {
    let X = x + a,
      Y = y + b,
      Z = z + c;
    return (
      poly(
        [
          [x, Y, z],
          [X, Y, z],
          [X, Y, Z],
          [x, Y, Z],
        ],
        tint(k * 0.56),
        col,
        w,
      ) +
      poly(
        [
          [X, y, z],
          [X, Y, z],
          [X, Y, Z],
          [X, y, Z],
        ],
        tint(k * 0.18),
        col,
        w,
      ) +
      poly(
        [
          [x, y, Z],
          [X, y, Z],
          [X, Y, Z],
          [x, Y, Z],
        ],
        tint(k),
        col,
        w,
      )
    );
  }
  const square = (r: number, z: number, h: number, k = 22) => box(-r, -r, z, 2 * r, 2 * r, h, k);
  const plate = square(43, -5, 5, 12) + square(39, 0, 2, 25);
  const rack = (n = 5) =>
    rep(n, (i) => {
      let z = 3 + i * 14;
      return (
        box(-34, -29, z, 68, 58, 11, 26) +
        ln([-30, 29, z + 5], [0, 29, z + 5], col, 2.4) +
        rep(4, (j) => ln([13 + j * 5, 29, z + 5], [15 + j * 5, 29, z + 5], col, 2.4)) +
        rep(10, (j) => ln([34, -23 + j * 5, z + 2], [34, -23 + j * 5, z + 8]))
      );
    }) + rep(7, (i) => ln([-18, -16 + i * 5, 14 * n], [18, -16 + i * 5, 14 * n], col, 1.3));
  const bank = () =>
    square(38, 2, 5) +
    square(34, 7, 5) +
    rep(4, (i) => rep(2, (j) => box(-31 + i * 18, -30 + j * 52, 12, 8, 8, 39, 42))) +
    square(37, 51, 5) +
    square(39, 56, 3, 44) +
    poly(
      [
        [-39, 39, 59],
        [0, 39, 85],
        [39, 39, 59],
      ],
      tint(32),
    ) +
    poly(
      [
        [0, 39, 85],
        [0, -39, 85],
        [39, -39, 59],
        [39, 39, 59],
      ],
      tint(18),
    ) +
    poly(
      [
        [-25, 39, 63],
        [0, 39, 78],
        [25, 39, 63],
      ],
      tint(7),
    );
  const chip = () =>
    rep(
      4,
      (j) =>
        '<g transform="scale(' +
        (j % 2 ? -1 : 1) +
        ' ' +
        (j < 2 ? -1 : 1) +
        ')">' +
        rep(
          7,
          (i) =>
            '<path d="M' + (4 + i * 5) + ' 0v' + (37 - i * 2.52) + '" stroke="' + col + '" stroke-width="2"/>',
        ) +
        '</g>',
    ) +
    square(33, 4, 9, 38) +
    rep(
      9,
      (i) =>
        ln([33, -28 + i * 7, 4], [33, -28 + i * 7, 13], col, 2) +
        ln([-28 + i * 7, 33, 4], [-28 + i * 7, 33, 13], col, 2),
    ) +
    square(23, 13, 5, 15) +
    square(17, 18, 3, 67) +
    rep(5, (i) => ln([-14, -12 + i * 6, 21], [14, -12 + i * 6, 21], 'var(--color-surface)'));
  const papers = () =>
    rep(4, (i) => box(-26 + i, -32, 4 + i * 6, 52, 64, 3, 27)) +
    rep(6, (i) => ln([-15, -19 + i * 7, 25], [i === 5 ? 0 : 17, -19 + i * 7, 25], col, i ? 1.2 : 3));
  const office = () =>
    box(-30, -25, 2, 56, 48, 62, 20) +
    rep(
      7,
      (i) =>
        ln([-30, 23, 9 + 8 * i], [26, 23, 9 + 8 * i], col, 1.4) +
        ln([26, -25, 9 + 8 * i], [26, 23, 9 + 8 * i], col, 1.4),
    ) +
    rep(6, (i) => ln([-26 + i * 9, 23, 2], [-26 + i * 9, 23, 64], col, 1.2)) +
    box(-23, -19, 64, 39, 33, 7, 41) +
    box(-18, -12, 71, 16, 15, 7);
  const tank = () =>
    '<path d="M-40 -58v51a40 17 0 0 0 80 0v-51" fill="' +
    tint(18) +
    '" stroke="' +
    col +
    '"/>' +
    rep(4, (i) => '<path d="M-40 ' + (-52 + i * 12) + 'a40 17 0 0 0 80 0" fill="none" stroke="' + col + '"/>') +
    '<ellipse cx="0" cy="-58" rx="40" ry="17" stroke="' +
    col +
    '" fill="' +
    tint(35) +
    '"/><ellipse cx="0" cy="-59" rx="35" ry="13" stroke="' +
    col +
    '" fill="' +
    tint(14) +
    '"/>' +
    box(-6, -6, 59, 12, 12, 7) +
    rep(10, (i) => '<path d="M-28 ' + (-50 + i * 6) + 'h9" stroke="' + col + '"/>') +
    '<path d="M-28 -52V5M-19 -52V7" stroke="' +
    col +
    '"/>';
  const item = { rack, bank, chip, papers, office, tank };
  const drawing = plate + item[name]();
  if (!scene)
    return (
      '<svg class="iso" viewBox="-84 -102 168 152" aria-hidden="true" stroke-linejoin="round">' +
      drawing +
      '</svg>'
    );
  const unit = (s: string, x: number, y: number, scale = 1) =>
    '<g transform="translate(' + x + ',' + y + ') scale(' + scale + ')">' + s + '</g>';
  const trace = (x: number, y: number, v: number, w: number) =>
    '<path d="M' +
    x +
    ' ' +
    y +
    'l' +
    v +
    ' ' +
    v * 0.5 +
    'l' +
    w +
    ' ' +
    -w * 0.5 +
    '" stroke="' +
    col +
    '" fill="none"/><circle cx="' +
    (x + v + w) +
    '" cy="' +
    (y + (v - w) * 0.5) +
    '" r="2" fill="' +
    col +
    '"/>';
  const city =
    name === 'papers'
      ? unit(plate + rack(6), 312, 175, 1.53) +
        unit(plate + papers(), 178, 264, 1.35) +
        unit(plate + papers(), 447, 267, 1.35) +
        unit(plate + chip(), 316, 328, 1.13)
      : name === 'rack'
        ? unit(plate + rack(7), 330, 172, 1.38) +
          unit(plate + rack(6), 203, 238, 1.38) +
          unit(plate + rack(5), 456, 237, 1.38) +
          unit(plate + chip(), 328, 307, 1.38)
        : name === 'tank'
          ? unit(plate + tank(), 312, 169, 1.6) +
            unit(plate + tank(), 176, 239, 1.3) +
            unit(plate + tank(), 443, 242, 1.35) +
            unit(plate + office(), 301, 306, 1.12)
          : unit(plate + office(), 214, 190, 1.36) +
            unit(plate + bank(), 368, 269, 2.02) +
            unit(plate + papers(), 181, 307, 1.28);
  return (
    '<svg viewBox="0 0 660 415" aria-hidden="true" stroke-linejoin="round" fill="none">' +
    '<g opacity=".14" stroke="' +
    col +
    '" stroke-width=".8">' +
    rep(25, (i) => '<path d="M-100 ' + (i * 22 - 250) + 'l900 450 M-100 ' + (i * 22 + 160) + 'l900 -450"/>') +
    '</g>' +
    '<g opacity=".7">' +
    rep(
      4,
      (i) =>
        trace(357 + i * 12, 295, 113, 109) + trace(90 + i * 11, 121, 176, 90) + trace(350, 204 + i * 11, 104, 121),
    ) +
    '</g>' +
    city +
    rep(
      5,
      (i) =>
        '<path d="M' +
        [115, 485, 560, 144, 505][i] +
        ' ' +
        [105, 98, 165, 342, 334][i] +
        'h13m-6.5 -6.5v13" stroke="' +
        col +
        '" stroke-width="1.5"/>',
    ) +
    '</svg>'
  );
}
