/* Actualise le bandeau de signaux prérempli au build depuis /risk.json.
   Servi comme actif versionné depuis l'origine du site -> compatible CSP stricte.
   Aucun appel tiers : le navigateur ne lit qu'un fichier local de l0g.fr. */
(function () {
  var english = document.documentElement?.lang === 'en';
  var levels = new Map(english ? JSON.parse(document.getElementById('risk-updated')?.dataset.levels || '[]') : []);
  var TONE = {
    calm: 'var(--color-signal)',       // teal — détendu
    moderate: 'var(--color-amber)',    // ambre — modéré
    elevated: 'var(--color-elevated)', // orange — tendu
    stress: 'var(--color-accent)',     // rose — stress
    crisis: 'var(--color-accent)',     // rose — crise
  };

  function clampPct(value, scale) {
    var s = scale || 100;
    var p = (Number(value) / s) * 100;
    if (isNaN(p)) return 0;
    return Math.max(0, Math.min(100, p));
  }

  function formatDate(value, withTime) {
    if (!value) return null;
    try {
      var date = new Date(value);
      if (isNaN(date.getTime())) return null;
      return date.toLocaleString(english ? 'en-GB' : 'fr-FR', {
        day: '2-digit',
        month: '2-digit',
        timeZone: 'Europe/Paris',
        ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
      });
    } catch (e) {
      return null;
    }
  }

  function statusText(item) {
    if (retainedYen(item)) {
      return (english ? 'Last verified score · ' : 'Dernier score vérifié · ') + formatDate(item.sourcePublishedAt, true);
    }
    var sourceDate = formatDate(item.sourceUpdatedAt || item.sourcePublishedAt, true);
    var brentDate = item.componentDates && item.componentDates.brent;
    var wtiDate = item.componentDates && item.componentDates.wti;
    var componentDate = brentDate === wtiDate ? formatDate(brentDate)
      : ['Brent ' + (formatDate(brentDate) || '?'), 'WTI ' + (formatDate(wtiDate) || '?')].join(' · ');
    const energy = item.key === 'energie' && item.componentSources?.energy;
    const excluded = energy && Object.values(energy).some(row => row?.status === 'stale');
    const oilFallback = energy && (energy.brent?.status === 'cached-current' || energy.wti?.status === 'cached-current');
    const retained = item.key === 'energie' && item.fallbackUsed && item.qualityStatus !== 'official-delayed';
    if (english) {
      const date = sourceDate || 'date unknown';
      if (item.sourceStatus === 'fallback' || item.fallbackLayer === 'aggregator') {
        return 'Fallback · last successful update ' + (formatDate(item.lastSuccessAt, true) || 'unknown');
      }
      if (signalExpired(item)) return 'Expired · calculated ' + date;
      if (item.cacheUsed === true) return 'Validated cache · calculated ' + date;
      if (item.timelinessStatus === 'stale') return 'Stale data · ' + date;
      if (excluded) return 'Stale series excluded · ' + date;
      if (retained && oilFallback && componentDate) {
        return 'Fallback · ' + (brentDate === wtiDate ? 'Brent & WTI ' : '') + componentDate;
      }
      if (retained) return 'Last valid data retained · ' + date;
      if (item.qualityStatus === 'official-delayed') {
        return item.key === 'us' || item.key === 'debt'
          ? 'Delayed quarterly release · ' + date
          : 'Delayed EIA oil data · ' + (componentDate || 'date unknown');
      }
      if (item.qualityStatus === 'degraded') return 'Reduced coverage · ' + date;
      if (item.qualityStatus === 'unknown') return 'Partial provenance · date unknown';
      return 'Source · ' + date;
    }
    if (item.sourceStatus === 'fallback' || item.fallbackLayer === 'aggregator') {
      return 'repli best effort · dernier succès ' + (formatDate(item.lastSuccessAt, true) || 'inconnu');
    }
    if (signalExpired(item)) {
      return `publication expirée · calcul ${sourceDate || 'non daté'}`;
    }
    if (item.cacheUsed === true) {
      return `cache source validé · calcul ${sourceDate || 'non daté'}`;
    }
    if (item.timelinessStatus === 'stale') {
      return 'source ancienne · donnée ' + (sourceDate || 'non datée');
    }
    if (excluded) return 'série périmée exclue · ' + (sourceDate || 'calcul non daté');
    if (retained && oilFallback && componentDate) {
      return 'repli · ' + (brentDate === wtiDate ? 'Brent et WTI au ' : '') + componentDate;
    }
    if (retained) return 'repli sur données vérifiées · ' + (sourceDate || 'calcul non daté');
    if (item.qualityStatus === 'official-delayed') {
      if (item.key === 'us' || item.key === 'debt') return 'publication trimestrielle différée · source ' + (sourceDate || 'non datée');
      return 'pétrole EIA différé · ' + (componentDate || 'jour publié');
    }
    if (item.qualityStatus === 'degraded') {
      return 'couverture dégradée · donnée ' + (sourceDate || 'non datée');
    }
    if (item.qualityStatus === 'unknown') {
      return 'provenance partielle · date source inconnue';
    }
    return 'source ' + (sourceDate || 'non datée');
  }

  function isDegraded(item) {
    return Boolean(item && (
      item.sourceStatus === 'fallback'
      || item.fallbackLayer === 'aggregator'
      || item.timelinessStatus === 'stale'
      || item.qualityStatus === 'degraded'
      || item.qualityStatus === 'unknown'
      || (item.fallbackUsed && item.qualityStatus !== 'official-delayed')
    ));
  }

  // Display only; keep in sync with retainedYen in config/risk-signals.ts.
  function retainedYen(item) {
    if (item.key !== 'yen') return false;
    const checked = Date.parse(item.sourceCheckedAt || '');
    const published = Date.parse(item.sourcePublishedAt || '');
    const until = Date.parse(item.validUntil || '');
    const now = Date.now();
    return item.sourceStatus === 'fallback' && item.fallbackLayer === 'aggregator'
      && item.qualityStatus === 'degraded' && item.fallbackUsed === true
      && item.timelinessStatus === 'fresh' && item.scale === 100
      && Number.isInteger(item.value) && item.value >= 0 && item.value <= 100
      && Date.parse(item.observedAt || '') <= published && published <= checked
      && checked <= now && now < until && until <= checked + 12 * 3600_000;
  }

  function isUnavailable(item) {
    return Boolean(item && (
      signalExpired(item)
      || item.sourceStatus === 'fallback'
      || item.fallbackLayer === 'aggregator'
      || item.timelinessStatus === 'stale'
    ));
  }

  function signalExpired(item) {
    var requiresDeadline = (item.key === 'debt' && item.methodologyVersion === '2.0')
      || (item.key === 'us' && item.qualityStatus === 'official-delayed');
    return requiresDeadline && !(Date.parse(item.validUntil || '') > Date.now());
  }

  var lastRendered = null;

  function expireRetainedYen() {
    // Also cover the HTML snapshot and debt-only responses when risk.json fails.
    const tile = document.querySelector('[data-risk="yen"]');
    const deadline = tile?.dataset?.retainedUntil;
    if (!deadline || Date.parse(deadline) > Date.now()) return;
    delete tile.dataset.retainedUntil;
    const value = tile.querySelector('[data-value]');
    const level = tile.querySelector('[data-level]');
    const fill = tile.querySelector('[data-fill]');
    const status = tile.querySelector('[data-status]');
    if (value) value.textContent = '—';
    if (level) level.textContent = english ? 'UNAVAILABLE' : 'INDISPONIBLE';
    if (fill) fill.style.width = '0%';
    if (status) status.textContent = english ? 'Reading expired' : 'Dernier score expiré';
  }

  function render(data) {
    if (!data || !Array.isArray(data.indices)) return;
    lastRendered = data;
    data.indices.forEach(function (it) {
      if (!it || !['us', 'eu', 'yen', 'energie', 'debt'].includes(it.key)) return;
      var tile = document.querySelector('[data-risk="' + it.key + '"]');
      if (!tile) return;
      var color = TONE[it.tone] || 'var(--color-muted)';
      var valEl = tile.querySelector('[data-value]');
      var lvlEl = tile.querySelector('[data-level]');
      var fillEl = tile.querySelector('[data-fill]');
      var statusEl = tile.querySelector('[data-status]');
      var degraded = isDegraded(it);
      var retained = retainedYen(it);
      var unavailable = it.value == null || (!retained && isUnavailable(it));
      if (retained) tile.dataset.retainedUntil = it.validUntil;
      else delete tile.dataset.retainedUntil;
      tile.dataset.degraded = degraded ? 'true' : 'false';
      if (valEl) {
        valEl.textContent = !unavailable && it.value != null ? it.value : '—';
        valEl.style.color = unavailable ? 'var(--color-muted)' : color;
      }
      if (lvlEl) {
        lvlEl.textContent = retained ? (english ? 'Update pending' : 'En attente') : english
          ? (unavailable ? 'UNAVAILABLE' : levels.get(it.level) || it.level || '')
          : unavailable ? 'INDISPONIBLE' : it.level || '';
        lvlEl.style.color = unavailable ? 'var(--color-muted)' : color;
      }
      if (fillEl) {
        fillEl.style.width = (unavailable ? 0 : clampPct(it.value, it.scale)) + '%';
        fillEl.style.background = unavailable ? 'var(--color-muted)' : color;
      }
      if (statusEl) statusEl.textContent = statusText(it);
    });
    var upd = document.getElementById('risk-updated');
    if (upd) {
      try {
        var d = formatDate(data.aggregateGeneratedAt || data.updated || data.generated, true);
        var count = data.indices.filter(function (item) {
          return isDegraded(item);
        }).length;
        var officialDelayedCount = data.indices.filter(function (item) {
          return item && item.qualityStatus === 'official-delayed' && !isDegraded(item);
        }).length;
        var statusDetail = '';
        if (data.status === 'degraded') {
          statusDetail = count
            ? (english ? ' · reduced coverage (' : ' · état dégradé visible (') + count + ')'
            : officialDelayedCount
              ? (english ? ' · delayed official release (' : ' · source officielle différée (') + officialDelayedCount + ')'
              : english ? ' · flagged as degraded' : ' · état dégradé déclaré';
        }
        upd.textContent = d
          ? (english ? ' Assembled ' : ' Assemblage ') + d + statusDetail + '.'
          : '';
      } catch (e) {}
    }
  }

  function hasSignal(data, key) {
    if (!data || !Array.isArray(data.indices)) return false;
    return data.indices.some(function (it) {
      return it && it.key === key && it.value != null;
    });
  }

  function mergeSignal(data, signal, updated) {
    var base = data && typeof data === 'object' ? data : {};
    var indices = Array.isArray(base.indices) ? base.indices.slice() : [];
    var found = false;
    indices = indices.map(function (it) {
      if (it && it.key === signal.key) {
        found = true;
        return Object.assign({}, it, signal);
      }
      return it;
    });
    if (!found) indices.push(signal);
    return Object.assign({}, base, {
      updated: base.updated || updated,
      indices: indices,
    });
  }

  function snapshotUpdated(snapshot) {
    if (!snapshot) return null;
    return snapshot.generated || (snapshot.provenance && snapshot.provenance.generatedAt) || null;
  }

  function loadDebtSnapshot(data) {
    return fetch('/debt-latest.json', { cache: 'no-store' })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (snapshot) {
        var signal = snapshot && snapshot.signal;
        if (!signal || signal.key !== 'debt' || signal.value == null) return data;
        return mergeSignal(data, signal, snapshotUpdated(snapshot));
      });
  }

  function refresh() {
    fetch('/risk.json', { cache: 'no-store' })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (data) {
        return hasSignal(data, 'debt') ? data : loadDebtSnapshot(data);
      })
      .then(render)
      .catch(function () {
        loadDebtSnapshot(null).then(render).catch(function () {});
      });
  }

  function scheduleRefresh() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(refresh, { timeout: 3000 });
    } else {
      window.setTimeout(refresh, 1200);
    }
  }

  expireRetainedYen();
  if (document.readyState === 'complete') scheduleRefresh();
  else window.addEventListener('load', scheduleRefresh, { once: true });
  // Read only public static snapshots. Never call providers from the browser.
  window.setInterval(function () {
    if (!document.hidden) refresh();
  }, 15 * 60 * 1000);
  window.setInterval(function () {
    if (!document.hidden && lastRendered) render(lastRendered);
    if (!document.hidden) expireRetainedYen();
  }, 60 * 1000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      expireRetainedYen();
      if (lastRendered) render(lastRendered);
      refresh();
    }
  });
})();
