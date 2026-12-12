/* Offline bilingual UI. Inputs never enter HTML; no storage, analytics or requests. */
(function(){
 'use strict';
 const M=window.CocoaModel;
 const T={
  "fr": {
    "pageTitle": "Financer le cacao : marge ou trésorerie ?",
    "eyebrow": "LE LABO l0g / CACAO",
    "title": "Rentable sur le papier.\nFinançable en pratique ?",
    "intro": "Modifiez un lot d’achat-revente pour voir ce que le délai de paiement, le change et le crédit disponible font à sa trésorerie.",
    "fiction": "Tous les paramètres de départ sont fictifs. Ce ne sont ni des tarifs de marché ni les comptes de COCOBOD.",
    "inputs": "Votre lot",
    "inputsNote": "Coûts payés au départ, vente encaissée à la fin. L’avance client arrive avant l’achat.",
    "tonnes": "Volume acheté et revendu",
    "farmgate": "Prix d’achat au producteur",
    "other": "Autres coûts initiaux",
    "saleUsd": "Prix de vente du lot",
    "fx": "Taux de change réalisé",
    "ownCash": "Trésorerie propre disponible",
    "creditLimit": "Crédit confirmé disponible",
    "advancePct": "Avance de l’acheteur",
    "annualRate": "Taux annuel simple du prêt",
    "days": "Délai jusqu’au solde client",
    "tonnesUnit": "tonnes",
    "localUnit": "GHS / tonne",
    "saleUnit": "USD / tonne",
    "fxUnit": "GHS pour 1 USD",
    "moneyUnit": "GHS (cedis ghanéens)",
    "advanceUnit": "% de la facture finale",
    "rateUnit": "% par an · base 365 jours",
    "dayUnit": "jours après l’achat",
    "presets": "Comparer des hypothèses",
    "base": "Base : 90 jours",
    "credit": "Crédit plafonné",
    "late": "Paiement à 300 jours",
    "strong": "Cedi plus fort",
    "advance": "Avance de 25 %",
    "presetsNote": "Chaque exemple rétablit les paramètres de départ avant de modifier une seule hypothèse.",
    "results": "Le diagnostic",
    "result1": "Besoin d’emprunt initial",
    "result2": "Financement manquant",
    "result3": "Résultat du lot après intérêts",
    "result4": "Trésorerie après remboursement",
    "conditional": "Calcul conditionnel : le crédit requis dépasse la ligne confirmée. L’achat ne peut pas être financé tel quel.",
    "resultNote": "Le résultat n’est pas un bénéfice net d’entreprise : fiscalité, frais non saisis et risques non modélisés sont exclus.",
    "flow": "Suivre l’argent",
    "cost": "Dépense initiale",
    "revenue": "Vente totale",
    "buyerAdvance": "Dont avance déjà reçue",
    "remainingReceipt": "Solde client encaissé à la fin",
    "interest": "Intérêts à régler",
    "repaymentShortfall": "Manque pour solder le financement",
    "thresholds": "Les seuils de ce modèle",
    "bePrice": "Prix de vente couvrant les coûts et intérêts",
    "beDays": "Délai absorbant la marge initiale",
    "thresholdNote": "Ces seuils ne sont ni des cours-cibles ni une promesse de crédit. Le prix d’équilibre recalcule l’avance en proportion de la facture.",
    "export": "Exporter ce scénario (CSV)",
    "methods": "Méthode et limites",
    "method1": "Un lot agrégé de la collecte à la revente, pas la marge d’une société d’achat agréée réelle. Les tonnes achetées sont toutes revendues. Un seul taux de change est appliqué à l’avance et au solde.",
    "method2": "Emprunt requis = max(0, coûts − trésorerie propre − avance). Intérêts = emprunt requis × taux annuel × jours / 365. Résultat = vente totale − coûts − intérêts.",
    "method3": "L’avance est une partie de la vente, jamais une recette supplémentaire. Le capital remboursé n’est pas une charge : seuls les intérêts réduisent le résultat. Une perte peut être absorbée par les fonds propres sans défaut de remboursement.",
    "method4": "Le crédit est supposé disponible jusqu’à l’encaissement final, sans frais, échéance intermédiaire ni capitalisation d’intérêts. Si le crédit manque, tous les résultats supposent que le financement manquant est obtenu aux mêmes conditions.",
    "method5": "Pas de défaut client, pertes physiques, impôts, couverture de change, frais de stockage évolutifs ni risque de renouvellement du crédit. Les fonds propres n’ont pas de coût d’opportunité dans ce calcul. Les valeurs ne constituent pas un conseil d’investissement.",
    "privacy": "Calcul local · aucune API · aucun traceur · aucune sauvegarde des saisies",
    "article": "Lire l’enquête",
    "themeLight": "Thème clair",
    "themeDark": "Thème sombre",
    "invalid": "Vérifiez les champs signalés. Aucune estimation n’est affichée tant que la saisie est invalide.",
    "scaleError": "Le montant du lot dépasse la limite numérique du modèle (10 000 milliards de GHS). Réduisez le volume ou les prix.",
    "fundable_profitable": "Finançable, résultat non négatif",
    "fundable_loss": "Finançable, mais déficitaire",
    "gap_profitable": "Marge positive ou nulle, crédit insuffisant",
    "gap_loss": "Crédit insuffisant et résultat négatif",
    "already_negative": "Marge négative avant intérêts",
    "no_interest_limit": "Pas de seuil lié aux intérêts",
    "zero_days": "Dès le départ",
    "daySuffix": "jours",
    "legendMoney": "Montants en cedis (GHS), arrondis à l’unité. Calculs internes non arrondis."
  },
  "en": {
    "pageTitle": "How much does a cocoa trader need to borrow?",
    "eyebrow": "THE l0g LAB / COCOA",
    "title": "Can a cocoa trader afford to buy the beans?",
    "intro": "A trader in Ghana pays farmers upfront and may wait months for the buyer to pay. Change the exchange rate, the payment date or the credit limit to see how much the trader must borrow and how much profit is left.",
    "fiction": "These examples use hypothetical figures. Actual market prices and COCOBOD accounts may differ.",
    "inputs": "Your cocoa purchase",
    "inputsNote": "The trader receives any advance before buying the beans, pays all costs upfront and collects the balance at the end.",
    "tonnes": "Volume bought and resold",
    "farmgate": "Farmgate purchase price",
    "other": "Other upfront costs",
    "saleUsd": "Selling price",
    "fx": "Realised exchange rate",
    "ownCash": "Cash on hand",
    "creditLimit": "Credit line",
    "advancePct": "Advance from buyer",
    "annualRate": "Simple annual borrowing rate",
    "days": "Time to final customer payment",
    "tonnesUnit": "metric tonnes",
    "localUnit": "GHS / tonne",
    "saleUnit": "USD / tonne",
    "fxUnit": "GHS per USD",
    "moneyUnit": "GHS (Ghanaian cedis)",
    "advanceUnit": "% of final invoice",
    "rateUnit": "% per year · 365-day basis",
    "dayUnit": "days after purchase",
    "presets": "Compare assumptions",
    "base": "Base: 90 days",
    "credit": "Credit capped",
    "late": "Payment after 300 days",
    "strong": "Stronger cedi",
    "advance": "25% advance",
    "presetsNote": "Each example resets the starting inputs before changing just one assumption.",
    "results": "Can the trade go ahead?",
    "result1": "Initial borrowing required",
    "result2": "Funding gap",
    "result3": "Profit or loss after interest",
    "result4": "Cash after debt repayment",
    "conditional": "The credit line falls short. The figures below assume the trader can borrow the difference on the same terms.",
    "resultNote": "This figure covers one purchase and resale. Taxes, other expenses and risks outside this example also affect the company’s net profit.",
    "flow": "Follow the money",
    "cost": "Upfront expenditure",
    "revenue": "Total sale revenue",
    "buyerAdvance": "Advance included in the sale",
    "remainingReceipt": "Balance due from the buyer",
    "interest": "Interest due",
    "repaymentShortfall": "Cash shortfall at final repayment",
    "thresholds": "Break-even points",
    "bePrice": "Selling price covering costs and interest",
    "beDays": "Days until interest eats up the margin",
    "thresholdNote": "The break-even price adjusts the advance in proportion to the invoice. These estimates are specific to your example and give no assurance about prices or available credit.",
    "export": "Export this scenario (CSV)",
    "methods": "Method and limitations",
    "method1": "The calculation follows one batch of cocoa from purchase to resale. It assumes the trader sells every tonne at the same exchange rate for the advance and the balance. A licensed buying company’s actual margin may differ.",
    "method2": "Required loan = max(0, costs − own cash − advance). Interest = required loan × annual rate × days / 365. Result = total revenue − costs − interest.",
    "method3": "The advance counts towards the sale price. Interest reduces profit, while repaying principal reduces the outstanding debt. A trader with enough cash can repay the loan even if the trade loses money.",
    "method4": "Credit is assumed available until final collection, without fees, interim maturities or compounded interest. Where credit is insufficient, all results assume the missing finance is obtained on the same terms.",
    "method5": "No customer default, physical loss, tax, currency hedge, changing storage costs or refinancing risk. Own cash carries no opportunity cost in this calculation. The results are not investment advice.",
    "privacy": "Local calculation · no API · no trackers · no saved inputs",
    "article": "Read the analysis",
    "themeLight": "Light theme",
    "themeDark": "Dark theme",
    "invalid": "Check the highlighted fields to see your results.",
    "scaleError": "The lot exceeds the numerical limit (GHS10 trillion). Reduce the volume or prices.",
    "fundable_profitable": "Enough credit to buy the beans and at least break even",
    "fundable_loss": "Enough credit to buy the beans, with a loss on resale",
    "gap_profitable": "The trade would at least break even, but credit falls short",
    "gap_loss": "Credit falls short and the trade would lose money",
    "already_negative": "Negative margin before interest",
    "no_interest_limit": "Interest sets no deadline for breaking even",
    "zero_days": "Immediately",
    "daySuffix": "days",
    "legendMoney": "Amounts in cedis (GHS), rounded to whole units. Calculations use unrounded values."
  }
};
 const $=id=>document.getElementById(id);
 const query=new URLSearchParams(location.search);
 let lang=(query.get('lang') ?? document.documentElement.lang)==='en'?'en':'fr';
 let last=null;
 const presets={base:{},credit:{creditLimit:3000000},late:{days:300},strong:{fx:9},advance:{advancePct:25}};
 function fmt(v,decimals=0){return new Intl.NumberFormat(lang==='fr'?'fr-FR':'en-GB',{minimumFractionDigits:decimals,maximumFractionDigits:decimals}).format(v);}
 function translate(){
  document.documentElement.lang=lang;
  document.querySelector('.brand').href = lang === 'en' ? '/en/' : '/';document.title=T[lang].pageTitle+' | l0g';
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=T[lang][el.dataset.i18n];});
  $('lang-fr').setAttribute('aria-pressed',String(lang==='fr'));$('lang-en').setAttribute('aria-pressed',String(lang==='en'));
  document.querySelector('nav').setAttribute('aria-label',lang==='fr'?'Langue et affichage':'Language and display');
  $('theme').textContent=document.documentElement.dataset.theme==='light'?T[lang].themeDark:T[lang].themeLight;
  const offline=location.pathname.endsWith('SIMULATEUR-FR-EN.html');
  $('article-link').href=offline?(lang==='fr'?'LIRE-FR.html':'READ-EN.html'):(lang==='fr'?'/posts/cacao-ghana-financement-tresorerie/':'/en/analysis/ghana-cocoa-financing-cash-crisis/');
  update();
 }
 function update(){
  const input={};let invalid=false;
  for(const key of M.keys){
   const el=$(key),raw=el.value.trim(),v=raw===''?NaN:Number(raw),limits=M.bounds[key];
   const bad=!Number.isFinite(v)||v<limits[0]||v>limits[1];
   el.setAttribute('aria-invalid',String(bad));input[key]=v;invalid=invalid||bad;
  }
  let r,error=T[lang].invalid;
  if(!invalid){try{r=M.calculate(input);}catch(e){invalid=true;error=e.message==='scale'?T[lang].scaleError:T[lang].invalid;}}
  $('valid-results').hidden=invalid;$('input-error').hidden=!invalid;
  if(invalid){last=null;$('status').textContent='…';$('status').dataset.state='invalid';$('input-error').textContent=error;return;}
  last={input,result:r};$('input-error').textContent='';
  $('status').textContent=T[lang][r.status];$('status').dataset.state=r.status;
  $('conditional').hidden=r.fundable;
  for(const key of ['requiredLoan','fundingGap','result','finalCash','cost','revenue','advance','remainingReceipt','interest','repaymentShortfall'])$('out-'+key).textContent=fmt(r[key]);
  $('out-breakEvenUsd').textContent=fmt(r.breakEvenUsd,2)+' USD / t';
  $('out-breakEvenDays').textContent=r.horizon==='finite'?(r.breakEvenDays===0?T[lang].zero_days:fmt(r.breakEvenDays,1)+' '+T[lang].daySuffix):T[lang][r.horizon];
 }
 function preset(name){for(const key of M.keys)$(key).value=String(({...M.defaults,...presets[name]})[key]);update();}
 $('inputs').addEventListener('submit',e=>e.preventDefault());$('inputs').addEventListener('input',update);
 $('lang-fr').addEventListener('click',()=>{lang='fr';translate();});$('lang-en').addEventListener('click',()=>{lang='en';translate();});
 $('theme').addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='light'?'dark':'light';translate();});
 document.querySelectorAll('[data-preset]').forEach(el=>el.addEventListener('click',()=>preset(el.dataset.preset)));
 $('export').addEventListener('click',()=>{
  if(!last)return;
  const rows=[['section','metric','value','unit_or_note'],['metadata','status','hypothetical','not observed or forecast'],['metadata','day_basis','365','simple interest'],['metadata','model_version',M.version,'']];
  const units={tonnes:'t',farmgate:'GHS/t',other:'GHS/t',saleUsd:'USD/t',fx:'GHS/USD',ownCash:'GHS',creditLimit:'GHS',advancePct:'percent',annualRate:'percent_per_year',days:'days'};
  for(const [k,v]of Object.entries(last.input))rows.push(['input',k,String(v),units[k]]);
  for(const [k,v]of Object.entries(last.result))rows.push(['result',k,String(v===null?'':v),k==='breakEvenUsd'?'USD/t':k==='breakEvenDays'?'days':typeof v==='number'?'GHS':'']);
  const text='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='l0g-cacao-scenario.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
 for(const key of M.keys)$(key).disabled=false;
 translate();
})();
