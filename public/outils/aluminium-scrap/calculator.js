/* l0g.fr | Offline bilingual interface. All user text is handled with textContent. */
(function () {
  'use strict';
  const translations = {
    en: {
      rounding:'Display rounded to 0.1 tonne; calculations retain full precision. Rounded components may differ slightly from the displayed total.', source_sortcas:'European Commission / CORDIS: SortCAS', theme:'Light / dark', eyebrow:'COMMODITIES / EDUCATIONAL MODEL', title:'How much aluminium can we recover?',
      dek:'Export restrictions can keep scrap in Europe. How much of it can local plants actually recycle? Try changing the quality of the scrap, the space in the furnaces and the orders on the books.',
      notice:'The examples use hypothetical figures. They illustrate how recycling works, without predicting the effects of EU policy.',
      presets:'Three hypothetical starting points', preset_capacity:'Capacity constraint', preset_quality:'Quality constraint', preset_aligned:'Capacity meets demand',
      inputs:'Your assumptions for one year', units:'Enter spare capacity and new orders in tonnes of incoming scrap. Leave out any volumes already committed.',
      q_label:'Incoming scrap (t)', q_help:'Choose a volume for your example. The actual tonnage covered by future rules is unknown.',
      a_label:'Usable after sorting (%)', a_help:'The percentage that meets the plant’s requirements.',
      c_label:'Additional processing capacity (t)', c_help:'A limit on incoming scrap, not on output of finished metal.',
      d_label:'Scrap needed to fill orders (t)', d_help:'How much scrap would the plant need to fill its orders at this yield? Adjust this figure if you change the yield.',
      y_label:'Metal yield (%)', y_help:'The share of treated material recovered as metal. Residues may have other recovery routes.',
      reset:'Reset the example', results:'Where the scrap goes', metal:'Recovered metal', tonnes:'metric tonnes',
      treated:'Scrap processed', compatible:'Usable scrap', residual:'Residue', unassigned:'Unprocessed scrap',
      legend:'The solid area shows recovered metal, the striped area residue and the outline unprocessed scrap. Other plants may be able to use the last two.',
      boundary:'This figure measures local output. To estimate the net gain worldwide, we would need to know where the scrap would otherwise have gone. The model leaves prices, emissions and changes in collection aside.',
      method:'How the calculation works', formula1:'Usable scrap = incoming scrap × usable share.',
      formula2:'Scrap processed = the lowest of usable volume, spare capacity and scrap needed to fill orders.',
      formula3:'Metal = scrap processed × yield. Residue = scrap processed − metal. Unprocessed scrap = incoming scrap − scrap processed.',
      limits:'Assumptions: one period, no inventory carry-over calculation and no alloy-blending model. Sorting is summarised as a compatible share. Capacity and outlets must refer to the same route. These simplifications do not replace a detailed industrial balance.',
      context:'The European Commission and trade associations explain how quality and demand limit recycling. The figures in this example are illustrative.',
      privacy:'Local calculations. No account, cookies, trackers or API requests. External documentary links are opened only when you choose them.',
      version:'Version: 6 September 2026', error:'Enter all five values within the displayed limits. Quantities must be whole tonnes; percentages can have one decimal place.',
      invalid:'Results are hidden while an input is invalid.', binding:'Binding constraint: ', quality:'scrap quality', capacity:'processing capacity', outlets:'customer orders', empty:'No incoming material in this scenario.',
      share:'of the incoming scrap volume recovered as metal.', chartTitle:'Breakdown of incoming material', chartDesc:'Hypothetical scenario: recovered metal, route residues and material still needing an outlet.',
      balance:'Total = metal + residue + unprocessed scrap', pageTitle:'Aluminium recycling calculator | l0g'
    },
    fr: {
      theme: "Clair / sombre",
      eyebrow: "MATIÈRES PREMIÈRES / MODÈLE PÉDAGOGIQUE",
      title: "Du déchet retenu au métal recyclé.",
      dek: "Une frontière peut changer la destination d’un déchet. Elle ne crée ni sa qualité, ni un four disponible, ni un client.",
      notice: "Tous les chiffres préremplis sont fictifs. Ce calcul n’est ni une prévision, ni une estimation de l’effet d’une mesure européenne.",
      presets: "Trois points de départ fictifs",
      preset_capacity: "Capacité limitante",
      preset_quality: "Qualité limitante",
      preset_aligned: "Chaîne alignée",
      inputs: "Vos hypothèses pour une année",
      units: "Capacité et débouchés : volumes supplémentaires, nets des engagements existants, exprimés en tonnes de déchets entrants équivalentes.",
      q_label: "Déchets à orienter vers ce circuit (t)",
      q_help: "Ce volume est une hypothèse. Il ne représente pas le champ du futur règlement.",
      a_label: "Part compatible après tri (%)",
      a_help: "Part du flux utilisable dans la chaîne étudiée, selon les qualités et les procédés retenus.",
      c_label: "Capacité supplémentaire de traitement (t)",
      c_help: "Plafond d’entrée dans les installations, pas capacité de production de métal fini.",
      d_label: "Débouchés commerciaux équivalents (t)",
      d_help: "Volume entrant que les commandes peuvent soutenir au rendement choisi. À réviser si le rendement change.",
      y_label: "Rendement de récupération du circuit (%)",
      y_help: "Part de la matière traitée qui ressort comme métal. Les résidus peuvent avoir d’autres voies de valorisation.",
      reset: "Réinitialiser l’exemple",
      results: "Bilan de matière du circuit",
      metal: "Métal récupéré",
      tonnes: "tonnes",
      treated: "Déchets traités",
      compatible: "Déchets compatibles",
      residual: "Résidus / fractions non récupérées",
      unassigned: "Matière encore à orienter",
      legend: "Graphique : aplat = métal ; hachures = résidus ; contour = matière à réorienter. Les résidus et la matière à réorienter ne sont pas nécessairement perdus.",
      rounding: "Affichage arrondi à 0,1 tonne ; le calcul conserve les décimales. La somme des arrondis peut légèrement différer du total affiché.",
      boundary: "Le métal affiché n’est pas un gain net de production mondiale. Le modèle ne calcule ni prix, ni émissions, ni réorientation internationale, ni évolution de la collecte.",
      method: "Ce que calcule l’outil",
      formula1: "Flux compatible = volume entrant × part compatible.",
      formula2: "Flux traité = minimum du flux compatible, de la capacité et des débouchés.",
      formula3: "Métal = flux traité × rendement. Résidus = traité − métal. Matière à orienter = entrant − traité.",
      limits: "Hypothèses : une seule période, pas de report de stock calculé, pas de mélange d’alliages modélisé. Le tri est résumé dans une part compatible. Les capacités et débouchés doivent concerner le même circuit. Ces simplifications ne remplacent pas un bilan industriel détaillé.",
      context: "Contexte documentaire : la Commission européenne et les fédérations décrivent des contraintes de qualité et de débouchés. Aucun coefficient du modèle n’est calibré sur leurs données.",
      source_sortcas: "Commission européenne / CORDIS : SortCAS",
      privacy: "Calculs locaux, sans compte, sans cookie, sans traceur et sans requête à une API. Les liens documentaires externes ne sont ouverts que sur votre action.",
      version: "Version du 6 septembre 2026",
      error:'Renseignez les cinq valeurs dans les limites affichées. Quantités en tonnes entières ; pourcentages avec une décimale au maximum.',
      invalid:'Les résultats sont masqués tant qu’une valeur est invalide.', binding:'Contrainte limitante : ', quality:'matière compatible', capacity:'capacité de traitement', outlets:'débouchés commerciaux',
      empty:'Aucune matière entrante dans ce scénario.', share:'du volume entrant récupéré sous forme de métal.', chartTitle:'Répartition de la matière entrante',
      chartDesc:'Scénario fictif : métal récupéré, résidus du circuit et matière encore à orienter.', balance:'Entrant = métal + résidus + matière à orienter', pageTitle:'Déchets d’aluminium : simulateur de débouchés | l0g'
    }
  };
  const form = document.getElementById('scenario');
  const keys = ['q','a','c','d','y'];
  const inputs = Object.fromEntries(keys.map(k=>[k,document.getElementById(k)]));
  const textNodes = [...document.querySelectorAll('[data-t]')];
  const presets = {
    capacity:{q:100000,a:70,c:60000,d:80000,y:90},
    quality:{q:100000,a:40,c:80000,d:80000,y:90},
    aligned:{q:100000,a:90,c:90000,d:90000,y:90}
  };
  let lang = (new URLSearchParams(location.search).get('lang') ?? document.documentElement.lang) === 'en' ? 'en' : 'fr';
  const number = (x, digits=0) => new Intl.NumberFormat(lang==='fr'?'fr-FR':'en-GB', {maximumFractionDigits:digits}).format(x);
  function showLanguage() {
    const t=translations[lang];
    document.documentElement.lang=lang;
    document.title=t.pageTitle;
    document.querySelector('.brand').href = lang === 'en' ? '/en/' : '/';
    for (const node of textNodes) node.textContent=t[node.dataset.t];
    const button=document.getElementById('language');
    button.textContent=lang==='fr'?'English':'Français';
    button.lang=lang==='fr'?'en':'fr';
    document.getElementById('balance-title').textContent=t.chartTitle;
    document.getElementById('balance-desc').textContent=t.chartDesc;
    update();
  }
  function showInvalid() {
    document.getElementById('error').hidden=false;
    document.getElementById('error').textContent=translations[lang].error;
    document.getElementById('result-content').hidden=true;
    document.getElementById('binding').textContent=translations[lang].invalid;
  }
  function update() {
    const input={}; let valid=true;
    for (const key of keys) {
      const element=inputs[key];
      const ok=element.value!=='' && element.checkValidity() && Number.isFinite(element.valueAsNumber);
      element.setAttribute('aria-invalid',String(!ok));
      valid=valid&&ok; input[key]=element.valueAsNumber;
    }
    if (!valid) { showInvalid(); return; }
    let result;
    try { result=AluminiumScenario.compute(input); } catch (_) { showInvalid(); return; }
    document.getElementById('error').hidden=true;
    document.getElementById('result-content').hidden=false;
    for (const key of ['compatible','treated','metal','residual','unassigned']) {
      document.getElementById(key).textContent=number(result[key],1);
    }
    const t=translations[lang];
    document.getElementById('binding').textContent=input.q===0?t.empty:t.binding+result.binding.map(k=>t[k]).join(' + ')+'.';
    document.getElementById('share').textContent=number(result.recoveredShare,1)+' % '+t.share;
    document.getElementById('balance-equation').textContent=t.balance+'\n'+number(input.q,1)+' = '+number(result.metal,1)+' + '+number(result.residual,1)+' + '+number(result.unassigned,1)+' t';
    let x=1;
    for (const key of ['metal','residual','unassigned']) {
      const width=input.q===0?0:398*result[key]/input.q;
      const bar=document.getElementById('bar-'+key); bar.setAttribute('x',String(x)); bar.setAttribute('width',String(width)); x+=width;
    }
    document.getElementById('balance-desc').textContent=t.chartDesc+' '+t.metal+': '+number(result.metal,1)+' t; '+t.residual+': '+number(result.residual,1)+' t; '+t.unassigned+': '+number(result.unassigned,1)+' t.';
    for (const button of document.querySelectorAll('[data-preset]')) {
      const scenario=presets[button.dataset.preset];
      button.setAttribute('aria-pressed',String(keys.every(k=>input[k]===scenario[k])));
    }
  }
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('input',update);
  form.addEventListener('reset',()=>setTimeout(update,0));
  for (const button of document.querySelectorAll('[data-preset]')) button.addEventListener('click',()=>{
    const scenario=presets[button.dataset.preset];
    for (const key of keys) inputs[key].value=String(scenario[key]);
    update();
  });
  document.getElementById('language').addEventListener('click',()=>{lang=lang==='fr'?'en':'fr';showLanguage();});
  document.getElementById('theme').addEventListener('click',()=>{
    document.documentElement.dataset.theme=document.documentElement.dataset.theme==='light'?'dark':'light';
  });
  showLanguage();
})();
