// Source: NVIDIA Form 10-Q for 25 October 2026, Note 10, Guarantees (E14).
// The three segments are lengths on a single scale, in billions of US dollars.
export function cubaGuaranteesFigure(lang) {
  if (lang !== 'fr' && lang !== 'en') throw new Error('Unsupported figure language');
  const tr = (fr, en) => lang === 'fr' ? fr : en;
  const amounts = [105, 9.5, 3.5];
  const total = amounts.reduce((sum, amount) => sum + amount, 0);
  const number = value => String(value).replace('.', tr(',', '.'));
  const colours = ['#76e3d3', '#f4bb64', '#f19492'];
  const unit = tr('Md$', 'bn');
  const label = value => lang === 'fr' ? number(value) + ' ' + unit : '$' + number(value) + unit;
  const title = tr('Les garanties de NVIDIA', 'NVIDIA’s guarantees');
  const description = tr(
    'Au 25 octobre 2026, le plafond brut de 118 milliards de dollars inclut 105 milliards pour SB Energy, 9,5 pour l’électricité et les systèmes et 3,5 pour les locaux et l’alimentation des fournisseurs de cloud spécialisés.',
    'On 25 October 2026 the $118 billion ceiling includes $105 billion for SB Energy, $9.5 billion for power and systems and $3.5 billion for specialist cloud facilities and power.',
  );
  const width = 392;
  const centre = index => 24 + width * (amounts.slice(0, index).reduce((a, b) => a + b, 0) + amounts[index] / 2) / total;
  const bar = amounts.map((value, i) => {
    const size = value * width / total;
    return `<rect x="${centre(i) - size / 2}" y="104" width="${size}" height="28" fill="${colours[i]}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="auto" viewBox="0 0 440 266" role="img" aria-labelledby="nvg-title nvg-desc">
<title id="nvg-title">${title}</title>
<desc id="nvg-desc">${description}</desc>
<rect width="440" height="266" rx="8" fill="#10191f"/>
<g font-family="sans-serif" font-size="13" fill="#ecf1f2">
  <text x="24" y="28" font-size="16" font-weight="600">${title}</text>
  <text x="416" y="28" text-anchor="end" fill="#becdd1">${tr('25 octobre 2026','25 October 2026')}</text>
  <path d="M24 42H416" fill="none" stroke="#43565c"/>
  <text x="24" y="64" fill="#c6d6d8">${tr('Exposition brute maximale','Maximum gross exposure')}</text>
  <text x="416" y="65" text-anchor="end" font-size="18" font-weight="600">${label(total)}</text>
  <text x="24" y="92" fill="${colours[0]}">SB Energy · Ohio</text>
  <text x="361" y="92" fill="${colours[0]}" font-weight="600" font-size="15" text-anchor="end">${label(amounts[0])}</text>
  ${bar}
  <path d="M${centre(1)} 132V158H363" fill="none" stroke="${colours[1]}" stroke-width="1.3"/>
  <text x="24" y="163">${tr('Électricité et systèmes','Power and systems')}</text>
  <text x="352" y="163" text-anchor="end" fill="${colours[1]}" font-size="15" font-weight="600">${label(amounts[1])}</text>
  <path d="M${centre(2)} 132V193H363" fill="none" stroke="${colours[2]}" stroke-width="1.3"/>
  <text x="24" y="191">${tr('Cloud spécialisé','Specialist cloud operators')}</text>
  <text x="24" y="208" fill="#becdd1" font-size="12">${tr('Terrains, bâtiments et alimentation électrique','Land, buildings and power')}</text>
  <text x="352" y="198" text-anchor="end" fill="${colours[2]}" font-size="15" font-weight="600">${label(amounts[2])}</text>
  <path d="M24 224H416" fill="none" stroke="#43565c"/>
  <text x="24" y="247" fill="#becdd1" font-size="12">${tr('Milliards de dollars US','Billions of US dollars')}</text>
  <text x="416" y="247" fill="#becdd1" text-anchor="end" font-size="12">NVIDIA · 10-Q · Note 10</text>
</g></svg>`;
}
