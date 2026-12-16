/* Contrôle les artefacts réellement servis. Toutes les valeurs distantes
   sont rendues avec textContent uniquement. */
(function () {
  var updated = document.getElementById('status-live-updated');
  if (!updated) return;

  var english = document.documentElement.lang === 'en';
  function copy(fr, en) { return english ? en : fr; }

  function formatDate(value) {
    if (!value) return copy('date absente', 'date unavailable');
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return copy('date invalide', 'invalid date');
    return new Intl.DateTimeFormat(copy('fr-FR', 'en-GB'), {
      dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Paris',
    }).format(date);
  }

  function durationMs(value) {
    var match = String(value || '').match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?$/);
    if (!match) return null;
    return (Number(match[1] || 0) * 24 * 60 + Number(match[2] || 0) * 60 + Number(match[3] || 0)) * 60_000;
  }

  function ageMs(value) {
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : Math.max(0, Date.now() - date.getTime());
  }

  function ageLabel(milliseconds) {
    if (milliseconds == null) return copy('âge inconnu', 'age unknown');
    var minutes = Math.floor(milliseconds / 60_000);
    if (minutes < 90) return minutes + ' min';
    var hours = Math.floor(minutes / 60);
    if (hours < 48) return hours + ' h';
    return Math.floor(hours / 24) + copy(' j', ' d');
  }

  function stale(value, staleAfter) {
    var age = ageMs(value);
    var limit = durationMs(staleAfter);
    return age != null && limit != null && age > limit;
  }

  function card(name, value, detail, tone) {
    var element = document.querySelector('[data-live-card="' + name + '"]');
    if (!element) return;
    element.classList.remove('pending', 'ok', 'warn', 'fail');
    element.classList.add(tone);
    var valueElement = element.querySelector('[data-live-value]');
    var detailElement = element.querySelector('[data-live-detail]');
    if (valueElement) valueElement.textContent = value;
    if (detailElement) detailElement.textContent = detail;
  }

  function indices(payload) {
    if (Array.isArray(payload && payload.indices)) return payload.indices;
    if (payload && payload.indices && typeof payload.indices === 'object') {
      return Object.keys(payload.indices).map(function (key) {
        return Object.assign({ key: key }, payload.indices[key]);
      });
    }
    return [];
  }

  function getJson(path) {
    var separator = path.indexOf('?') === -1 ? '?' : '&';
    return fetch(path + separator + 'status=' + Date.now(), {
      cache: 'no-store', headers: { Accept: 'application/json' },
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    });
  }

  var riskPromise = getJson('/api/v1/risk.json').then(function (risk) {
    var rows = indices(risk);
    var expected = Number(risk && risk.summary && risk.summary.expected) || 5;
    var present = rows.length;
    var fallback = Number(risk && risk.summary && risk.summary.fallback) || 0;
    var staleCount = Number(risk && risk.summary && risk.summary.stale) || 0;
    var snapshot = risk.snapshot || risk.generated || risk.updated;
    var snapshotOld = stale(snapshot, risk.staleAfter || 'PT30M');
    var riskTone = present !== expected || snapshotOld || risk.status === 'failed'
      ? 'fail' : risk.status === 'ok' ? 'ok' : 'warn';
    card(
      'risk', present + ' / ' + expected + ' indices',
      'snapshot ' + formatDate(snapshot) + copy(' · âge ', ' · age ') + ageLabel(ageMs(snapshot)) +
        copy(' · seuil ', ' · threshold ') + (risk.staleAfter || 'PT30M') + copy(' · statut ', ' · status ') + (risk.status || copy('inconnu', 'unknown')) +
        copy(' · replis ', ' · fallbacks ') + fallback + ' · stale ' + staleCount,
      riskTone
    );

    var euro = rows.find(function (row) { return row.key === 'eu'; });
    if (!euro) {
      card('eu', copy('absent', 'missing'), copy('Le signal Euro manque dans la réponse publique.', 'The public API response is missing the euro indicator.'), 'fail');
    } else {
      var euroDate = euro.sourcePublishedAt || euro.sourceUpdatedAt;
      var euroOld = euro.timelinessStatus === 'stale' || stale(euroDate, euro.staleAfter);
      var euroHealthy = euro.sourceStatus === 'ok' && euro.qualityStatus === 'nominal' && !euroOld;
      var euroTone = euro.sourceStatus === 'fallback' || euroOld ? 'fail' : euroHealthy ? 'ok' : 'warn';
      var euroDetail = (euro.sourceStatus || copy('source inconnue', 'unknown source')) + ' / ' +
        (euro.qualityStatus || copy('qualité inconnue', 'unknown quality')) + ' · source ' + formatDate(euroDate) +
        copy(' · âge ', ' · age ') + ageLabel(ageMs(euroDate)) + copy(' · seuil ', ' · threshold ') + (euro.staleAfter || copy('absent', 'missing')) +
        copy(' · dernier succès ', ' · last successful update ') + formatDate(euro.lastSuccessAt);
      if (euro.fallbackReason) euroDetail += ' · ' + euro.fallbackReason;
      card('eu', euro.value == null ? copy('valeur absente', 'value unavailable') : euro.value + ' / 100', euroDetail, euroTone);
    }

    var energy = rows.find(function (row) { return row.key === 'energie'; });
    if (!energy) {
      card('energy', copy('absent', 'missing'), copy('Le signal Énergie manque dans la réponse publique.', 'The public API response is missing the energy indicator.'), 'fail');
    } else {
      var dates = energy.componentDates || {};
      var today = Math.floor(Date.now() / 86_400_000);
      var oilDates = [dates.brent, dates.wti].filter(function (value) {
        if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        var day = Date.parse(value);
        return Number.isFinite(day) && day / 86_400_000 <= today && new Date(day).toISOString().slice(0, 10) === value;
      });
      var oldestOilAge = oilDates.length === 2 ? today - Math.min.apply(null, oilDates.map(Date.parse)) / 86_400_000 : null;
      var components = Object.values(energy.componentSources?.energy || {});
      var excluded = components.some(function (row) { return ['stale', 'invalidated', 'unavailable'].includes(row?.status); });
      var retained = energy.sourceStatus === 'fallback' || energy.fallbackLayer === 'aggregator' ||
        (energy.fallbackUsed === true && energy.qualityStatus !== 'official-delayed');
      var oilTone = oldestOilAge == null || oldestOilAge > 10 || excluded || retained || energy.value == null ||
          energy.timelinessStatus === 'stale' || stale(energy.sourceUpdatedAt || energy.sourcePublishedAt, energy.staleAfter)
        ? 'fail' : oldestOilAge > 5 || energy.qualityStatus !== 'nominal' ? 'warn' : 'ok';
      card(
        'energy', oldestOilAge != null ? copy('Brent/WTI J+', 'Brent/WTI D+') + oldestOilAge : copy('dates incomplètes', 'incomplete dates'),
        'Brent ' + (dates.brent || copy('absent', 'missing')) + ' · WTI ' + (dates.wti || copy('absent', 'missing')) +
          copy(' · alerte 5 j · échec 10 j · ', ' · warning after 5 days · failure after 10 days · ') + (energy.qualityStatus || copy('qualité inconnue', 'unknown quality')) +
          (retained ? copy(' · repli', ' · fallback') : '') + (excluded ? copy(' · série exclue', ' · series excluded') : ''),
        oilTone
      );
    }
  }).catch(function (error) {
    card('risk', copy('indisponible', 'unavailable'), copy('Lecture de /api/v1/risk.json impossible : ', 'Could not read /api/v1/risk.json. ') + error.message, 'fail');
    card('eu', copy('non contrôlé', 'unchecked'), copy('Le signal Euro dépend du contrat Risk API.', 'The euro indicator requires a valid Risk API response.'), 'fail');
    card('energy', copy('non contrôlé', 'unchecked'), copy('Le signal Énergie dépend du contrat Risk API.', 'The energy indicator requires a valid Risk API response.'), 'fail');
  });

  var confluencePromise = getJson('/confluence.json').then(function (data) {
    if (String(data && data.version) !== '2' || !Array.isArray(data.items) ||
        !data.lastAttemptAt || Number.isNaN(Date.parse(data.lastAttemptAt))) {
      throw new Error(copy('contrat v2 daté absent ou invalide', 'Missing or invalid timestamped v2 response'));
    }
    var count = Array.isArray(data.items) ? data.items.length : 0;
    var freshness = data.freshness || {};
    var fallback = data.sourceStatus === 'fallback' || data.fallbackUsed === true;
    var old = data.timelinessStatus === 'stale' || stale(data.lastSuccessAt, data.staleAfter);
    var partial = data.provenanceStatus !== 'verified' || freshness.edgarRefreshVerified !== true;
    var tone = fallback || old || count === 0 ? 'fail' : partial ? 'warn' : 'ok';
    var detail = copy('récupération l0g ', 'Retrieved by l0g ') + formatDate(data.retrievedAt || data.updated) +
      copy(' · âge ', ' · age ') + ageLabel(ageMs(data.lastSuccessAt)) + copy(' · seuil ', ' · threshold ') + (data.staleAfter || copy('absent', 'missing'));
    if (freshness.institutionalReportDate) detail += copy(' · 13F au ', ' · 13F as of ') + freshness.institutionalReportDate;
    if (freshness.upstreamServedFromCache === true) detail += copy(' · amont en cache', ' · cached at source');
    if (freshness.edgarRefreshVerified !== true) detail += copy(' · fraîcheur EDGAR non attestée', ' · last EDGAR update unconfirmed');
    if (data.fallbackReason) detail += ' · ' + data.fallbackReason;
    card('confluence', count + copy(' ligne', ' row') + (count === 1 ? '' : 's'), detail, tone);
  }).catch(function (error) {
    card('confluence', copy('indisponible', 'unavailable'), copy('Lecture de /confluence.json impossible : ', 'Could not read /confluence.json. ') + error.message, 'fail');
  });

  var corpusPromise = getJson('/api/v1/freshness.json').then(function (data) {
    var corpus = data.corpus || {};
    var locale = copy('fr', 'en');
    var articles = corpus.articlesByLanguage && corpus.articlesByLanguage[locale];
    var guides = corpus.guidesByLanguage && corpus.guidesByLanguage[locale];
    var generated = data.generated;
    var old = stale(generated, data.staleAfter || 'P2D');
    var valid = Number.isSafeInteger(articles) && articles >= 0 && Number.isSafeInteger(guides) && guides >= 0;
    card(
      'corpus', valid ? articles + copy(' articles FR', ' articles in English') : copy('compteurs absents', 'counts missing'),
      (valid ? guides + copy(' guides FR', ' guides in English') : copy('freshness.json incomplet', 'incomplete freshness.json')) +
        copy(' · manifeste ', ' · manifest ') + formatDate(generated) + copy(' · âge ', ' · age ') + ageLabel(ageMs(generated)) +
        copy(' · seuil ', ' · threshold ') + (data.staleAfter || 'P2D'),
      !valid || old ? 'fail' : 'ok'
    );
  }).catch(function (error) {
    card('corpus', copy('indisponible', 'unavailable'), copy('Lecture de /api/v1/freshness.json impossible : ', 'Could not read /api/v1/freshness.json. ') + error.message, 'fail');
  });

  Promise.allSettled([riskPromise, confluencePromise, corpusPromise]).then(function () {
    updated.textContent = copy('Contrôle côté lecteur terminé le ', 'Browser checks completed on ') + formatDate(new Date().toISOString()) +
      copy('. Les seuils et âges affichés proviennent des contrats publics.', '. Times are in Paris time. Intervals and data ages use the public API metadata.');
  });
})();
