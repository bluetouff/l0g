import { OG, h } from './og-kit.mjs';

const colors = { teal: OG.teal, amber: OG.amber, rose: OG.rose };
const DIM = '#74818b';
const EDGE = '#354148';
const PANEL = '#131a1e';
const W = 414, H = 340;

function art(card) {
  const teal = OG.teal, amber = OG.amber, rose = OG.rose;
  const outline = (content) => `<g stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none">${content}</g>`;
  const circle = (x,y,color) => `<circle cx="${x}" cy="${y}" r="6" fill="${PANEL}" stroke="${color}" stroke-width="2.1"/>`;
  const arrow = (x,y,color) => `<path d="M${x-10} ${y-6}l10 6-10 6" fill="none" stroke="${color}" stroke-width="2"/>`;
  let drawing;
  if (card.site === 'ozans') {
    // The dashed segment conveys a prospective off-site transfer, not a built pipe.
    drawing = outline(`
      <rect x="14" y="58" width="184" height="220" rx="8" fill="#122222" stroke="#264746"/>
      <rect x="216" y="58" width="184" height="220" rx="8" fill="#201c16" stroke="#574526"/>
      <path d="M207 58V278" stroke="${DIM}" stroke-dasharray="4 7"/>
      <path d="M38 207V111l50-24 63 29v107l-52 25-61-25ZM38 111l61 29 52-24M99 140v108" stroke="${teal}" fill="#111a1a"/>
      ${[0,1,2,3].map(i=>`<path d="M49 ${128+i*21}l38 18v12l-38-18ZM107 ${149+i*21}l31-15" stroke="${teal}" opacity=".72"/>`).join('')}
      <path d="M151 172H185" stroke="${teal}" stroke-width="5"/>
      ${circle(185,172,teal)}
      <path d="M191 172H255" stroke="${amber}" stroke-width="3" stroke-dasharray="5 7"/>
      ${arrow(255,172,amber)}
      <path d="M258 222V148l33-35h61l32 35v74ZM258 148h126M291 113l32 35v74M291 148v74M352 148v74" stroke="#92b9cf" fill="#14222a"/>
      ${[272,310,365].map(x=>`<path d="M${x} 208v-15q-11 0-11-9 10 0 11 9 2-9 11-9 0 9-11 9" stroke="#92b9cf"/>`).join('')}
      <path d="M173 132q-12-13 0-26m15 26q-12-13 0-26" stroke="${amber}"/>
      <path d="M207 298h-71m71 0h71" stroke="${DIM}"/>
      ${circle(207,298,amber)}
    `);
  } else if (card.site === 'plan-de-campagne') {
    // The common 354px scale is proportional to 550 MW. These are prospective
    // allocations, not physical measurements; the striped remainder is a model.
    const demand = 354 * 380/550;
    drawing = `
      <defs><pattern id="rem" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L9 0" stroke="${amber}" opacity=".45"/></pattern></defs>
      <rect x="22" y="65" width="370" height="61" rx="9" fill="#172322" stroke="#35514b"/>
      <rect x="30" y="74" width="${demand}" height="43" rx="3" fill="${teal}" opacity=".74"/>
      <path d="M${30+demand} 74v43" stroke="${teal}" stroke-width="3"/>
      <rect x="22" y="175" width="370" height="61" rx="9" fill="#282118" stroke="#594a30"/>
      <rect x="30" y="184" width="${demand}" height="43" rx="3" fill="${teal}" opacity=".54"/>
      <rect x="${30+demand}" y="184" width="${354-demand}" height="43" fill="url(#rem)" stroke="${amber}" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="M${30+demand} 245v16H384v-16" fill="none" stroke="${amber}" stroke-width="2"/>
      <path d="M30 304H384" stroke="${EDGE}"/>
    `;
  } else if (card.site === 'datasud') {
    drawing = outline(`
      <rect x="22" y="70" width="110" height="166" rx="12" fill="#172322" stroke="#3b675b"/>
      <rect x="152" y="70" width="110" height="166" rx="12" fill="#201b23" stroke="#644054"/>
      <rect x="282" y="70" width="110" height="166" rx="12" fill="#211e17" stroke="#64512c"/>
      <path d="M45 113h41l22 21v60H45ZM86 113v22h22M57 151h39m-39 14h39m-39 14h26" stroke="${teal}"/>
      <path d="M175 126h64v55h-64Zm0 17h64M185 135h9m-9 23h44m-44 12h33" stroke="${rose}"/>
      <circle cx="337" cy="152" r="31" stroke="${amber}"/><path d="M350 138c-16-13-32 1-32 14s16 27 32 14M313 148h29m-29 8h26" stroke="${amber}"/>
      <path d="M132 152h20m110 0h20" stroke="${DIM}" stroke-dasharray="3 4"/>
      ${arrow(151,152,DIM)}${arrow(281,152,DIM)}
      <path d="M77 253v24h260v-24M207 277v24" stroke="${DIM}" stroke-dasharray="4 5"/>
      ${circle(207,301,rose)}
    `);
  } else if (card.site === 'voiture-electrique') {
    // Shared scale for the political purchase target and the actual catalogue
    // price. Their difference is not a subsidy estimate. The dotted box marks
    // a proposed repeal, not an already-effective repeal.
    const short = 354 * 10000/19490;
    drawing = `
      <rect x="22" y="65" width="370" height="48" rx="8" fill="#172322" stroke="#35514b"/>
      <rect x="30" y="73" width="${short}" height="32" rx="3" fill="${teal}" opacity=".8"/>
      <rect x="22" y="172" width="370" height="48" rx="8" fill="#282118" stroke="#594a30"/>
      <rect x="30" y="180" width="354" height="32" rx="3" fill="${amber}" opacity=".75"/>
      <path d="M${30+short} 120v45" stroke="${DIM}" stroke-width="1.5" stroke-dasharray="4 5"/>
      <rect x="22" y="256" width="370" height="62" rx="8" fill="#201b23" stroke="${rose}" stroke-dasharray="5 6" stroke-width="1.5"/>
      <path d="M37 275h24v25H37Zm4 7h16m-16 7h12" fill="none" stroke="${rose}" stroke-width="1.6"/>
    `;
  } else {
    drawing = outline(`
      <rect x="24" y="62" width="118" height="170" rx="9" fill="#142020" stroke="#38645c"/>
      <rect x="148" y="84" width="118" height="170" rx="9" fill="#201a24" stroke="#694158"/>
      <rect x="272" y="106" width="118" height="170" rx="9" fill="#211e18" stroke="#65512f"/>
      <path d="M44 97h78v63H44Zm11 15h55m-55 14h38m-38 14h46M44 181h78" stroke="${teal}"/>
      <path d="M168 127h77v71h-77Zm10 15h54m-54 15h45m-45 15h32" stroke="${rose}"/>
      <circle cx="208" cy="190" r="24" stroke="${rose}" fill="#201a24"/><path d="M198 190l8 9 15-19" stroke="${rose}"/>
      <path d="M291 236v-55h21v55m12 0v-83h21v83m12 0v-102h16v102M291 236h83" stroke="${amber}"/>
      <path d="M142 146h6m118 22h6" stroke="${DIM}" stroke-width="3"/>
      <path d="M42 300H371" stroke="${EDGE}"/>
      ${circle(83,300,teal)}${circle(207,300,rose)}${circle(331,300,amber)}
    `);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${drawing}</svg>`;
  return { type: 'img', props: { src: 'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64'), width: W, height: H, style: {position:'absolute', left:0, top:0} } };
}

function label(text,x,y,w,color,size=15,align='center') {
  return h('div',{position:'absolute',left:x,top:y,width:w,display:'flex',justifyContent:align,color,fontSize:size,lineHeight:1.15,whiteSpace:'nowrap'},text);
}

function diagram(card) {
  const en = card.language === 'en';
  let labels;
  if (card.site === 'ozans') labels = [
    label(card.tags[0],14,29,184,OG.teal,18), label(card.tags[1],216,29,184,OG.amber,18),
    label(card.tags[2],0,315,W,OG.amber,15)
  ];
  else if (card.site === 'plan-de-campagne') labels = [
    label(card.tags[0],22,19,370,OG.teal,13,'flex-start'),label('380 MW',22,37,370,OG.bright,23,'flex-start'),
    label(card.tags[1],22,129,370,OG.amber,13,'flex-start'),label('550 MW',22,147,370,OG.bright,23,'flex-start'),
    label(card.tags[2],0,273,W,OG.amber,17),
    label(en?'* Model at 380 MW':'* Hypothèse à 380 MW',0,315,W,OG.muted,14)
  ];
  else if (card.site === 'datasud') labels = [
    label(card.tags[0],18,35,118,OG.teal,13),label(card.tags[1],148,35,118,OG.rose,13),label(card.tags[2],278,35,118,OG.amber,13),
    label(en?'RECORDS TO MATCH':'PIÈCES À RAPPROCHER',0,315,W,OG.muted,15)
  ];
  else if (card.site === 'voiture-electrique') labels = [
    label(card.tags[0],22,19,370,OG.teal,13,'flex-start'),
    label(en?'€10,000':'10 000 €',22,37,370,OG.bright,23,'flex-start'),
    label(card.tags[1],22,126,370,OG.amber,13,'flex-start'),
    label(en?'€19,490':'19 490 €',22,144,370,OG.bright,23,'flex-start'),
    label(card.tags[2],71,277,309,OG.rose,14,'flex-start')
  ];
  else labels = [
    label(card.tags[0],24,33,118,OG.teal,13),label(card.tags[1],148,55,118,OG.rose,13),label(card.tags[2],272,77,118,OG.amber,13)
  ];
  return h('div',{position:'absolute',left:738,top:142,width:W,height:H,display:'flex'},art(card),...labels);
}

export function fieldworkCard(card) {
  const accent = colors[card.accent];
  const en = card.language === 'en';
  return h('div',{
    position:'relative',width:OG.width,height:OG.height,display:'flex',backgroundColor:OG.ink,
    backgroundImage:`radial-gradient(640px 500px at 900px 250px, ${accent}12, transparent 80%)`,color:OG.bright,fontFamily:'JetBrains Mono'
  },
  h('div',{position:'absolute',left:28,top:28,width:1144,height:574,border:'1px solid #293138',borderRadius:13,display:'flex'}),
  h('div',{position:'absolute',left:60,right:58,top:53,display:'flex',justifyContent:'space-between',alignItems:'center'},
    h('div',{display:'flex',alignItems:'baseline',fontSize:32,fontWeight:700,letterSpacing:'-1.6px'},
      'l',h('span',{color:OG.teal},'0'),'g',h('span',{color:'#9fa9b2',margin:'0 13px',fontWeight:400},'×'),h('span',{fontWeight:400,letterSpacing:'-1px'},'Polradar')),
    h('div',{display:'flex',alignItems:'center',color:accent,fontSize:17,letterSpacing:1.1},en?'FIELDWORK':'TERRAIN',h('span',{color:'#858f99',marginLeft:14},card.number))),
  h('div',{position:'absolute',left:62,top:114,width:1076,height:1,display:'flex',backgroundColor:'#293138'}),
  h('div',{position:'absolute',left:64,top:147,width:626,display:'flex',alignItems:'center',fontSize:17,letterSpacing:1.3,color:accent},
    h('div',{width:26,height:2,marginRight:12,backgroundColor:accent}),card.label),
  h('div',{position:'absolute',left:60,top:185,width:637,display:'flex',flexDirection:'column'},
    ...card.titleLines.map((line,i)=>h('div',{display:'flex',fontSize:54,fontWeight:700,lineHeight:1.13,letterSpacing:'-1.5px',whiteSpace:'nowrap',color:i===card.titleLines.length-1?accent:OG.bright},line)),
    h('div',{display:'flex',flexDirection:'column',paddingLeft:4,marginTop:23,fontSize:21,lineHeight:1.45,color:'#b7bec5'},
      ...card.subtitleLines.map(line=>h('div',{display:'flex',whiteSpace:'nowrap'},line)))),
  diagram(card),
  h('div',{position:'absolute',left:62,top:516,width:1076,height:1,display:'flex',backgroundColor:'#293138'}),
  h('div',{position:'absolute',left:62,right:62,top:543,display:'flex',justifyContent:'space-between',alignItems:'center'},
    h('div',{display:'flex',fontSize:17,color:'#b7bec5'},'l0g.fr'+card.path),
    h('div',{display:'flex',color:OG.teal,fontSize:15,letterSpacing:0.2},en?'PRIMARY SOURCES · OPEN ACCESS':'SOURCES PRIMAIRES · ACCÈS LIBRE')));
}
